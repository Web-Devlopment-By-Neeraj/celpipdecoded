"use client";

// Rebuilds Mock Test 1 section summaries from answers still sitting in
// this browser. Listening and Reading are marked with the same server
// actions the exam uses, so the number on the card is the real score.
// Writing keeps the word count that was already saved with the draft.
// Speaking audio is not in the draft, so it stays "Saved" until a
// summary was recorded.

import { markListeningSection } from "@/app/dashboard/mock-tests/mock-test-1/listening/actions";
import { markReadingSection } from "@/app/dashboard/mock-tests/mock-test-1/reading/actions";
import {
  readBrowserDrafts,
  readBrowserMockRuns,
  saveBrowserMockResult,
} from "./browser-mock-runs";
import type { MockRunMode } from "./mock-run";

const SECTION_LABEL: Record<string, string> = {
  listening: "Listening",
  reading: "Reading",
  writing: "Writing",
  speaking: "Speaking",
};

let inflight: Promise<void> | null = null;

function bestDraft<T extends { section: string; mode: MockRunMode; answers: Record<string, string>; wordCount: number }>(
  drafts: T[],
  section: string,
): T | null {
  const matches = drafts.filter((draft) => draft.section === section);
  if (matches.length === 0) return null;
  return matches.sort((a, b) => {
    const scoreA = Object.keys(a.answers).length + a.wordCount;
    const scoreB = Object.keys(b.answers).length + b.wordCount;
    return scoreB - scoreA;
  })[0];
}

async function runRecovery(): Promise<void> {
  const drafts = readBrowserDrafts().filter((draft) => draft.slug === "mock-test-1");
  if (drafts.length === 0) return;

  const saved = new Set(
    readBrowserMockRuns()
      .filter((run) => run.status === "submitted" && run.summary?.detail)
      .map((run) => run.section),
  );

  const listening = bestDraft(drafts, "listening");
  if (listening && !saved.has("listening") && Object.keys(listening.answers).length > 0) {
    const marked = await markListeningSection(listening.answers);
    const correct = marked?.summary.correctCount;
    const total = marked?.summary.totalQuestions;
    if (marked && typeof correct === "number" && typeof total === "number" && total > 0) {
      saveBrowserMockResult({
        slug: "mock-test-1",
        mode: listening.mode,
        section: "listening",
        screenIndex: listening.screenIndex,
        summary: {
          label: SECTION_LABEL.listening,
          detail: `${correct}/${total} correct`,
        },
      });
    }
  }

  const reading = bestDraft(drafts, "reading");
  if (reading && !saved.has("reading") && Object.keys(reading.answers).length > 0) {
    const marked = await markReadingSection(reading.answers);
    const correct = marked?.summary.correctCount;
    const total = marked?.summary.totalQuestions;
    if (marked && typeof total === "number" && total > 0) {
      const band = marked.estimatedBand?.label;
      saveBrowserMockResult({
        slug: "mock-test-1",
        mode: reading.mode,
        section: "reading",
        screenIndex: reading.screenIndex,
        summary: {
          label: SECTION_LABEL.reading,
          detail: band
            ? `${correct}/${total} correct · ${band}`
            : `${correct}/${total} correct`,
        },
      });
    }
  }

  const writing = bestDraft(drafts, "writing");
  if (writing && !saved.has("writing") && writing.wordCount > 0) {
    saveBrowserMockResult({
      slug: "mock-test-1",
      mode: writing.mode,
      section: "writing",
      screenIndex: writing.screenIndex,
      summary: {
        label: SECTION_LABEL.writing,
        detail: `${writing.wordCount} words`,
      },
    });
  }
}

export function recoverBrowserMockScores(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (!inflight) {
    inflight = runRecovery().finally(() => {
      inflight = null;
    });
  }
  return inflight;
}
