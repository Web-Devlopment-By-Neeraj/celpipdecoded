"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { ExamButton } from "@/components/exam/ExamButton";
import { ExamInstructionRow } from "@/components/exam/ExamInstructionRow";
import { ExamShell } from "@/components/exam/ExamShell";
import { examScreenBody } from "@/features/exam-engine/exam-theme";
import {
  MOCK_TEST_1_HUB_PATH,
  MOCK_TEST_2_HUB_PATH,
} from "@/features/mock-tests/mock-test-1-routes";
import {
  markMockTestFullRunComplete,
  readMockTestFullResults,
  type MockTestFullSectionResult,
} from "@/features/mock-tests/mock-test-flow";
import {
  resultSectionSlug,
  savedResultState,
} from "@/features/mock-tests/result-presentation";

export type MockTestFullCompleteScreenProps = {
  title: string;
  metaText?: string;
  exitHref?: string;
  revision?: string;
  reviewAction?: ReactNode;
};

function MarkingLabel() {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink/70">
      <span
        aria-hidden
        className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink/20 border-t-brand"
      />
      Marking
    </span>
  );
}

export function MockTestFullCompleteScreen({
  title,
  metaText,
  exitHref = MOCK_TEST_1_HUB_PATH,
  revision = "",
  reviewAction,
}: MockTestFullCompleteScreenProps) {
  const [sections, setSections] = useState<MockTestFullSectionResult[]>([]);

  useEffect(() => {
    // Defer so the first paint stays stable and the effect does not set
    // state in the same turn as mount.
    const timer = window.setTimeout(() => {
      setSections(readMockTestFullResults().sections);
      markMockTestFullRunComplete();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [revision]);

  return (
    <ExamShell
      title={title}
      metaText={metaText}
      showNext={false}
      showBack
      backHref={exitHref}
      backLabel="Back to mock test"
    >
      <div className={examScreenBody.stack}>
        <ExamInstructionRow
          heading="Mock Test 1 complete"
          text="Listening and Reading are ready now. Writing and Speaking stay on Marking until each evaluation finishes. Every attempt keeps its own results page."
        />

        {reviewAction}

        {sections.length > 0 ? (
          <ul className="grid gap-3 sm:grid-cols-2">
            {sections.map((row) => {
              const state = savedResultState(row.label, row.detail);
              const slug = resultSectionSlug(row.label);
              return (
                <li key={row.label} id={slug}>
                  <Link
                    href={`/dashboard/mock-tests/mock-test-1/results#${slug}`}
                    className="block h-full rounded-2xl bg-white p-4 ring-1 ring-ink/10 transition-colors hover:ring-brand/40"
                  >
                    <span className="text-base font-bold text-ink">{row.label}</span>
                    <span className="mt-2 block text-sm leading-6 text-ink/70">
                      {state === "marking" ? <MarkingLabel /> : row.detail || "Ready"}
                    </span>
                    {state === "marking" && row.detail ? (
                      <span className="mt-2 block text-xs leading-5 text-ink/55">
                        {row.detail}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className={examScreenBody.hint}>
            Section summaries appear here when scoring data is available
            from each skill.
          </p>
        )}

        <p className="text-sm leading-6 text-ink/70">
          A free account includes 2 AI evaluations. After that, Writing and
          Speaking stay on Waiting to be marked until you upgrade.{" "}
          <Link href="/pricing" className="font-semibold text-brand hover:text-brand-dark">
            See plans
          </Link>
        </p>

        <div className={examScreenBody.actions}>
          <ExamButton variant="primary" size="md" href={exitHref}>
            Back to Mock Test 1
          </ExamButton>
          <ExamButton
            variant="secondary"
            size="md"
            href={MOCK_TEST_2_HUB_PATH}
            uppercase={false}
          >
            Go to Mock Test 2
          </ExamButton>
        </div>

        <p className={examScreenBody.notice}>
          Scores are practice estimates, not official CELPIP scores.
        </p>
      </div>
    </ExamShell>
  );
}
