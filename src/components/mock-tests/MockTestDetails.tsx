import type { ReactNode } from "react";
import Link from "next/link";
import { AppCard } from "@/components/app/AppCard";
import { PlanUpgradeButton } from "@/components/pricing/PlanUpgradeButton";
import {
  MockPacePill,
  MockTestStartMenu,
} from "@/components/mock-tests/MockTestStartMenu";
import {
  buttonBase,
  buttonSizes,
  buttonVariants,
  cx,
  focus,
  text,
} from "@/features/design/design-tokens";
import { MOCK_TESTS_HUB_PATH } from "@/features/mock-tests/mock-test-1-routes";
import type { MockStartOption } from "@/features/mock-tests/mock-test-section-buttons";

export type MockTestAccessLabel = "free" | "plan" | "locked";

const ACCESS_PILL: Record<MockTestAccessLabel, { label: string; className: string }> = {
  free: { label: "Free", className: "bg-academy-blue-soft text-academy-blue" },
  plan: { label: "Test Sprint", className: "bg-academy-blue-soft text-academy-blue" },
  locked: { label: "Locked", className: "bg-academy-navy text-white" },
};

const STEPS: { title: string; body?: string }[] = [
  {
    title: "Set aside about 2 hours and 40 minutes for the full mock test.",
    body: "Press Start, then choose Full mock test to sit the whole exam. To practice one part, choose Listening, Reading, Writing or Speaking instead.",
  },
  { title: "Choose how you want to practice." },
  {
    title: "Listening and Reading show a practice score when you finish.",
    body: "Writing and Speaking can be sent for AI review at the end of those sections. A free account includes 1 Speaking evaluation and 1 Writing evaluation. Your Listening, Reading and Writing answers are saved in this browser as you go.",
  },
  {
    title: "Get set up before you begin.",
    body: "Use headphones or speakers. Allow microphone access when your browser asks, so we can record your Speaking answers. A laptop or desktop feels closest to the real test. Keep a pen and paper nearby for notes, because you'll have them on test day.",
  },
];

const MODES: { pace: MockStartOption["pace"]; title: string; body: string }[] = [
  {
    pace: "real",
    title: "Full mock test",
    body: "Works like the real exam. Each screen moves on by itself when its time runs out. Audio plays only once, and you can't pause it. You can go back to the previous screen. You see your results at the end.",
  },
  {
    pace: "own",
    title: "One section",
    body: "Goes at your own pace. You can pause, replay and rewind the audio, and you move on when you're ready. You see your results as soon as you finish that section.",
  },
];

// Start page for one mock test: what to expect, then a Start button that
// opens the full mock and per-section options.
export function MockTestDetails({
  title,
  access,
  options,
  note,
  attempts,
}: {
  title: string;
  access: MockTestAccessLabel;
  options: MockStartOption[];
  note?: string;
  attempts?: ReactNode;
}) {
  const pill = ACCESS_PILL[access];
  const locked = access === "locked";

  return (
    <div className="mx-auto w-full max-w-4xl">
      <header>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className={cx(text.heading, "text-3xl sm:text-[2rem]")}>{title}</h1>
          <Link
            href={MOCK_TESTS_HUB_PATH}
            className={cx(
              "mt-2 text-sm font-semibold text-brand underline-offset-2 hover:underline",
              focus.ring,
            )}
          >
            All mock tests
          </Link>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2.5">
          <span
            className={cx(
              "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em]",
              pill.className,
            )}
          >
            {pill.label}
          </span>
          <span className={cx("text-sm", text.secondary)}>
            All four sections · about 2 hours 40 minutes
          </span>
        </div>
        <p className={cx("mt-3 max-w-2xl text-base font-semibold leading-7", text.primary)}>
          Take a full mock test for the real exam experience, or practice one
          section at a time at your own pace.
        </p>
        {attempts}
      </header>

      {note ? (
        <p className="mt-5 rounded-xl bg-academy-navy-soft/60 px-4 py-3 text-sm leading-6 text-academy-navy ring-1 ring-academy-navy/10">
          {note}
        </p>
      ) : null}

      {locked ? (
        <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-academy-navy p-5 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-bold">{title} is included with Test Sprint</p>
            <p className="mt-0.5 text-sm text-white/75">
              Unlock all 20 mock tests and AI feedback on Writing and Speaking.
            </p>
          </div>
          <PlanUpgradeButton
            productCode="sprint"
            label="Unlock"
            withTopMargin={false}
            className={cx(buttonBase, buttonVariants.primary, buttonSizes.md, "shrink-0 px-8")}
          />
        </div>
      ) : null}

      <AppCard as="section" ariaLabel="Before you start" className="mt-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">
          Before you start
        </p>

        <ol className="mt-2">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3.5 border-b border-academy-line py-5 last:border-b-0"
            >
              <span
                aria-hidden
                className="grid h-8 w-8 place-items-center rounded-full bg-academy-navy-soft text-sm font-extrabold text-academy-navy"
              >
                {index + 1}
              </span>
              <div className="min-w-0 text-[15px] leading-6.5 text-academy-navy/80">
                <p>
                  <strong className="font-semibold text-academy-navy">{step.title}</strong>
                  {step.body ? ` ${step.body}` : null}
                </p>
                {index === 1 ? (
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {MODES.map((mode) => (
                      <div
                        key={mode.title}
                        className="rounded-xl border border-academy-line p-4"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <strong className="font-bold text-academy-navy">{mode.title}</strong>
                          <MockPacePill pace={mode.pace} />
                        </div>
                        <p className="mt-1.5 text-sm leading-6">{mode.body}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-4 border-t border-academy-line pt-6">
          <MockTestStartMenu options={options} locked={locked} />
        </div>
      </AppCard>

      <div className="mt-5 flex items-start gap-3 rounded-2xl bg-amber-50 px-4 py-3.5 ring-1 ring-amber-200 sm:px-5">
        <span className="mt-0.5 shrink-0 rounded-full bg-academy-amber px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-academy-paper">
          Note
        </span>
        <p className="text-sm leading-6 text-amber-900">
          CELPIP changes its test from time to time. We update our mock tests to
          match, but there may be a short gap before a change appears here. For
          the latest official test format, check celpip.ca.
        </p>
      </div>

      <p className={cx("mt-6 text-center text-xs leading-5", text.muted)}>
        Scores shown on CELPIP Decoded are practice estimates, not official
        CELPIP scores. CELPIP Decoded is independent and not affiliated with
        Paragon Testing Enterprises.
      </p>
    </div>
  );
}
