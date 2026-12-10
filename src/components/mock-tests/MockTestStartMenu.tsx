"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { PlanUpgradeDialog } from "@/components/pricing/PlanUpgradeDialog";
import {
  buttonBase,
  buttonSizes,
  buttonVariants,
  cx,
  focus,
  text,
} from "@/features/design/design-tokens";
import type { MockStartOption } from "@/features/mock-tests/mock-test-section-buttons";

export function MockPacePill({ pace }: { pace: MockStartOption["pace"] }) {
  return (
    <span
      className={cx(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em]",
        pace === "real"
          ? "bg-academy-navy text-white"
          : "bg-academy-blue-soft text-academy-blue",
      )}
    >
      {pace === "real" ? "Real exam" : "Own pace"}
    </span>
  );
}

// Start button that opens the list of ways to take the test. When the test
// is locked every option opens the plan dialog instead of the test.
export function MockTestStartMenu({
  options,
  locked = false,
}: {
  options: MockStartOption[];
  locked?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [dialogKey, setDialogKey] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function openUpgrade() {
    setDialogKey((value) => value + 1);
    setUpgradeOpen(true);
  }

  const rowClass = cx(
    "flex w-full items-center gap-3 border-b border-academy-line px-5 py-3.5 text-left last:border-b-0",
    focus.ring,
    "focus-visible:ring-inset focus-visible:ring-offset-0",
  );

  return (
    <div ref={rootRef} className="flex flex-col items-center">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className={cx(buttonBase, buttonVariants.primary, buttonSizes.lg, "min-w-44 px-10")}
      >
        Start
        <svg
          viewBox="0 0 20 20"
          aria-hidden
          className={cx("h-4 w-4 transition-transform", open ? "rotate-180" : "")}
        >
          <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open ? (
        <ul
          id={menuId}
          aria-label="Choose how to take this mock test"
          className="mt-3 w-full max-w-md overflow-hidden rounded-2xl bg-academy-paper text-left shadow-lg shadow-black/10 ring-1 ring-academy-line"
        >
          {options.map((option) => {
            const body = (
              <>
                <span className="min-w-0 flex-1">
                  <span className={cx("block text-[15px] font-bold", text.primary)}>
                    {option.label}
                  </span>
                  <span className={cx("block text-[13px]", text.muted)}>
                    {option.href || locked ? option.detail : "Not in this test yet"}
                  </span>
                </span>
                <MockPacePill pace={option.pace} />
              </>
            );
            const tint = option.key === "full" ? "bg-academy-blue-soft/40" : "";

            return (
              <li key={option.key}>
                {locked ? (
                  <button
                    type="button"
                    onClick={openUpgrade}
                    aria-label={`${option.label}. Unlock with Test Sprint`}
                    className={cx(rowClass, tint, "hover:bg-academy-blue-soft/60")}
                  >
                    {body}
                  </button>
                ) : option.href ? (
                  <Link
                    href={option.href}
                    className={cx(rowClass, tint, "hover:bg-academy-blue-soft/60")}
                  >
                    {body}
                  </Link>
                ) : (
                  <span aria-disabled="true" className={cx(rowClass, "cursor-not-allowed opacity-50")}>
                    {body}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      ) : null}

      {locked ? (
        <PlanUpgradeDialog
          key={dialogKey}
          open={upgradeOpen}
          productCode="sprint"
          onClose={() => setUpgradeOpen(false)}
        />
      ) : null}
    </div>
  );
}
