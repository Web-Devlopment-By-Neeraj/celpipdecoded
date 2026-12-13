"use client";

import Link from "next/link";
import { useState } from "react";

type Timeline = "soon" | "later" | "exploring";
type Need = "mocks" | "method" | "teacher";
type Format = "self" | "videos" | "class" | "private";

const recommendation: Record<
  string,
  { name: string; detail: string; href: string; cta: string }
> = {
  free: {
    name: "Free",
    detail: "Start with Mock Test 1. It stays free, and no card is needed.",
    href: "/signup",
    cta: "Start free",
  },
  sprint: {
    name: "Test Sprint, $49 / month",
    detail: "All 20+ mock tests, with AI feedback on Writing and Speaking.",
    href: "/pricing",
    cta: "See Test Sprint",
  },
  course: {
    name: "Decoded Course, $199 one time",
    detail: "Four modules in English and Hindi, with 3 months of Test Sprint.",
    href: "/courses",
    cta: "See the course",
  },
  batch: {
    name: "Live Batch, $99 / 2 weeks",
    detail: "Eight live classes. Week 1 is Listening and Reading. Week 2 is Writing and Speaking.",
    href: "/live-classes",
    cta: "See live classes",
  },
  private: {
    name: "Private 1:1, $49 / hour",
    detail: "One hour with Amar, or $129 for 3 sessions.",
    href: "/book",
    cta: "Book a time",
  },
};

function pick(timeline: Timeline, need: Need, format: Format) {
  if (need === "teacher" && format === "private") return "private";
  if (need === "teacher" || format === "class") return "batch";
  if (need === "method" || format === "videos") return "course";
  if (timeline === "exploring" && format === "self") return "free";
  return "sprint";
}

const fieldClass =
  "mt-2 block w-full rounded-xl border border-ink/15 bg-white px-3 py-2 text-sm text-ink";

export function PlanQuiz() {
  const [timeline, setTimeline] = useState<Timeline>("soon");
  const [need, setNeed] = useState<Need>("mocks");
  const [format, setFormat] = useState<Format>("self");
  const [shown, setShown] = useState(false);
  const result = recommendation[pick(timeline, need, format)];

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        setShown(true);
      }}
    >
      <label className="block text-sm font-medium">
        When is your test?
        <select
          className={fieldClass}
          value={timeline}
          onChange={(event) => {
            setTimeline(event.target.value as Timeline);
            setShown(false);
          }}
        >
          <option value="soon">In the next month</option>
          <option value="later">In a few months</option>
          <option value="exploring">No date yet</option>
        </select>
      </label>
      <label className="block text-sm font-medium">
        What do you need most?
        <select
          className={fieldClass}
          value={need}
          onChange={(event) => {
            setNeed(event.target.value as Need);
            setShown(false);
          }}
        >
          <option value="mocks">More mock tests</option>
          <option value="method">The full method</option>
          <option value="teacher">A teacher</option>
        </select>
      </label>
      <label className="block text-sm font-medium">
        How do you want to learn?
        <select
          className={fieldClass}
          value={format}
          onChange={(event) => {
            setFormat(event.target.value as Format);
            setShown(false);
          }}
        >
          <option value="self">On my own</option>
          <option value="videos">Course videos</option>
          <option value="class">A live class</option>
          <option value="private">Private 1:1</option>
        </select>
      </label>
      <button
        type="submit"
        className="inline-flex h-11 items-center rounded-full bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark"
      >
        Show my plan
      </button>
      {shown ? (
        <div className="rounded-2xl bg-white p-5 ring-1 ring-ink/10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            A fit for you
          </p>
          <p className="mt-2 font-serif text-2xl font-bold">{result.name}</p>
          <p className="mt-2 text-sm leading-6 text-ink/70">{result.detail}</p>
          <Link
            href={result.href}
            className="mt-4 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white"
          >
            {result.cta}
          </Link>
        </div>
      ) : null}
    </form>
  );
}
