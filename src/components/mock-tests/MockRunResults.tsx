"use client";

import Link from "next/link";
import { AppCard } from "@/components/app/AppCard";
import { AppSectionHeader } from "@/components/app/AppSectionHeader";
import { cx, focus, text } from "@/features/design/design-tokens";
import {
  mockSectionHref,
  sectionLabel,
  type MockRunView,
} from "@/features/mock-tests/mock-run";
import { mockHubProgress } from "@/features/mock-tests/mock-hub-progress";
import {
  resultSectionSlug,
  savedResultState,
} from "@/features/mock-tests/result-presentation";
import { useMergedMockRuns } from "@/features/mock-tests/use-merged-mock-runs";

export function MockRunResults({
  slug,
  title,
  runs,
}: {
  slug: string;
  title: string;
  runs: MockRunView[];
}) {
  const visibleRuns = useMergedMockRuns(runs);
  const submitted = visibleRuns.filter(
    (run) => run.slug === slug && run.status === "submitted",
  );
  const { openRun: open } = mockHubProgress(visibleRuns, slug);
  const usedAnchors = new Set<string>();

  return (
    <div className="w-full">
      <AppSectionHeader
        title={`${title} results`}
        description="Each finished attempt stays on your account. Listening and Reading are ready at once. Writing and Speaking can still say Marking."
        action={
          <Link
            href={`/dashboard/mock-tests/${slug}`}
            className={cx(
              "text-sm font-semibold text-brand underline-offset-2 hover:underline",
              focus.ring,
            )}
          >
            Back to {title}
          </Link>
        }
      />

      {open ? (
        <p className={cx("mt-4 text-sm", text.secondary)}>
          <Link
            href={mockSectionHref(slug, open.section, open.mode)}
            className={cx("font-semibold text-academy-navy underline-offset-2 hover:underline", focus.ring)}
          >
            Resume {sectionLabel(open.section)}
          </Link>
        </p>
      ) : null}

      {submitted.length === 0 ? (
        <AppCard className="mt-6">
          <p className={text.secondary}>
            No finished section yet. Your answers are saved while you are in the test. The result appears here when a section is finished.
          </p>
        </AppCard>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {submitted.map((run) => {
            const label = run.summary?.label ?? sectionLabel(run.section);
            const state = savedResultState(label, run.summary?.detail);
            const sectionAnchor = resultSectionSlug(run.section || label);
            const primary = !usedAnchors.has(sectionAnchor);
            usedAnchors.add(sectionAnchor);
            const anchor = primary ? sectionAnchor : `${sectionAnchor}-${run.id}`;
            return (
              <div key={run.id} id={anchor} className="scroll-mt-24">
                <AppCard as="article">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className={cx(text.heading, "text-lg")}>{label}</h2>
                    <span
                      className={
                        state === "marking"
                          ? "rounded-full bg-cream px-3 py-1 text-xs font-semibold text-ink"
                          : "rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand"
                      }
                    >
                      {state === "marking" ? "Marking" : "Ready"}
                    </span>
                  </div>
                  <p className={cx("mt-2 text-sm leading-6", text.secondary)}>
                    {run.summary?.detail ?? "Finished"}
                  </p>
                  <p className={cx("mt-2 text-sm leading-6", text.secondary)}>
                    {run.mode === "full" ? "Full mock test" : "One section"}
                    {" · "}
                    {new Date(run.updatedAt).toLocaleDateString("en-CA", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                  {state === "marking" ? (
                    <p className="mt-3 text-sm leading-6 text-ink/70">
                      Waiting to be marked if this account is past its free
                      evaluations.{" "}
                      <Link href="/pricing" className="font-semibold text-brand">
                        Upgrade
                      </Link>
                    </p>
                  ) : null}
                </AppCard>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
