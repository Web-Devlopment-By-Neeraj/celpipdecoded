import { describe, expect, it } from "vitest";
import type { MockRunView } from "./mock-run";
import { mockHubProgress } from "./mock-hub-progress";

function run(partial: Partial<MockRunView>): MockRunView {
  return {
    id: Math.random().toString(36),
    slug: "mock-test-1",
    mode: "section",
    section: "listening",
    status: "submitted",
    screenIndex: 0,
    updatedAt: "2026-11-05T10:00:00Z",
    summary: null,
    ...partial,
  };
}

describe("mockHubProgress", () => {
  it("is not started with no runs", () => {
    const progress = mockHubProgress([], "mock-test-1");
    expect(progress.status).toBe("not-started");
    expect(progress.sections.reading).toEqual({ state: "new" });
  });

  it("reads the correct count from a submitted summary", () => {
    const progress = mockHubProgress(
      [run({ summary: { label: "Listening", detail: "34/38 correct" } })],
      "mock-test-1",
    );
    expect(progress.sections.listening).toEqual({ state: "done", score: "34/38" });
    expect(progress.status).toBe("in-progress");
    expect(progress.hasResults).toBe(true);
  });

  it("is completed only when every available section is submitted", () => {
    const runs = ["listening", "reading", "writing", "speaking"].map((section) =>
      run({ section }),
    );
    expect(mockHubProgress(runs, "mock-test-1").status).toBe("completed");
    expect(mockHubProgress(runs.slice(0, 2), "mock-test-1", ["listening", "reading"]).status).toBe(
      "completed",
    );
  });

  it("shows a retake in progress over an older result", () => {
    const progress = mockHubProgress(
      [
        run({ section: "reading", status: "in_progress", screenIndex: 3, updatedAt: "2026-11-06T10:00:00Z" }),
        run({ section: "reading", screenIndex: 20, updatedAt: "2026-11-05T10:00:00Z" }),
      ],
      "mock-test-1",
    );
    expect(progress.sections.reading).toEqual({ state: "open" });
    expect(progress.openRun?.section).toBe("reading");
  });

  it("ignores a draft left on the review screens after submitting", () => {
    const progress = mockHubProgress(
      [
        run({ section: "reading", status: "in_progress", screenIndex: 21, updatedAt: "2026-11-05T10:05:00Z" }),
        run({ section: "reading", screenIndex: 20, updatedAt: "2026-11-05T10:00:00Z" }),
      ],
      "mock-test-1",
    );
    expect(progress.sections.reading.state).toBe("done");
    expect(progress.openRun).toBeNull();
  });

  it("stays completed while a section is being retaken", () => {
    const runs = ["listening", "reading", "writing", "speaking"].map((section) =>
      run({ section, screenIndex: 20 }),
    );
    runs.unshift(
      run({ section: "reading", status: "in_progress", screenIndex: 2, updatedAt: "2026-11-07T10:00:00Z" }),
    );
    const progress = mockHubProgress(runs, "mock-test-1");
    expect(progress.status).toBe("completed");
    expect(progress.openRun?.section).toBe("reading");
  });

  it("marks sections missing from a test", () => {
    const progress = mockHubProgress([], "mock-test-2", ["listening"]);
    expect(progress.sections.speaking).toEqual({ state: "missing" });
  });
});
