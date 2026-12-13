import type { Metadata } from "next";
import { MarketingPage } from "@/components/landing/MarketingPage";
import { FAQ_ITEMS } from "@/features/marketing/faq";

export const metadata: Metadata = {
  title: "FAQ - CELPIP Decoded",
  description: "Answers to the first questions students ask about CELPIP Decoded.",
};

export default function FaqPage() {
  return (
    <MarketingPage
      eyebrow="Support"
      title="Questions students ask first"
      lede="Prices are in CAD. Scores on this site are practice estimates, not official CELPIP results."
    >
      <div className="divide-y divide-ink/10 rounded-2xl bg-white ring-1 ring-ink/10">
        {FAQ_ITEMS.map((item) => (
          <details key={item.question} className="px-5 py-4">
            <summary className="cursor-pointer font-semibold">{item.question}</summary>
            <p className="mt-3 text-sm leading-6 text-ink/70">{item.answer}</p>
          </details>
        ))}
      </div>
    </MarketingPage>
  );
}
