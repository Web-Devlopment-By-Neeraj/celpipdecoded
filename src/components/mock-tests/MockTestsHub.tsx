"use client";

import { AppButtonLink } from "@/components/app/AppButtonLink";
import { AppCard } from "@/components/app/AppCard";
import { AppProgressBar } from "@/components/app/AppProgressBar";
import { PlanUpgradeButton } from "@/components/pricing/PlanUpgradeButton";
import {
  MockTestHubList,
  type MockHubCard,
} from "@/components/mock-tests/MockTestHubList";
import { buttonBase, buttonSizes, buttonVariants, cx, text } from "@/features/design/design-tokens";
import { MOCK_TEST_1_HUB_PATH } from "@/features/mock-tests/mock-test-1-routes";
import {
  mockResultsHref,
  mockSectionHref,
  sectionLabel,
  type MockRunView,
} from "@/features/mock-tests/mock-run";
import {
  formatRunDate,
  mockHubProgress,
} from "@/features/mock-tests/mock-hub-progress";
import type { MockTestSectionKey } from "@/features/mock-tests/mock-test-section-buttons";
import {
  buildMockTestHub,
  learnerMockPath,
  type LearnerMockTestSummary,
} from "@/features/mock-tests/published-mock-catalog";
import { useMergedMockRuns } from "@/features/mock-tests/use-merged-mock-runs";

const FUTURE_SLOTS = { from: 21, to: 30 } as const;

export function MockTestsHub({
  mocksUnlocked,
  published,
  runs,
}: {
  mocksUnlocked: boolean;
  published: LearnerMockTestSummary[];
  runs: MockRunView[];
}) {
  const visibleRuns = useMergedMockRuns(runs);
  const cards = buildHubCards(mocksUnlocked, published, visibleRuns);
  const counted = cards.filter((card) => card.access !== "future");
  const completed = counted.filter(
    (card) => card.progress.status === "completed",
  ).length;
  const titles = new Map(cards.map((card) => [card.slug, card.title]));
  const openIds = new Set(cards.map((card) => card.progress.openRun?.id));
  const latest =
    visibleRuns.find(
      (run) =>
        titles.has(run.slug) &&
        (run.status === "submitted" || openIds.has(run.id)),
    ) ?? null;

  return (
    <div className="w-full">
      <header className="max-w-2xl">
        <h1 className={cx(text.heading, "text-3xl sm:text-[2rem]")}>Mock tests</h1>
        <p className={cx("mt-2 text-base leading-7", text.secondary)}>
          Take a full mock test for the real exam experience, or practice one
          section at a time at your own pace.
        </p>
      </header>

      <div
        className={cx(
          "mt-6 grid grid-cols-1 gap-4",
          mocksUnlocked ? "md:grid-cols-2" : "md:grid-cols-3",
        )}
      >
        <AppCard padding="compact" className="flex flex-col">
          <p className={summaryLabel}>Your progress</p>
          <p className={cx("mt-2 text-3xl font-extrabold tabular-nums", text.primary)}>
            {completed} of {counted.length}
          </p>
          <p className={cx("text-sm", text.secondary)}>mock tests completed</p>
          <AppProgressBar
            value={completed}
            max={Math.max(counted.length, 1)}
            label="Mock tests completed"
            showLabel={false}
            className="mt-auto pt-4"
          />
        </AppCard>

        <LatestActivityCard latest={latest} title={latest ? titles.get(latest.slug) : undefined} />

        {mocksUnlocked ? null : (
          <section
            aria-label="Unlock every mock test"
            className="flex flex-col rounded-2xl bg-academy-navy p-5 text-white shadow-sm"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-mint">
              Unlock every mock test
            </p>
            <p className="mt-2 text-xl font-extrabold">Test Sprint</p>
            <p className="mt-1.5 text-sm leading-6 text-white/80">
              All 20 mock tests, AI feedback on Writing and Speaking, and your
              results saved for every attempt. Cancel any time.
            </p>
            <div className="mt-auto pt-4">
              <PlanUpgradeButton
                productCode="sprint"
                label="See the plan"
                withTopMargin={false}
                className={cx(buttonBase, buttonVariants.primary, buttonSizes.md)}
              />
            </div>
          </section>
        )}
      </div>

      <MockTestHubList cards={cards} />

      <p className={cx("mt-8 text-center text-xs leading-5", text.muted)}>
        Scores are practice estimates, not official CELPIP scores. A full mock
        test runs like the real exam; one section runs at your own pace.
      </p>
    </div>
  );
}

const summaryLabel =
  "text-[11px] font-bold uppercase tracking-[0.14em] text-academy-navy/60";

function LatestActivityCard({
  latest,
  title,
}: {
  latest: MockRunView | null;
  title: string | undefined;
}) {
  if (!latest || !title) {
    return (
      <AppCard padding="compact" className="flex flex-col">
        <p className={summaryLabel}>Where to begin</p>
        <p className={cx("mt-2 text-xl font-extrabold", text.primary)}>
          Start with Mock Test 1
        </p>
        <p className={cx("mt-1.5 text-sm leading-6", text.secondary)}>
          Sit it as a full mock test, or try one section first to see how the
          test feels.
        </p>
        <div className="mt-auto pt-4">
          <AppButtonLink href={MOCK_TEST_1_HUB_PATH} variant="secondary">
            Open Mock Test 1
          </AppButtonLink>
        </div>
      </AppCard>
    );
  }

  const open = latest.status === "in_progress";
  const date = formatRunDate(latest.updatedAt);

  return (
    <AppCard padding="compact" className="flex flex-col">
      <p className={summaryLabel}>{open ? "Pick up where you left off" : "Latest result"}</p>
      <p className={cx("mt-2 text-xl font-extrabold", text.primary)}>
        {title} · {sectionLabel(latest.section)}
      </p>
      <p className={cx("mt-1.5 text-sm leading-6", text.secondary)}>
        {open
          ? `Your answers are saved${date ? ` from ${date}` : ""}.`
          : `${latest.summary?.detail ?? "Finished"}${date ? ` · ${date}` : ""}`}
      </p>
      <div className="mt-auto pt-4">
        {open ? (
          <AppButtonLink href={mockSectionHref(latest.slug, latest.section, latest.mode)}>
            Resume {sectionLabel(latest.section)}
          </AppButtonLink>
        ) : (
          <AppButtonLink href={mockResultsHref(latest.slug)} variant="secondary">
            See results
          </AppButtonLink>
        )}
      </div>
    </AppCard>
  );
}

function buildHubCards(
  mocksUnlocked: boolean,
  published: LearnerMockTestSummary[],
  runs: MockRunView[],
): MockHubCard[] {
  const publishedBySlot = new Map<number, LearnerMockTestSummary>();
  const extras: LearnerMockTestSummary[] = [];

  for (const entry of buildMockTestHub(published)) {
    if (entry.kind !== "published") continue;
    if (entry.slot) publishedBySlot.set(entry.slot, entry.test);
    else extras.push(entry.test);
  }

  const card = (
    base: Omit<MockHubCard, "progress" | "lastActivity">,
    sections?: readonly MockTestSectionKey[],
  ): MockHubCard => {
    const progress = mockHubProgress(runs, base.slug, sections);
    return { ...base, progress, lastActivity: formatRunDate(progress.lastActivity) };
  };

  const cards: MockHubCard[] = [
    card({
      key: "mock-test-1",
      href: MOCK_TEST_1_HUB_PATH,
      title: "Mock Test 1",
      slug: "mock-test-1",
      access: mocksUnlocked ? "open" : "free",
    }),
  ];

  const publishedCard = (test: LearnerMockTestSummary) =>
    card(
      {
        key: test.slug,
        href: learnerMockPath(test.slug),
        title: test.title,
        slug: test.slug,
        access: mocksUnlocked ? "open" : "locked",
      },
      test.sectionTypes,
    );

  for (let slot = 2; slot <= 20; slot += 1) {
    const test = publishedBySlot.get(slot);
    cards.push(
      test
        ? publishedCard(test)
        : card({
            key: `mock-test-${slot}`,
            href: `/dashboard/mock-tests/mock-test-${slot}`,
            title: `Mock Test ${slot}`,
            slug: `mock-test-${slot}`,
            access: mocksUnlocked ? "soon" : "locked",
          }),
    );
  }

  for (const test of extras) {
    cards.push(publishedCard(test));
  }

  for (let slot = FUTURE_SLOTS.from; slot <= FUTURE_SLOTS.to; slot += 1) {
    cards.push(
      card({
        key: `future-${slot}`,
        href: null,
        title: `Mock Test ${slot}`,
        slug: null,
        access: "future",
      }),
    );
  }

  return cards;
}
