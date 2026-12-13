import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/landing/MarketingPage";
import { brandCopy } from "@/features/brand/brand-copy";

export const metadata: Metadata = {
  title: "Meet Amar - CELPIP Decoded",
  description: "Amar teaches the CELPIP method he used for his own PR score.",
};

export default function MeetPage() {
  return (
    <MarketingPage
      eyebrow="Support"
      title="Meet Amar"
      lede="I maxed CELPIP for my PR - now I help you do the same."
    >
      <p className="text-sm leading-6 text-ink/80">{brandCopy.instructorLine}</p>
      <p className="mt-4 text-sm leading-6 text-ink/80">
        The course, the live batch, and the private hour use one method:
        decode the task, practice in the real format, then keep the attempts
        that show a gain. Scores on this site are practice estimates.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/courses"
          className="inline-flex h-12 items-center rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          See the course
        </Link>
        <Link
          href="/ask"
          className="inline-flex h-12 items-center rounded-full px-6 text-sm font-semibold text-ink ring-1 ring-ink/15"
        >
          Ask Amar
        </Link>
      </div>
    </MarketingPage>
  );
}
