import Link from "next/link";
import { FAQ_ITEMS } from "@/features/marketing/faq";
import { PlanQuiz } from "./PlanQuiz";
import { Container, Eyebrow } from "./primitives";

const steps = [
  {
    title: "Decode",
    body: "Learn what each CELPIP task is actually scoring, so the question stops feeling random.",
  },
  {
    title: "Practice",
    body: "Run real-format mocks and use AI feedback on Writing and Speaking.",
  },
  {
    title: "Succeed",
    body: "Keep the attempts that show a gain, then decide if you need a course or a teacher.",
  },
];

const included = [
  {
    title: "Mock tests",
    body: "Mock Test 1 is free. Test Sprint opens the rest of the 20+ mocks.",
  },
  {
    title: "AI feedback",
    body: "Writing and Speaking come back with criteria, mistakes, and a stronger answer.",
  },
  {
    title: "A saved result",
    body: "Every finished attempt stays on your account, including one section on its own.",
  },
];

const tools = [
  {
    title: "CRS calculator",
    body: "See how a higher CLB changes Express Entry points.",
    href: "/crs",
  },
  {
    title: "Which module costs you points",
    body: "Find the skill holding the score back.",
    href: "/diagnostic",
  },
  {
    title: "Express Entry draws",
    body: "Latest draw dates and cut-off scores.",
    href: "/draws",
  },
  {
    title: "Free PDFs",
    body: "Templates and cheat sheets for every module.",
    href: "/pdfs",
  },
];

export function ScoreGoalSection() {
  return (
    <section className="bg-white text-ink">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-8 rounded-3xl bg-cream p-6 ring-1 ring-ink/10 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <Eyebrow className="text-brand">Score goal</Eyebrow>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Know the points you are preparing for
            </h2>
            <p className="mt-4 text-base leading-7 text-ink/70">
              A CLB change moves Express Entry points. Check the CRS calculator
              before you pick a plan, so practice time goes to the module that
              costs you points.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href="/crs"
              className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Check my CRS points
            </Link>
            <Link
              href="/diagnostic"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-ink ring-1 ring-ink/15"
            >
              Which module costs points
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function MethodSection() {
  return (
    <section id="program" className="bg-cream text-ink">
      <Container className="py-16 sm:py-24">
        <div className="max-w-2xl">
          <Eyebrow className="text-brand">How it works</Eyebrow>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Decode. Practice. Succeed.
          </h2>
        </div>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/10 sm:p-8"
            >
              <span className="text-sm font-semibold text-brand">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/70">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function WhatYouGetSection() {
  return (
    <section id="mock-tests" className="bg-white text-ink">
      <Container className="py-16 sm:py-24">
        <div className="max-w-2xl">
          <Eyebrow className="text-brand">What you get</Eyebrow>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Practice that keeps a record
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {included.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl bg-cream p-6 ring-1 ring-ink/10 sm:p-8"
            >
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/70">{item.body}</p>
            </article>
          ))}
        </div>
        <Link
          href="/mock-tests"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-6 text-sm font-semibold text-white"
        >
          See mock tests
        </Link>
      </Container>
    </section>
  );
}

export function CourseBand() {
  return (
    <section id="courses" className="bg-cream text-ink">
      <Container className="grid gap-8 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <Eyebrow className="text-brand">Decoded Course</Eyebrow>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            English and Hindi, one payment
          </h2>
          <p className="mt-4 text-base leading-7 text-ink/70">
            Four modules, task templates, and 3 months of Test Sprint. $199
            once. Best value if you want the method, not only more tests.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Link
            href="/courses"
            className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Get the course, $199
          </Link>
          <Link
            href="/courses"
            className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-ink ring-1 ring-ink/15"
          >
            Watch the free videos
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function FreeToolsBand() {
  return (
    <section id="free-tools" className="bg-ink text-cream">
      <Container className="py-16 sm:py-20">
        <Eyebrow className="text-brand-mint">Free tools</Eyebrow>
        <h2 className="mt-3 max-w-xl font-serif text-3xl font-bold tracking-tight sm:text-4xl">
          Use these before you pay for anything
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 transition-colors hover:bg-white/10"
            >
              <h3 className="font-semibold text-white">{tool.title}</h3>
              <p className="mt-2 text-sm leading-6 text-cream/70">{tool.body}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function MeetBand() {
  return (
    <section id="meet" className="bg-white text-ink">
      <Container className="grid gap-8 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <Eyebrow className="text-brand">Meet Amar</Eyebrow>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            I maxed CELPIP for my PR. Now I teach that method.
          </h2>
        </div>
        <div>
          <p className="text-base leading-7 text-ink/70">
            Amar scored CLB 10+ and built CELPIP Decoded around the tasks that
            actually move a score. The course, the live batch, and the private
            hour all use the same method.
          </p>
          <Link
            href="/meet"
            className="mt-6 inline-flex h-12 items-center rounded-full bg-ink px-6 text-sm font-semibold text-white"
          >
            Meet Amar
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function PlanQuizSection() {
  return (
    <section id="quiz" className="bg-cream text-ink">
      <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-2">
        <div>
          <Eyebrow className="text-brand">Which plan fits me</Eyebrow>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Three questions, one recommendation
          </h2>
          <p className="mt-4 text-base leading-7 text-ink/70">
            The quiz points at Free, Test Sprint, the Decoded Course, the live
            batch, or private time. You can still open every plan on the
            pricing page.
          </p>
        </div>
        <PlanQuiz />
      </Container>
    </section>
  );
}

export function FaqSection() {
  return (
    <section id="faq" className="bg-white text-ink">
      <Container className="py-16 sm:py-24">
        <Eyebrow className="text-brand">FAQ</Eyebrow>
        <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
          Questions students ask first
        </h2>
        <div className="mt-8 divide-y divide-ink/10 rounded-2xl bg-cream ring-1 ring-ink/10">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="group px-5 py-4 sm:px-6">
              <summary className="cursor-pointer list-none font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {item.question}
              </summary>
              <p className="mt-3 text-sm leading-6 text-ink/70">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="bg-navy-panel text-white">
      <Container className="py-16 text-center sm:py-20">
        <h2 className="mx-auto max-w-3xl font-serif text-3xl font-bold tracking-tight sm:text-4xl">
          Start with Mock Test 1. It is free.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/70">
          One full mock, or one section. Two AI evaluations. No card.
        </p>
        <Link
          href="/signup"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-brand px-7 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Start free
        </Link>
      </Container>
    </section>
  );
}
