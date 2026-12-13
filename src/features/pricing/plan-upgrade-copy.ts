import { formatCad } from "@/features/platform/pack-surface";

function cardPrice(cents: number): string {
  const dollars = cents / 100;
  return Number.isInteger(dollars) ? `$${dollars}` : formatCad(cents);
}
import { DEFAULT_PRODUCTS } from "@/features/platform/payments";

export type PlanUpgradeContent = {
  productCode: string;
  name: string;
  priceLabel: string;
  billingNote: string;
  headline: string;
  intro: string;
  benefits: string[];
};

const BILLING_NOTES: Record<string, string> = {
  sprint: "Billed monthly in CAD. Cancel anytime in your account.",
  course: "One-time payment in CAD. Course access does not expire.",
  batch: "$99 CAD for a 2-week batch. Dates and times are shared when you book.",
  private_1to1:
    "$49 CAD for one hour. Three sessions are $129 CAD. Ask Amar to book the pack.",
};

const BENEFITS: Record<string, string[]> = {
  sprint: [
    "All 20+ mock tests",
    "AI feedback on Writing and Speaking",
    "Results saved on your account",
    "Cancel any time",
  ],
  course: [
    "Four modules in English and Hindi",
    "3 months of Test Sprint included",
    "Task templates",
    "The Decoders community",
  ],
  batch: [
    "8 live classes, four each week, on Google Meet",
    "Week 1 is Listening and Reading",
    "Week 2 is Writing and Speaking",
    "One hour each",
  ],
  private_1to1: [
    "$49 for one hour with Amar on Google Meet",
    "$129 for 3 sessions",
    "Choose an open time, then pay for a single hour",
    "If that time is taken, you pick another one. No second charge",
  ],
};

const INTROS: Record<string, string> = {
  sprint: "Every mock test, with AI feedback on Writing and Speaking.",
  course:
    "The full method in English and Hindi, with 3 months of Test Sprint included.",
  batch: "Eight live classes over two weeks.",
  private_1to1: "One hour with Amar, or a pack of three sessions.",
};

const HEADLINES: Record<string, string> = {
  private_1to1: "Do 1:1 with Amar",
};

export const PRICING_PLAN_ORDER = [
  "sprint",
  "course",
  "batch",
  "private_1to1",
] as const;

const PRICE_PERIODS: Record<string, string> = {
  sprint: "per month",
  course: "one-time",
  batch: "per 2 weeks",
  private_1to1: "per hour",
};

const PLAN_BADGES: Partial<Record<string, string>> = {
  course: "Best value",
};

export type PlanPricingCardMeta = {
  pricePeriod: string;
  badge?: string;
  featured: boolean;
};

export function getPlanPricingCardMeta(productCode: string): PlanPricingCardMeta {
  return {
    pricePeriod: PRICE_PERIODS[productCode] ?? "CAD",
    badge: PLAN_BADGES[productCode],
    featured: productCode === "sprint",
  };
}

export function getPlanUpgradeContent(productCode: string): PlanUpgradeContent | null {
  const product = DEFAULT_PRODUCTS.find(
    (item) => item.code === productCode && item.active,
  );
  if (!product) return null;

  const benefits = BENEFITS[product.code] ?? [
    "Access tied to this plan after payment confirms",
  ];

  return {
    productCode: product.code,
    name: product.name,
    priceLabel: cardPrice(product.priceCents),
    billingNote: BILLING_NOTES[product.code] ?? "Price in CAD.",
    headline: HEADLINES[product.code] ?? `Unlock ${product.name}`,
    intro: INTROS[product.code] ?? "This plan unlocks the features listed below.",
    benefits,
  };
}

export const FREE_PLAN_BENEFITS = [
  "Mock Test 1, full or one section",
  "2 AI evaluations",
  "A free preview of every module",
  "CRS calculator and the module tool",
  "Free PDFs",
] as const;

export type MarketingPlanCard = {
  key: string;
  name: string;
  priceLabel: string;
  pricePeriod: string;
  intro: string;
  benefits: readonly string[];
  href: string;
  cta: string;
  featured: boolean;
  badge?: string;
};

export function marketingPlanCards(): MarketingPlanCard[] {
  const free: MarketingPlanCard = {
    key: "free",
    name: "Free",
    priceLabel: "$0",
    pricePeriod: "forever",
    intro: "Mock Test 1 stays free. No card is needed.",
    benefits: FREE_PLAN_BENEFITS,
    href: "/signup",
    cta: "Start free",
    featured: false,
  };

  const paid: MarketingPlanCard[] = [];
  for (const code of PRICING_PLAN_ORDER) {
    const content = getPlanUpgradeContent(code);
    if (!content) continue;
    const meta = getPlanPricingCardMeta(code);
    paid.push({
      key: code,
      name: content.name,
      priceLabel: content.priceLabel,
      pricePeriod: meta.pricePeriod,
      intro: content.intro,
      benefits: content.benefits,
      href:
        code === "private_1to1"
          ? "/book"
          : code === "batch"
            ? "/live-classes"
            : "/pricing",
      cta: code === "private_1to1" ? "Choose a time" : "See this plan",
      featured: meta.featured,
      badge: meta.badge,
    });
  }

  return [free, ...paid];
}
