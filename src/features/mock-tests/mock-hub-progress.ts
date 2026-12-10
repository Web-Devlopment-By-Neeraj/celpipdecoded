import type { MockRunView } from "./mock-run";
import type { MockTestSectionKey } from "./mock-test-section-buttons";

// Per-section progress for one mock test, read from the saved runs.
//
// Runs arrive newest first, so the first run seen for a section is the
// latest one. A section counts as done once any run for it is submitted.

export const MOCK_SECTION_ORDER: readonly MockTestSectionKey[] = [
  "listening",
  "reading",
  "writing",
  "speaking",
];

export type MockSectionState =
  | { state: "done"; score: string | null }
  | { state: "open" }
  | { state: "new" }
  | { state: "missing" };

export type MockHubStatus = "not-started" | "in-progress" | "completed";

export type MockHubProgress = {
  status: MockHubStatus;
  sections: Record<MockTestSectionKey, MockSectionState>;
  openRun: MockRunView | null;
  hasResults: boolean;
  lastActivity: string | null;
};

function shortScore(detail: string | undefined): string | null {
  const match = detail ? /(\d+)\s*\/\s*(\d+)/.exec(detail) : null;
  return match ? `${match[1]}/${match[2]}` : null;
}

export function mockHubProgress(
  runs: MockRunView[],
  slug: string | null,
  available: readonly MockTestSectionKey[] = MOCK_SECTION_ORDER,
): MockHubProgress {
  const mine = slug ? runs.filter((run) => run.slug === slug) : [];
  const sections = {} as Record<MockTestSectionKey, MockSectionState>;
  const openRuns: MockRunView[] = [];
  let everDone = 0;

  for (const key of MOCK_SECTION_ORDER) {
    if (!available.includes(key)) {
      sections[key] = { state: "missing" };
      continue;
    }
    const forSection = mine.filter((run) => run.section === key);
    const done = forSection.find((run) => run.status === "submitted");
    const open = forSection.find((run) => run.status === "in_progress");
    if (done) everDone += 1;
    // A draft saved at or past the result screen is a leftover from the
    // review screens, not a new attempt.
    const retaking =
      open &&
      (!done || (open.updatedAt > done.updatedAt && open.screenIndex < done.screenIndex));
    if (open && retaking) {
      sections[key] = { state: "open" };
      openRuns.push(open);
    } else if (done) {
      sections[key] = { state: "done", score: shortScore(done.summary?.detail) };
    } else {
      sections[key] = { state: "new" };
    }
  }

  // A section being retaken still counts towards a completed test.
  let status: MockHubStatus = "not-started";
  if (available.length > 0 && everDone === available.length) {
    status = "completed";
  } else if (mine.length > 0) {
    status = "in-progress";
  }

  const openRun =
    openRuns.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0] ?? null;

  return {
    status,
    sections,
    openRun,
    hasResults: everDone > 0,
    lastActivity: mine[0]?.updatedAt ?? null,
  };
}

export function formatRunDate(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-CA", { day: "numeric", month: "short" });
}
