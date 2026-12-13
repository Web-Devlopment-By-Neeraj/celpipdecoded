import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/landing/MarketingPage";

export const metadata: Metadata = {
  title: "Live classes - CELPIP Decoded",
  description: "Eight live CELPIP classes over two weeks, $99 CAD.",
};

export default function LiveClassesPage() {
  return (
    <MarketingPage
      eyebrow="Prepare"
      title="Live classes"
      lede="A live batch is $99 for 8 classes over two weeks. Each class is one hour on Google Meet. Week 1 is Listening and Reading. Week 2 is Writing and Speaking."
    >
      <ul className="space-y-3 text-sm leading-6 text-ink/80">
        <li>Four classes a week, eight in the batch.</li>
        <li>Dates and times are shared when you book.</li>
        <li>A private hour with Amar is $49, or $129 for 3 sessions.</li>
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/book"
          className="inline-flex h-12 items-center rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Join the next batch
        </Link>
        <Link
          href="/ask"
          className="inline-flex h-12 items-center rounded-full px-6 text-sm font-semibold text-ink ring-1 ring-ink/15"
        >
          Ask about a free 15-min call
        </Link>
      </div>
    </MarketingPage>
  );
}
