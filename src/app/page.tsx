import { LandingHeader } from "@/components/landing/LandingHeader";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ProgramHeroSection } from "@/components/landing/ProgramHeroSection";
import { ResultsSection } from "@/components/landing/ResultsSection";
import { LiveClassesSection } from "@/components/landing/LiveClassesSection";
import { ProgramOptionsSection } from "@/components/landing/ProgramOptionsSection";
import { EarlyAccessForm } from "@/components/landing/EarlyAccessForm";
import { Footer } from "@/components/landing/Footer";
import { LeaveOfferDialog } from "@/components/landing/LeaveOfferDialog";
import {
  CourseBand,
  FaqSection,
  FinalCta,
  FreeToolsBand,
  MeetBand,
  MethodSection,
  PlanQuizSection,
  ScoreGoalSection,
  WhatYouGetSection,
} from "@/components/landing/HomeStorySections";

export default async function Home() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const signedIn = Boolean(user);

  return (
    <div className="flex flex-1 flex-col">
      <LandingHeader signedIn={signedIn} />
      <main className="flex-1">
        <ProgramHeroSection signedIn={signedIn} />
        <ScoreGoalSection />
        <MethodSection />
        <WhatYouGetSection />
        <CourseBand />
        <FreeToolsBand />
        <MeetBand />
        <PlanQuizSection />
        <ProgramOptionsSection />
        <LiveClassesSection />
        <ResultsSection />
        <FaqSection />
        <EarlyAccessForm />
        <FinalCta />
      </main>
      <Footer />
      <LeaveOfferDialog />
    </div>
  );
}
