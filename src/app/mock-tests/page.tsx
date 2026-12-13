import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/landing/MarketingPage";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Mock tests - CELPIP Decoded",
  description:
    "Mock Test 1 is free. Test Sprint opens the rest of the mock tests.",
};

export default async function MockTestsPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const href = user ? "/dashboard/mock-tests" : "/signup";

  return (
    <MarketingPage
      eyebrow="Prepare"
      title="Mock tests"
      lede="Mock Test 1 is free, as a full mock or one section. Test Sprint opens the rest of the 20+ mocks. Listening and Reading show a result at once. Writing and Speaking can stay on Marking until the evaluation finishes."
    >
      <ul className="space-y-3 text-sm leading-6 text-ink/80">
        <li>Listening, Reading, Writing, and Speaking in one run.</li>
        <li>Or one section, when you only need that skill.</li>
        <li>Each finished attempt keeps its own results page.</li>
      </ul>
      <Link
        href={href}
        className="mt-8 inline-flex h-12 items-center rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-dark"
      >
        {user ? "Open mock tests" : "Start free"}
      </Link>
    </MarketingPage>
  );
}
