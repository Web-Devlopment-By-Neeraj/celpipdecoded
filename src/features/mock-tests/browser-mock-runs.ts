// Scores and drafts kept in this browser.
//
// The hub reads account rows. When that save cannot land, the test the
// learner just finished is still in localStorage (answers) and, for a
// full mock, in sessionStorage (the section summaries). This module
// turns those stores into the same run shape the hub already understands.
// Nothing here invents a score: a tile gets a number only from a summary
// that was actually recorded.

import type { MockRunMode, MockRunSummary, MockRunView } from "./mock-run";
import { mockSlugFromHub } from "./mock-run";
import {
  readMockTestFullResults,
  type MockTestFullResultsSnapshot,
} from "./mock-test-flow";

const RESULT_PREFIX = "celpip-mock-result:";
const DRAFT_PREFIX = "celpip-mock-draft:";

const SECTIONS = new Set(["listening", "reading", "writing", "speaking"]);

type DraftBody = {
  screenIndex?: number;
  answers?: Record<string, unknown>;
  responses?: Record<string, unknown>;
  choices?: Record<string, unknown>;
};

export type BrowserStores = {
  local: Iterable<[string, string]>;
  sessionFullResults?: MockTestFullResultsSnapshot | null;
};

function resultKey(slug: string, mode: MockRunMode, section: string): string {
  return `${RESULT_PREFIX}${slug}:${mode}:${section}`;
}

function isMode(value: string): value is MockRunMode {
  return value === "full" || value === "section";
}

function isSection(value: string): boolean {
  return SECTIONS.has(value);
}

function parseResult(raw: string): MockRunView | null {
  try {
    const value = JSON.parse(raw) as Partial<MockRunView>;
    if (
      !value ||
      typeof value.slug !== "string" ||
      typeof value.section !== "string" ||
      !isSection(value.section) ||
      (value.mode !== "full" && value.mode !== "section") ||
      value.status !== "submitted"
    ) {
      return null;
    }
    return {
      id: value.id || `local:${value.slug}:${value.mode}:${value.section}`,
      slug: value.slug,
      mode: value.mode,
      section: value.section,
      status: "submitted",
      screenIndex: typeof value.screenIndex === "number" ? value.screenIndex : 0,
      updatedAt:
        typeof value.updatedAt === "string"
          ? value.updatedAt
          : new Date(0).toISOString(),
      summary: value.summary?.detail
        ? { label: value.summary.label || value.section, detail: value.summary.detail }
        : null,
    };
  } catch {
    return null;
  }
}

function parseDraftKey(key: string): {
  hub: string;
  section: string;
  mode: MockRunMode;
} | null {
  if (!key.startsWith(DRAFT_PREFIX)) return null;
  const match = key.slice(DRAFT_PREFIX.length).match(
    /^(.*):(listening|reading|writing|speaking):(full|section)$/,
  );
  if (!match || !isMode(match[3])) return null;
  return { hub: match[1], section: match[2], mode: match[3] };
}

function draftHasWork(body: DraftBody): boolean {
  if (typeof body.screenIndex === "number" && body.screenIndex > 0) return true;
  return (
    countFilled(body.answers) > 0 ||
    responseWordCount(body.responses) > 0
  );
}

function countFilled(record: Record<string, unknown> | undefined): number {
  if (!record) return 0;
  return Object.values(record).filter(
    (value) => typeof value === "string" && value.trim().length > 0,
  ).length;
}

export function responseWordCount(responses: unknown): number {
  if (!responses || typeof responses !== "object") return 0;
  let words = 0;
  for (const value of Object.values(responses as Record<string, unknown>)) {
    if (typeof value !== "string") continue;
    const trimmed = value.trim();
    if (!trimmed) continue;
    words += trimmed.split(/\s+/).length;
  }
  return words;
}

export function saveBrowserMockResult(input: {
  slug: string;
  mode: MockRunMode;
  section: string;
  screenIndex: number;
  summary: MockRunSummary;
}): void {
  if (typeof window === "undefined") return;
  if (!isSection(input.section)) return;
  const stored: MockRunView = {
    id: `local:${input.slug}:${input.mode}:${input.section}`,
    slug: input.slug,
    mode: input.mode,
    section: input.section,
    status: "submitted",
    screenIndex: input.screenIndex,
    updatedAt: new Date().toISOString(),
    summary: input.summary,
  };
  try {
    window.localStorage.setItem(
      resultKey(input.slug, input.mode, input.section),
      JSON.stringify(stored),
    );
  } catch {
    // A full or blocked store must not stop the test.
  }
}

export function runsFromStoredEntries(stores: BrowserStores): MockRunView[] {
  const submitted: MockRunView[] = [];
  const storedSections = new Set<string>();

  for (const [key, raw] of stores.local) {
    if (!key.startsWith(RESULT_PREFIX)) continue;
    const run = parseResult(raw);
    if (!run) continue;
    submitted.push(run);
    storedSections.add(`${run.slug}:${run.section}`);
  }

  for (const section of stores.sessionFullResults?.sections ?? []) {
    const name = section.label.trim().toLowerCase();
    if (!isSection(name) || !section.detail) continue;
    if (storedSections.has(`mock-test-1:${name}`)) continue;
    submitted.push({
      id: `session:mock-test-1:full:${name}`,
      slug: "mock-test-1",
      mode: "full",
      section: name,
      status: "submitted",
      screenIndex: 0,
      updatedAt:
        stores.sessionFullResults?.completedAt ?? new Date().toISOString(),
      summary: { label: section.label, detail: section.detail },
    });
    storedSections.add(`mock-test-1:${name}`);
  }

  const open: MockRunView[] = [];
  for (const [key, raw] of stores.local) {
    const parsed = parseDraftKey(key);
    if (!parsed) continue;
    const slug = mockSlugFromHub(parsed.hub);
    if (storedSections.has(`${slug}:${parsed.section}`)) continue;
    let body: DraftBody;
    try {
      body = JSON.parse(raw) as DraftBody;
    } catch {
      continue;
    }
    if (!draftHasWork(body)) continue;
    open.push({
      id: `draft:${slug}:${parsed.mode}:${parsed.section}`,
      slug,
      mode: parsed.mode,
      section: parsed.section,
      status: "in_progress",
      screenIndex: typeof body.screenIndex === "number" ? body.screenIndex : 0,
      updatedAt: "",
      summary: null,
    });
  }

  return [...submitted, ...open];
}

export function readBrowserMockRuns(): MockRunView[] {
  if (typeof window === "undefined") return [];
  const local: [string, string][] = [];
  try {
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index);
      if (!key) continue;
      const value = window.localStorage.getItem(key);
      if (value != null) local.push([key, value]);
    }
  } catch {
    return [];
  }

  const session = readMockTestFullResults();
  const runs = runsFromStoredEntries({
    local,
    sessionFullResults: session,
  });

  for (const run of runs) {
    if (!run.id.startsWith("session:") || !run.summary) continue;
    saveBrowserMockResult({
      slug: run.slug,
      mode: run.mode,
      section: run.section,
      screenIndex: run.screenIndex,
      summary: run.summary,
    });
  }

  return runs;
}

export function readBrowserDrafts(): Array<{
  slug: string;
  mode: MockRunMode;
  section: string;
  screenIndex: number;
  answers: Record<string, string>;
  wordCount: number;
}> {
  if (typeof window === "undefined") return [];
  const drafts = [];
  try {
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index);
      if (!key) continue;
      const parsed = parseDraftKey(key);
      if (!parsed) continue;
      const raw = window.localStorage.getItem(key);
      if (!raw) continue;
      const body = JSON.parse(raw) as DraftBody;
      const answers: Record<string, string> = {};
      for (const [answerKey, value] of Object.entries(body.answers ?? {})) {
        if (typeof value === "string" && value.trim()) answers[answerKey] = value;
      }
      drafts.push({
        slug: mockSlugFromHub(parsed.hub),
        mode: parsed.mode,
        section: parsed.section,
        screenIndex: typeof body.screenIndex === "number" ? body.screenIndex : 0,
        answers,
        wordCount: responseWordCount(body.responses),
      });
    }
  } catch {
    return drafts;
  }
  return drafts;
}

export function mergeMockRuns(
  server: MockRunView[],
  browser: MockRunView[],
): MockRunView[] {
  const byKey = new Map<string, MockRunView>();
  for (const run of [...server, ...browser]) {
    const key = `${run.slug}:${run.mode}:${run.section}:${run.status}`;
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, run);
      continue;
    }
    const existingDetail = Boolean(existing.summary?.detail);
    const nextDetail = Boolean(run.summary?.detail);
    if ((nextDetail && !existingDetail) || run.updatedAt > existing.updatedAt) {
      byKey.set(key, run);
    }
  }
  return [...byKey.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
