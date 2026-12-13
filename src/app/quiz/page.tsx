import type { Metadata } from "next";
import { MarketingPage } from "@/components/landing/MarketingPage";
import { PlanQuiz } from "@/components/landing/PlanQuiz";

export const metadata: Metadata = {
  title: "Which plan fits me - CELPIP Decoded",
  description: "Three questions that point to a CELPIP Decoded plan.",
};

export default function QuizPage() {
  return (
    <MarketingPage
      eyebrow="Support"
      title="Which plan fits me?"
      lede="Answer three questions. The result is a starting point: Free, Test Sprint, the Decoded Course, a live batch, or private time."
    >
      <PlanQuiz />
    </MarketingPage>
  );
}
