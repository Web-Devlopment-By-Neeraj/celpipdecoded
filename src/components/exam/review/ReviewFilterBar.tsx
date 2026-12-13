"use client";

export type ReviewAnswerFilter = "all" | "incorrect" | "unanswered";

const OPTIONS: { id: ReviewAnswerFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "incorrect", label: "Incorrect" },
  { id: "unanswered", label: "Unanswered" },
];

export function ReviewFilterBar({
  value,
  onChange,
}: {
  value: ReviewAnswerFilter;
  onChange: (value: ReviewAnswerFilter) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter answers">
      {OPTIONS.map((option) => {
        const selected = value === option.id;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.id)}
            className={
              selected
                ? "inline-flex h-9 items-center rounded-full bg-ink px-4 text-sm font-semibold text-white"
                : "inline-flex h-9 items-center rounded-full bg-white px-4 text-sm font-semibold text-ink ring-1 ring-ink/15"
            }
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
