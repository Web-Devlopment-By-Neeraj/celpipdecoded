import type { ReactNode } from "react";

export function MarketingPage({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  children?: ReactNode;
}) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-cream text-ink">
      <article className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-7 text-ink/70">{lede}</p>
        {children ? <div className="mt-8">{children}</div> : null}
      </article>
    </main>
  );
}
