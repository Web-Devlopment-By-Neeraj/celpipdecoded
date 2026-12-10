"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { AppStatusBadge } from "@/components/app/AppStatusBadge";
import { PlanUpgradeDialog } from "@/components/pricing/PlanUpgradeDialog";
import {
  buttonBase,
  buttonVariants,
  cardStyles,
  cx,
  focus,
  text,
} from "@/features/design/design-tokens";
import type { StatusToneName } from "@/features/design/status-styles";
import {
  mockResultsHref,
  mockSectionHref,
  sectionLabel,
} from "@/features/mock-tests/mock-run";
import {
  MOCK_SECTION_ORDER,
  type MockHubProgress,
  type MockHubStatus,
  type MockSectionState,
} from "@/features/mock-tests/mock-hub-progress";
import type { MockTestSectionKey } from "@/features/mock-tests/mock-test-section-buttons";

export type MockHubAccess = "free" | "open" | "locked" | "soon" | "future";

export type MockHubCard = {
  key: string;
  href: string | null;
  title: string;
  slug: string | null;
  access: MockHubAccess;
  progress: MockHubProgress;
  lastActivity: string | null;
};

const FILTERS = [
  { id: "all", label: "All" },
  { id: "not-started", label: "Not started" },
  { id: "in-progress", label: "In progress" },
  { id: "completed", label: "Completed" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

const STATUS_BADGE: Record<MockHubStatus, { label: string; tone: StatusToneName }> = {
  "not-started": { label: "Not started", tone: "neutral" },
  "in-progress": { label: "In progress", tone: "warning" },
  completed: { label: "Completed", tone: "success" },
};

const TILE_LABELS: Record<MockTestSectionKey, string> = {
  listening: "Listen",
  reading: "Read",
  writing: "Write",
  speaking: "Speak",
};

const cardButton = cx(buttonBase, "h-10 px-4 text-sm");

export function MockTestHubList({ cards }: { cards: MockHubCard[] }) {
  const [filter, setFilter] = useState<FilterId>("all");
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [dialogKey, setDialogKey] = useState(0);

  const counted = cards.filter((card) => card.access !== "future");
  const visible = cards.filter((card) => {
    if (card.access === "future") return filter === "all";
    return filter === "all" || card.progress.status === filter;
  });

  function openUpgrade() {
    setDialogKey((value) => value + 1);
    setUpgradeOpen(true);
  }

  return (
    <section aria-label="Mock test list" className="mt-8">
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((item) => {
          const count =
            item.id === "all"
              ? counted.length
              : counted.filter((card) => card.progress.status === item.id).length;
          const selected = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(item.id)}
              className={cx(
                "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors",
                focus.ring,
                selected
                  ? "bg-academy-navy text-white"
                  : "bg-academy-paper text-academy-navy ring-1 ring-academy-navy/15 hover:bg-academy-navy-soft",
              )}
            >
              {item.label}
              <span
                className={cx(
                  "tabular-nums",
                  selected ? "text-white/70" : "text-academy-navy/50",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
        <span className={cx("ml-auto hidden text-xs sm:inline", text.muted)}>
          Sorted by number
        </span>
      </div>

      {visible.length === 0 ? (
        <p
          className={cx(
            "mt-5 rounded-2xl border border-dashed border-academy-navy/20 px-5 py-10 text-center text-sm",
            text.secondary,
          )}
        >
          No mock tests here yet.
        </p>
      ) : (
        <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((card) => (
            <li key={card.key} className="flex">
              {card.access === "locked" ? (
                <LockedCard card={card} onUnlock={openUpgrade} />
              ) : card.access === "soon" || card.access === "future" ? (
                <SoonCard card={card} />
              ) : (
                <OpenCard card={card} />
              )}
            </li>
          ))}
        </ul>
      )}

      <PlanUpgradeDialog
        key={dialogKey}
        open={upgradeOpen}
        productCode="sprint"
        onClose={() => setUpgradeOpen(false)}
      />
    </section>
  );
}

function CardHeader({ title, href, badge }: { title: string; href?: string | null; badge: ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <h2 className={cx(text.heading, "min-w-0 truncate text-lg")}>
        {href ? (
          <Link href={href} className={cx("rounded-sm hover:text-brand", focus.ring)}>
            {title}
          </Link>
        ) : (
          title
        )}
      </h2>
      <div className="ml-auto flex shrink-0 items-center gap-1.5">{badge}</div>
    </div>
  );
}

function SectionTiles({ sections }: { sections: Record<MockTestSectionKey, MockSectionState> }) {
  return (
    <dl className="grid grid-cols-4 gap-1.5">
      {MOCK_SECTION_ORDER.map((key) => {
        const section = sections[key];
        return (
          <div
            key={key}
            title={section.state === "missing" ? "Not in this test yet" : undefined}
            className={cx(
              "flex min-w-0 flex-col items-center rounded-xl px-1 py-2 text-center",
              section.state === "open"
                ? "bg-amber-50 ring-1 ring-amber-200"
                : section.state === "done"
                  ? "bg-academy-blue-soft"
                  : "bg-academy-paper-warm",
              section.state === "missing" ? "opacity-50" : "",
            )}
          >
            <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-academy-navy/60">
              {TILE_LABELS[key]}
            </dt>
            <dd
              className={cx(
                "mt-0.5 text-sm font-bold tabular-nums",
                section.state === "open"
                  ? "text-amber-900"
                  : section.state === "done"
                    ? "text-academy-blue"
                    : "text-academy-navy/35",
              )}
            >
              {tileValue(section)}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

function tileValue(section: MockSectionState): string {
  switch (section.state) {
    case "done":
      return section.score ?? "Done";
    case "open":
      return "Saved";
    default:
      return "–";
  }
}

function OpenCard({ card }: { card: MockHubCard }) {
  const { progress } = card;
  const badge = STATUS_BADGE[progress.status];
  const open = progress.openRun;
  const href = card.href ?? "#";

  return (
    <article className={cx(cardStyles.default, "flex w-full flex-col gap-4 p-5")}>
      <CardHeader
        title={card.title}
        href={card.href}
        badge={
          <>
            {card.access === "free" ? <AppStatusBadge tone="info">Free</AppStatusBadge> : null}
            <AppStatusBadge tone={badge.tone}>{badge.label}</AppStatusBadge>
          </>
        }
      />

      <SectionTiles sections={progress.sections} />

      <p className={cx("text-[13px] leading-5", text.muted)}>
        {open
          ? `${sectionLabel(open.section)} saved${card.lastActivity ? ` · ${card.lastActivity}` : ""}`
          : progress.hasResults
            ? `Results saved${card.lastActivity ? ` · ${card.lastActivity}` : ""}`
            : "About 2 h 40 min for the full mock test"}
      </p>

      <div className="mt-auto flex flex-wrap gap-2">
        {open && card.slug ? (
          <>
            <Link
              href={mockSectionHref(card.slug, open.section, open.mode)}
              className={cx(cardButton, buttonVariants.primary)}
            >
              Resume {sectionLabel(open.section)}
            </Link>
            <Link href={href} className={cx(cardButton, buttonVariants.secondary)}>
              Open test
            </Link>
          </>
        ) : progress.hasResults && card.slug ? (
          <>
            <Link
              href={mockResultsHref(card.slug)}
              className={cx(cardButton, "bg-academy-navy text-white hover:bg-academy-navy-dark")}
            >
              See results
            </Link>
            <Link href={href} className={cx(cardButton, buttonVariants.secondary)}>
              {progress.status === "completed" ? "Retake" : "Continue"}
            </Link>
          </>
        ) : (
          <Link href={href} className={cx(cardButton, buttonVariants.primary)}>
            Start
          </Link>
        )}
      </div>
    </article>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

function LockedCard({ card, onUnlock }: { card: MockHubCard; onUnlock: () => void }) {
  return (
    <article
      aria-label={`${card.title}, locked`}
      className={cx(cardStyles.default, "relative flex min-h-[15rem] w-full flex-col gap-4 overflow-hidden p-5")}
    >
      <CardHeader
        title={card.title}
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-academy-navy px-2.5 py-1 text-xs font-semibold text-white">
            <LockIcon className="h-3 w-3" />
            Locked
          </span>
        }
      />

      <div aria-hidden className="pointer-events-none select-none opacity-60 blur-[5px]">
        <div className="grid grid-cols-4 gap-1.5">
          {MOCK_SECTION_ORDER.map((key) => (
            <div key={key} className="rounded-xl bg-academy-paper-warm px-1 py-2 text-center">
              <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-academy-navy/60">
                {TILE_LABELS[key]}
              </div>
              <div className="mt-0.5 text-sm font-bold text-academy-navy">9</div>
            </div>
          ))}
        </div>
        <p className={cx("mt-3 text-[13px]", text.secondary)}>
          Full mock test · all four sections · about 2 h 40 min
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 top-14 flex flex-col items-center justify-center gap-2 bg-gradient-to-b from-academy-paper/20 to-academy-paper/90 px-4 text-center">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-academy-navy text-white shadow-sm">
          <LockIcon className="h-5 w-5" />
        </span>
        <p className={cx("text-sm font-bold", text.primary)}>Included with Test Sprint</p>
        <button
          type="button"
          onClick={onUnlock}
          aria-label={`Unlock ${card.title}`}
          className={cx(cardButton, buttonVariants.primary, "px-6")}
        >
          Unlock
        </button>
      </div>
    </article>
  );
}

function SoonCard({ card }: { card: MockHubCard }) {
  return (
    <article
      className={cx(
        "flex min-h-[8rem] w-full flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-academy-navy/20 px-5 py-6 text-center",
      )}
    >
      <h2 className={cx(text.heading, "text-lg")}>{card.title}</h2>
      <p className={cx("text-sm", text.muted)}>
        {card.access === "soon" ? "Coming soon · on your plan" : "Coming soon"}
      </p>
    </article>
  );
}
