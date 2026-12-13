"use client";

import { MockAttemptNote } from "@/components/mock-tests/MockAttemptNote";
import { MockTestDetails } from "@/components/mock-tests/MockTestDetails";
import type { MockRunView } from "@/features/mock-tests/mock-run";
import { useMergedMockRuns } from "@/features/mock-tests/use-merged-mock-runs";
import {
  MOCK_TEST_1_FULL_MOCK_HREF,
  MOCK_TEST_1_SECTION_BUTTONS,
  mockStartOptions,
} from "@/features/mock-tests/mock-test-section-buttons";

const OPTIONS = mockStartOptions(
  MOCK_TEST_1_FULL_MOCK_HREF,
  (key) => MOCK_TEST_1_SECTION_BUTTONS.find((section) => section.key === key)?.href ?? null,
);

export function MockTest1Hub({ runs }: { runs: MockRunView[] }) {
  const visibleRuns = useMergedMockRuns(runs);
  return (
    <MockTestDetails
      title="Mock Test 1"
      access="free"
      options={OPTIONS}
      attempts={<MockAttemptNote runs={visibleRuns} slug="mock-test-1" />}
    />
  );
}
