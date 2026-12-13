import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/landing/MarketingPage";

export const metadata: Metadata = {
  title: "WhatsApp - CELPIP Decoded",
  description: "How to reach Amar when a WhatsApp number is not published.",
};

export default function WhatsAppPage() {
  return (
    <MarketingPage
      eyebrow="Support"
      title="WhatsApp"
      lede="A public WhatsApp number is not set on this site, so this page does not open a chat with a made-up number. Ask Amar here, or book a free 15-minute call."
    >
      <div className="flex flex-wrap gap-3">
        <Link
          href="/ask"
          className="inline-flex h-12 items-center rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Ask Amar
        </Link>
        <Link
          href="/book"
          className="inline-flex h-12 items-center rounded-full px-6 text-sm font-semibold text-ink ring-1 ring-ink/15"
        >
          Book a 15-min call
        </Link>
      </div>
    </MarketingPage>
  );
}
