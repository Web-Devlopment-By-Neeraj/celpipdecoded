import { notFound, redirect } from "next/navigation";
import { MockTestComingSoon } from "@/components/mock-tests/MockTestComingSoon";
import { MockTestDetails } from "@/components/mock-tests/MockTestDetails";
import {
  PublishedExamSection,
  PublishedOverviewVideo,
} from "@/components/mock-tests/PublishedExamSection";
import { SECTION_TYPE_LABELS } from "@/features/admin/mock-test-types";
import { mockStartOptions } from "@/features/mock-tests/mock-test-section-buttons";
import {
  isSectionType,
  learnerMockPath,
  summarizeLearnerMockTest,
  type LearnerMockTest,
} from "@/features/mock-tests/published-mock-catalog";
import { getPublishedMockTestForLearner } from "@/features/mock-tests/published-mock-queries";
import { userHasPaidMockAccess } from "@/features/platform/fulfill-stripe-purchase";
import { parseFreshStart } from "@/features/mock-tests/mock-test-flow";
import { loadOpenMockDraft } from "@/features/mock-tests/mock-run-store";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// One student page for every builder test. Mock Test 1 keeps its own
// routes. A slug with no published row falls back to the coming-soon
// card when fallbackMockNumber is set, and 404s otherwise.
export async function LearnerMockTestPage({
  slug,
  fallbackMockNumber,
  section,
  flow,
  fresh,
}: {
  slug: string;
  fallbackMockNumber: number | null;
  section?: string;
  flow?: string;
  fresh?: string;
}) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const test = await getPublishedMockTestForLearner(slug);
  const unlocked = await userHasPaidMockAccess(user.id);

  if (!test) {
    if (fallbackMockNumber) {
      return (
        <MockTestComingSoon
          mockNumber={fallbackMockNumber}
          section={section}
          unlocked={unlocked}
        />
      );
    }

    notFound();
  }

  if (!unlocked) {
    return <PublishedMockLocked test={test} />;
  }

  const requested = section && isSectionType(section) ? section : null;
  const ordered = [...test.sections].sort((a, b) => a.order - b.order);

  if (flow === "full" && !requested && ordered[0]) {
    return (
      <PublishedOverviewVideo
        test={test}
        nextSection={ordered[0].sectionType}
      />
    );
  }

  if (!requested) {
    return (
      <PublishedMockOverview
        test={test}
        note={
          section
            ? "That section is not part of this practice test."
            : undefined
        }
      />
    );
  }

  const index = ordered.findIndex((item) => item.sectionType === requested);
  const current = index >= 0 ? ordered[index] : null;

  if (!current) {
    return (
      <PublishedMockOverview
        test={test}
        note={`${SECTION_TYPE_LABELS[requested]} is not part of this practice test yet.`}
      />
    );
  }

  const playable =
    current.sectionType === "writing" || current.sectionType === "speaking"
      ? current.parts.some((part) => (part.instructions ?? "").trim().length > 0)
      : current.parts.some((part) => part.questions.length > 0);

  if (!playable) {
    return (
      <PublishedMockOverview
        test={test}
        note={`${SECTION_TYPE_LABELS[requested]} has no content in this practice test yet.`}
      />
    );
  }

  const startFresh = parseFreshStart({ fresh });
  const savedDraft = startFresh
    ? null
    : await loadOpenMockDraft(
        user.id,
        test.slug,
        flow === "full" ? "full" : "section",
        current.sectionType,
      );

  return (
    <PublishedExamSection
      test={test}
      section={current.sectionType}
      mode={flow === "full" ? "full" : "section"}
      savedDraft={savedDraft}
      startFresh={startFresh}
    />
  );
}

function publishedStartOptions(test: LearnerMockTest) {
  const summary = summarizeLearnerMockTest(test);
  const available = new Set(summary.sectionTypes);
  return mockStartOptions(
    summary.sectionTypes.length > 0
      ? learnerMockPath(summary.slug, { flow: "full" })
      : null,
    (key) =>
      available.has(key) ? learnerMockPath(summary.slug, { section: key }) : null,
  );
}

function PublishedMockOverview({
  test,
  note,
}: {
  test: LearnerMockTest;
  note?: string;
}) {
  return (
    <MockTestDetails
      title={test.title}
      access="plan"
      note={note}
      options={publishedStartOptions(test)}
    />
  );
}

function PublishedMockLocked({ test }: { test: LearnerMockTest }) {
  return (
    <MockTestDetails
      title={test.title}
      access="locked"
      options={publishedStartOptions(test)}
    />
  );
}
