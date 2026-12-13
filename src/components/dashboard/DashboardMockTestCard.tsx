"use client";

import { AppButtonLink } from "@/components/app/AppButtonLink";
import { AppCard } from "@/components/app/AppCard";
import { AppSectionHeader } from "@/components/app/AppSectionHeader";
import { cx, focus, text } from "@/features/design/design-tokens";
import { listeningCopy } from "@/features/exam-engine/listening-copy";
import { MockAttemptNote } from "@/components/mock-tests/MockAttemptNote";
import {
  MOCK_TEST_1_HUB_PATH,
  MOCK_TESTS_HUB_PATH,
} from "@/features/mock-tests/mock-test-1-routes";
import {
  mockResultsHref,
  mockSectionHref,
  sectionLabel,
  type MockRunView,
} from "@/features/mock-tests/mock-run";
import { useMergedMockRuns } from "@/features/mock-tests/use-merged-mock-runs";
import Link from "next/link";

const DASHBOARD_MOCKS = [
  {
    number: 1,
    href: MOCK_TEST_1_HUB_PATH,
    description: "Full mock or one section. Listening, Reading, Writing, Speaking.",
  },
  {
    number: 2,
    href: "/dashboard/mock-tests/mock-test-2",
    description: "Full mock or one section.",
  },
  {
    number: 3,
    href: "/dashboard/mock-tests/mock-test-3",
    description: "Full mock or one section.",
  },
  {
    number: 4,
    href: "/dashboard/mock-tests/mock-test-4",
    description: "Full mock or one section.",
  },
] as const;

const MOCK_TEST_1_SKILLS = [
  "listening",
  "reading",
  "writing",
  "speaking",
] as const;

function latestSubmitted(runs: MockRunView[], section: string) {
  return runs.find(
    (run) =>
      run.slug === "mock-test-1" &&
      run.section === section &&
      run.status === "submitted",
  );
}

export function DashboardMockTestCard({ runs = [] }: { runs?: MockRunView[] }) {
  const visibleRuns = useMergedMockRuns(runs);
  const latest = visibleRuns.find((run) => run.status === "submitted");
  const nextSkill =
    MOCK_TEST_1_SKILLS.find((skill) => !latestSubmitted(visibleRuns, skill)) ??
    "listening";
  const history = visibleRuns
    .filter((run) => run.slug === "mock-test-1" && run.status === "submitted")
    .slice(0, 4);

  return (
    <section aria-label={listeningCopy.mockTestsHeading}>
      <AppSectionHeader
        title={listeningCopy.mockTestsHeading}
        description="Choose a mock test, or open the full list."
      />

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.4fr_0.8fr]">
        <AppCard as="article" padding="compact">
          <h3 className={cx(text.heading, "text-lg")}>Mock Test 1</h3>
          <p className={cx("mt-2 text-sm leading-6", text.secondary)}>
            Full mock or one section. A tile shows a saved result only when that section is finished.
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {MOCK_TEST_1_SKILLS.map((skill) => {
              const saved = latestSubmitted(visibleRuns, skill);
              return (
                <li key={skill}>
                  <Link
                    href={mockSectionHref("mock-test-1", skill, "section")}
                    className="block rounded-2xl bg-academy-paper px-3 py-3 ring-1 ring-academy-line transition-colors hover:ring-brand/40"
                  >
                    <span className="text-sm font-semibold text-academy-navy">
                      {sectionLabel(skill)}
                    </span>
                    <span className={cx("mt-1 block text-xs leading-5", text.secondary)}>
                      {saved?.summary?.detail ?? "Not started"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </AppCard>

        <article className="flex flex-col rounded-2xl bg-academy-navy p-5 text-white sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
            Next step
          </p>
          <h3 className="mt-2 font-serif text-2xl font-bold">
            {sectionLabel(nextSkill)}
          </h3>
          <p className="mt-2 text-sm leading-6 text-white/75">
            {latestSubmitted(visibleRuns, nextSkill)
              ? "Every Mock Test 1 section has a saved result. Open the results, or run it again."
              : "This is the next Mock Test 1 section without a saved result."}
          </p>
          <div className="mt-5">
            <AppButtonLink
              href={mockSectionHref("mock-test-1", nextSkill, "section")}
              size="md"
            >
              Open {sectionLabel(nextSkill)}
            </AppButtonLink>
          </div>
        </article>
      </div>

      {history.length > 0 ? (
        <div className="mt-5">
          <h3 className={cx(text.heading, "text-base")}>Recent Mock Test 1 attempts</h3>
          <ul className="mt-3 space-y-2">
            {history.map((run) => (
              <li key={run.id}>
                <Link
                  href={`${mockResultsHref(run.slug)}#${run.section}`}
                  className={cx(
                    "flex flex-wrap items-baseline justify-between gap-2 rounded-2xl bg-white px-4 py-3 text-sm ring-1 ring-ink/10",
                    focus.ring,
                  )}
                >
                  <span className="font-semibold text-academy-navy">
                    {sectionLabel(run.section)}
                  </span>
                  <span className={text.secondary}>
                    {run.summary?.detail ?? "Finished"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {latest ? (
        <p className={cx("mt-4 text-sm leading-6", text.secondary)}>
          Latest result: {sectionLabel(latest.section)}
          {latest.summary ? ` · ${latest.summary.detail}` : ""}.{" "}
          <Link href={mockResultsHref(latest.slug)} className="font-semibold text-academy-navy underline-offset-2 hover:underline">
            See full results
          </Link>
        </p>
      ) : null}

      <div className="mt-3">
        <MockAttemptNote runs={visibleRuns} slug="mock-test-1" />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {DASHBOARD_MOCKS.map((mock) => (
          <AppCard
            key={mock.number}
            as="article"
            padding="compact"
            className="flex flex-col"
          >
            <h3 className={cx(text.heading, "text-lg")}>
              Mock Test {mock.number}
            </h3>
            <p className={cx("mt-3 text-sm leading-6", text.secondary)}>
              {mock.description}
            </p>
            <div className="mt-auto pt-5">
              <AppButtonLink href={mock.href} size="md">
                Open Mock Test {mock.number}
              </AppButtonLink>
            </div>
          </AppCard>
        ))}
      </div>

      <div className="mt-5">
        <AppButtonLink href={MOCK_TESTS_HUB_PATH} variant="secondary" size="md">
          Go to all mock tests
        </AppButtonLink>
      </div>
    </section>
  );
}
