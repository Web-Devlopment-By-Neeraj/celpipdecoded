import Link from "next/link";
import { brandCopy } from "@/features/brand/brand-copy";
import { marketingPlanCards } from "@/features/pricing/plan-upgrade-copy";
import { Container, Eyebrow } from "./primitives";

export function ProgramOptionsSection() {
  const cards = marketingPlanCards();

  return (
    <section id="pricing" className="bg-white text-foreground">
      <Container className="py-16 sm:py-24">
        <div className="max-w-2xl">
          <Eyebrow className="text-brand">Pricing</Eyebrow>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Choose how you prepare
          </h2>
          <p className="mt-5 text-lg leading-8 text-foreground/70">
            Start free, practice with Test Sprint, or get the Decoded Course.
            Live classes and private time sit beside them. Prices are in CAD.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((option) => (
            <div
              key={option.key}
              className={`relative flex flex-col rounded-2xl p-6 ring-1 sm:p-8 ${
                option.featured
                  ? "bg-navy-panel text-white shadow-xl shadow-brand-ink/20 ring-white/10"
                  : "bg-cream text-foreground ring-ink/10"
              }`}
            >
              {option.badge ? (
                <span
                  className={`absolute right-5 top-5 rounded-full px-3 py-1 text-xs font-semibold ${
                    option.featured
                      ? "bg-brand-mint text-ink"
                      : "bg-brand text-white"
                  }`}
                >
                  {option.badge}
                </span>
              ) : null}

              <h3
                className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                  option.featured ? "text-brand-mint" : "text-brand"
                }`}
              >
                {option.name}
              </h3>

              <p className="mt-5 pr-24">
                <span className="font-serif text-4xl font-bold">
                  {option.priceLabel}
                </span>{" "}
                <span
                  className={
                    option.featured ? "text-white/65" : "text-foreground/60"
                  }
                >
                  {option.pricePeriod}
                </span>
              </p>

              <p
                className={`mt-3 text-sm leading-6 ${
                  option.featured ? "text-white/75" : "text-foreground/70"
                }`}
              >
                {option.intro}
              </p>

              <ul
                className={`mt-6 flex flex-1 flex-col gap-3 text-sm leading-6 ${
                  option.featured ? "text-white/80" : "text-foreground/75"
                }`}
              >
                {option.benefits.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                        option.featured ? "bg-brand-mint" : "bg-brand"
                      }`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-2">
                <Link
                  href={option.href}
                  className={`inline-flex h-12 w-full items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                    option.featured
                      ? "bg-brand text-white hover:bg-brand-dark"
                      : "bg-white text-foreground ring-1 ring-ink/15 hover:bg-academy-navy-soft"
                  }`}
                >
                  {option.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-2xl text-sm leading-6 text-foreground/60">
          {brandCopy.practiceEstimateLine}
        </p>
      </Container>
    </section>
  );
}
