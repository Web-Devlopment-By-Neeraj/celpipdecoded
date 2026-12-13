import { describe, expect, it } from "vitest";
import { mergeMockRuns, runsFromStoredEntries } from "./browser-mock-runs";
import type { MockRunView } from "./mock-run";
import { mockHubProgress } from "./mock-hub-progress";

describe("runsFromStoredEntries", () => {
  it("turns a full-mock session summary into scored sections", () => {
    const runs = runsFromStoredEntries({
      local: [],
      sessionFullResults: {
        sections: [
          { label: "Listening", detail: "28/38 correct" },
          { label: "Reading", detail: "30/38 correct" },
        ],
      },
    });
    const progress = mockHubProgress(runs, "mock-test-1");
    expect(progress.sections.listening).toEqual({ state: "done", score: "28/38" });
    expect(progress.sections.reading).toEqual({ state: "done", score: "30/38" });
    expect(progress.status).toBe("in-progress");
    expect(progress.hasResults).toBe(true);
  });

  it("shows a saved draft as in progress when no score was recorded", () => {
    const runs = runsFromStoredEntries({
      local: [
        [
          "celpip-mock-draft:/dashboard/mock-tests/mock-test-1:listening:full",
          JSON.stringify({ screenIndex: 12, answers: { q1: "a" } }),
        ],
      ],
    });
    const progress = mockHubProgress(runs, "mock-test-1");
    expect(progress.status).toBe("in-progress");
    expect(progress.sections.listening).toEqual({ state: "open" });
    expect(progress.openRun?.section).toBe("listening");
  });

  it("prefers a stored score over the leftover draft", () => {
    const runs = runsFromStoredEntries({
      local: [
        [
          "celpip-mock-result:mock-test-1:full:listening",
          JSON.stringify({
            id: "local:mock-test-1:full:listening",
            slug: "mock-test-1",
            mode: "full",
            section: "listening",
            status: "submitted",
            screenIndex: 50,
            updatedAt: "2026-12-11T00:00:00.000Z",
            summary: { label: "Listening", detail: "31/38 correct" },
          }),
        ],
        [
          "celpip-mock-draft:/dashboard/mock-tests/mock-test-1:listening:full",
          JSON.stringify({ screenIndex: 50, answers: { q1: "a" } }),
        ],
      ],
    });
    const progress = mockHubProgress(runs, "mock-test-1");
    expect(progress.sections.listening).toEqual({ state: "done", score: "31/38" });
    expect(progress.openRun).toBeNull();
  });

  it("ignores an untouched draft", () => {
    const runs = runsFromStoredEntries({
      local: [
        [
          "celpip-mock-draft:/dashboard/mock-tests/mock-test-1:speaking:section",
          JSON.stringify({ screenIndex: 0, choices: {} }),
        ],
      ],
    });
    expect(mockHubProgress(runs, "mock-test-1").status).toBe("not-started");
  });
});

describe("mergeMockRuns", () => {
  it("keeps a browser score when the account has no row", () => {
    const browser: MockRunView = {
      id: "local:mock-test-1:full:writing",
      slug: "mock-test-1",
      mode: "full",
      section: "writing",
      status: "submitted",
      screenIndex: 8,
      updatedAt: "2026-12-11T00:00:00.000Z",
      summary: { label: "Writing", detail: "9 · Task 1: 180 words" },
    };
    const progress = mockHubProgress(mergeMockRuns([], [browser]), "mock-test-1");
    expect(progress.sections.writing).toEqual({ state: "done", score: "9" });
  });
});
