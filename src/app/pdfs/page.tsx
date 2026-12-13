import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/landing/MarketingPage";

export const metadata: Metadata = {
  title: "Free PDFs - CELPIP Decoded",
  description: "Templates and cheat sheets for every CELPIP module.",
};

const sheets = [
  "Listening: what each part is scoring",
  "Reading: how to spend the time",
  "Writing: email and survey templates",
  "Speaking: the eight task shapes",
];

export default function PdfsPage() {
  return (
    <MarketingPage
      eyebrow="Free tools"
      title="Free PDFs"
      lede="Templates and cheat sheets for every module. The files are shared with a free account. Ask Amar if you want one sent before the library is attached to your login."
    >
      <ul className="space-y-3 text-sm leading-6 text-ink/80">
        {sheets.map((sheet) => (
          <li key={sheet}>{sheet}</li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/signup"
          className="inline-flex h-12 items-center rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Start free
        </Link>
        <Link
          href="/ask"
          className="inline-flex h-12 items-center rounded-full px-6 text-sm font-semibold text-ink ring-1 ring-ink/15"
        >
          Ask Amar for a sheet
        </Link>
      </div>
    </MarketingPage>
  );
}
