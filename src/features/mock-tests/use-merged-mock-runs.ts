"use client";

import { useEffect, useState } from "react";
import { mergeMockRuns, readBrowserMockRuns } from "./browser-mock-runs";
import type { MockRunView } from "./mock-run";
import { recoverBrowserMockScores } from "./recover-browser-mock-scores";

// Account runs first, then anything this browser still has from the test.
// The first paint matches the server so hydration stays stable. The
// stored scores replace the empty card once they have been read.
export function useMergedMockRuns(serverRuns: MockRunView[]): MockRunView[] {
  const [browserRuns, setBrowserRuns] = useState<MockRunView[]>([]);

  useEffect(() => {
    let cancelled = false;
    // Defer the first read so the effect does not set state in the same
    // turn as mount (eslint react-hooks/set-state-in-effect).
    const timer = window.setTimeout(() => {
      if (cancelled) return;
      setBrowserRuns(readBrowserMockRuns());
      void recoverBrowserMockScores().then(() => {
        if (!cancelled) setBrowserRuns(readBrowserMockRuns());
      });
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [serverRuns]);

  return mergeMockRuns(serverRuns, browserRuns);
}
