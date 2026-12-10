"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { ExamButton } from "@/components/exam/ExamButton";
import { ExamInstructionRow } from "@/components/exam/ExamInstructionRow";
import { ExamShell } from "@/components/exam/ExamShell";
import { examScreenBody, examText } from "@/features/exam-engine/exam-theme";
import {
  MOCK_TEST_1_HUB_PATH,
  MOCK_TEST_2_HUB_PATH,
} from "@/features/mock-tests/mock-test-1-routes";
import {
  markMockTestFullRunComplete,
  readMockTestFullResults,
  type MockTestFullSectionResult,
} from "@/features/mock-tests/mock-test-flow";

const EMPTY_SECTIONS: MockTestFullSectionResult[] = [];
let sectionSnapshot: MockTestFullSectionResult[] = EMPTY_SECTIONS;

function subscribeToFullResults() {
  return () => {};
}

function readFullResultSections(): MockTestFullSectionResult[] {
  const next = readMockTestFullResults().sections;
  if (
    next.length === sectionSnapshot.length &&
    next.every(
      (row, index) =>
        row.label === sectionSnapshot[index]?.label &&
        row.detail === sectionSnapshot[index]?.detail,
    )
  ) {
    return sectionSnapshot;
  }
  sectionSnapshot = next;
  return sectionSnapshot;
}

export type MockTestFullCompleteScreenProps = {
  title: string;
  metaText?: string;
  exitHref?: string;
  revision?: string;
  reviewAction?: ReactNode;
};

export function MockTestFullCompleteScreen({
  title,
  metaText,
  exitHref = MOCK_TEST_1_HUB_PATH,
  revision = "",
  reviewAction,
}: MockTestFullCompleteScreenProps) {
  // Read on every render, so a new revision picks up fresh results.
  const sections = useSyncExternalStore(
    subscribeToFullResults,
    readFullResultSections,
    () => EMPTY_SECTIONS,
  );

  useEffect(() => {
    markMockTestFullRunComplete();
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
            text="You finished all four sections in one run. Section results from this visit are summarized below."
          />

          {reviewAction}

          {sections.length > 0 ? (
            <ul className={examText.muted}>
              {sections.map((row) => (
                <li key={row.label} className="text-sm leading-6">
                  <span className="font-semibold text-foreground">
                    {row.label}
                  </span>
                  {row.detail ? ` - ${row.detail}` : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className={examScreenBody.hint}>
              Section summaries appear here when scoring data is available
              from each skill.
            </p>
          )}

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
