export type SavedResultState = "ready" | "marking";

export function savedResultState(
  label: string,
  detail?: string | null,
): SavedResultState {
  const skill = label.toLowerCase();
  if (skill.includes("listening") || skill.includes("reading")) return "ready";
  if (detail && /CLB|Level|Insufficient|No recording/i.test(detail)) {
    return "ready";
  }
  return "marking";
}

export function resultSectionSlug(label: string): string {
  const skill = label.toLowerCase();
  if (skill.includes("listening")) return "listening";
  if (skill.includes("reading")) return "reading";
  if (skill.includes("writing")) return "writing";
  if (skill.includes("speaking")) return "speaking";
  return skill.replace(/\s+/g, "-");
}
