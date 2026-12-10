import { ExamInstructionScreen } from "../ExamInstructionScreen";
import { ExamInstructionCountdown } from "../timer/ExamInstructionCountdown";
import { readingCopy } from "@/features/exam-engine/reading-copy";
import type { ExamSectionIntroDetail } from "@/features/exam-engine/instruction-screen-types";
import type { ReadingPartContent } from "@/features/exam-engine/reading-types";

// Part intro screen for a Reading part (EXAM-16).
//
// Screen type 1 from docs/product/exam-engine-screen-types.md, so it is
// the EXAM-02 ExamInstructionScreen with the part content filled in
// rather than a new layout, exactly as ListeningPartIntroScreen is. The
// part name, the bullets and the counts all come from the content object,
// so this component holds no Mock Test 1 text of its own.
//
// It is a separate component from the Listening one rather than a shared
// intro screen, because the two read different content types and the
// facts on the card differ: a Listening part states how it is delivered
// and, where it applies, how many conversation sections it has, and a
// Reading part states how long it runs. Merging them would mean a props
// object that is mostly optional and mostly unused by either caller.
//
// The time row is the one place the part allowance is shown to a learner,
// and it is shown as minutes rather than as a clock. It is a plan for the
// part, not a reading of anything.
//
// No timer. The part intro screen carries no countdown: the window starts
// when the passage does.

// EXAM-24 added noticeText, and nothing else. The four part routes pass
// none and are unchanged: it defaults to the part wording they already
// printed.
//
// The full Reading section passes its own, because the part wording is
// wrong inside a section run in two ways. It opens "Internal prototype.",
// which is a label the section's exam surface must not carry, and it
// promises "a practice score is shown at the end of the part", which is
// exactly what the section removes: a part there hands straight over to
// the next one and the only result is at the end of the section.
export type ReadingPartIntroScreenProps = {
  content: ReadingPartContent;
  questionCount: number;
  // What the learner will be given, for example "Message, response and
  // drop-down questions".
  formatLabel?: string;
  // Replaces the whole detail list, for a part whose facts are not the
  // usual three.
  details?: ExamSectionIntroDetail[];
  // Quiet note under the instruction list. Defaults to the part wording.
  noticeText?: string;
  metaText?: string;
  timerScreenKey?: string;
  onTimeExpire?: () => void;
  onNext?: () => void;
  onBack?: () => void;
  showBack?: boolean;
};

export function ReadingPartIntroScreen({
  content,
  noticeText = readingCopy.partIntroNotice,
  metaText,
  timerScreenKey,
  onTimeExpire,
  onNext,
  onBack,
  showBack = true,
}: ReadingPartIntroScreenProps) {
  return (
    <ExamInstructionScreen
      title={content.title}
      subtitle={content.subtitle ?? readingCopy.partIntroSubtitle}
      instructions={content.instructions}
      noticeText={noticeText}
      metaText={metaText}
      timerSlot={
        onTimeExpire ? (
          <ExamInstructionCountdown
            screenKey={timerScreenKey ?? `${content.title}-part-instructions`}
            onExpire={onTimeExpire}
          />
        ) : undefined
      }
      onNext={onNext}
      onBack={onBack}
      showBack={showBack}
    />
  );
}
