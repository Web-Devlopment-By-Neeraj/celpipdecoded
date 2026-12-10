// Mock Test 1 full-run routing and player context (Task 5).
//
// Section practice: /dashboard/mock-tests/mock-test-1/listening
// Full mock:       /dashboard/mock-tests/mock-test-1/full → four sections
//                  in order with ?flow=full on each section URL.

import {
  MOCK_TEST_1_HUB_PATH,
  MOCK_TEST_1_SECTION_PATHS,
} from "./mock-test-1-routes";

export const MOCK_TEST_FLOW_QUERY = "flow";
export const MOCK_TEST_FULL_FLOW_VALUE = "full";
export const MOCK_TEST_FRESH_QUERY = "fresh";

export const MOCK_TEST_FULL_PREP_SECONDS = 0;

export const MOCK_TEST_1_SECTION_ORDER = [
  "listening",
  "reading",
  "writing",
  "speaking",
] as const;

export type MockTestSectionSlug = (typeof MOCK_TEST_1_SECTION_ORDER)[number];

export type MockTestFlowMode = "section" | "full";

export type MockTestPlayerContext = {
  flow: MockTestFlowMode;
  hubPath: string;
  exitHref: string;
  section: MockTestSectionSlug;
  nextSection?: {
    slug: MockTestSectionSlug;
    href: string;
    label: string;
  };
  isLastSectionInFullMock: boolean;
};

const SECTION_LABELS: Record<MockTestSectionSlug, string> = {
  listening: "Listening",
  reading: "Reading",
  writing: "Writing",
  speaking: "Speaking",
};

export function parseMockTestFlowMode(
  searchParams: Record<string, string | string[] | undefined> | undefined,
): MockTestFlowMode {
  const raw = searchParams?.[MOCK_TEST_FLOW_QUERY];
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value === MOCK_TEST_FULL_FLOW_VALUE ? "full" : "section";
}

export function withMockTestFlowQuery(
  path: string,
  mode: MockTestFlowMode,
): string {
  if (mode !== "full") return path;
  const join = path.includes("?") ? "&" : "?";
  return `${path}${join}${MOCK_TEST_FLOW_QUERY}=${MOCK_TEST_FULL_FLOW_VALUE}`;
}

// A full-mock handoff should open the next section on its instruction
// screen, not on a screen saved from an earlier visit.
export function withFreshStart(path: string): string {
  const join = path.includes("?") ? "&" : "?";
  return `${path}${join}${MOCK_TEST_FRESH_QUERY}=1`;
}

export function parseFreshStart(
  searchParams: Record<string, string | string[] | undefined> | undefined,
): boolean {
  const raw = searchParams?.[MOCK_TEST_FRESH_QUERY];
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value === "1";
}

export function sectionPath(
  slug: MockTestSectionSlug,
  mode: MockTestFlowMode = "section",
): string {
  return withMockTestFlowQuery(MOCK_TEST_1_SECTION_PATHS[slug], mode);
}

const COMPLETE_TEST_SKIP_KINDS = new Set(["part-transition", "task-transition"]);

// In a complete test, part-complete and task-complete screens are not shown.
// One-section practice still stops on them.
export function nextExamScreenIndex<T extends { kind: string }>(
  screens: readonly T[],
  screenIndex: number,
  flow: MockTestFlowMode | undefined,
): number {
  let next = Math.min(screenIndex + 1, Math.max(screens.length - 1, 0));

  if (flow === "full" && COMPLETE_TEST_SKIP_KINDS.has(screens[next]?.kind ?? "")) {
    next = Math.min(next + 1, Math.max(screens.length - 1, 0));
  }

  return next;
}

export function buildMockTestPlayerContext(
  section: MockTestSectionSlug,
  mode: MockTestFlowMode,
): MockTestPlayerContext {
  const index = MOCK_TEST_1_SECTION_ORDER.indexOf(section);
  const nextSlug =
    mode === "full" && index >= 0 && index < MOCK_TEST_1_SECTION_ORDER.length - 1
      ? MOCK_TEST_1_SECTION_ORDER[index + 1]
      : undefined;

  return {
    flow: mode,
    hubPath: MOCK_TEST_1_HUB_PATH,
    exitHref: MOCK_TEST_1_HUB_PATH,
    section,
    nextSection: nextSlug
      ? {
          slug: nextSlug,
          href: withFreshStart(sectionPath(nextSlug, "full")),
          label: SECTION_LABELS[nextSlug],
        }
      : undefined,
    isLastSectionInFullMock: mode === "full" && section === "speaking",
  };
}

export const MOCK_TEST_1_FULL_RESULTS_STORAGE_KEY =
  "celpip-mock-test-1-full-results";

export type MockTestFullSectionResult = {
  label: string;
  detail?: string;
};

export type MockTestFullResultsSnapshot = {
  sections: MockTestFullSectionResult[];
  completedAt?: string;
};

export function readMockTestFullResults(): MockTestFullResultsSnapshot {
  if (typeof window === "undefined") {
    return { sections: [] };
  }
  try {
    const raw = window.sessionStorage.getItem(
      MOCK_TEST_1_FULL_RESULTS_STORAGE_KEY,
    );
    if (!raw) return { sections: [] };
    return JSON.parse(raw) as MockTestFullResultsSnapshot;
  } catch {
    return { sections: [] };
  }
}

export function appendMockTestFullSectionResult(
  entry: MockTestFullSectionResult,
): void {
  if (typeof window === "undefined") return;
  const current = readMockTestFullResults();
  const existing = current.sections.findIndex(
    (section) => section.label === entry.label,
  );
  const sections =
    existing >= 0
      ? current.sections.map((section, index) =>
          index === existing ? entry : section,
        )
      : [...current.sections, entry];
  window.sessionStorage.setItem(
    MOCK_TEST_1_FULL_RESULTS_STORAGE_KEY,
    JSON.stringify({
      sections,
      completedAt: current.completedAt,
    } satisfies MockTestFullResultsSnapshot),
  );
}

export function markMockTestFullRunComplete(): void {
  if (typeof window === "undefined") return;
  const current = readMockTestFullResults();
  window.sessionStorage.setItem(
    MOCK_TEST_1_FULL_RESULTS_STORAGE_KEY,
    JSON.stringify({
      ...current,
      completedAt: new Date().toISOString(),
    } satisfies MockTestFullResultsSnapshot),
  );
}

export function clearMockTestFullResults(): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(MOCK_TEST_1_FULL_RESULTS_STORAGE_KEY);
}
