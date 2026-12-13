import {
  BrandPromiseTagline,
  type BrandPromiseTaglineTone,
} from "@/components/brand/BrandPromiseTagline";
import { cx } from "@/features/design/design-tokens";
import { BRAND_NAME } from "@/features/brand/brand-copy";

// CELPIP Decoded logo (BRAND-01).
//
// The mark from the client lockup: straight brackets inside a rounded
// navy square, with a mint centre dot. The brackets carry the "decoded"
// idea, the dot is the answer that falls into place.
//
// Drawn as inline SVG and text, so there is no image request, no raster
// asset to keep in sync, and nothing that can 404 on a demo machine. It
// scales with its size prop rather than with a fixed pixel width.
//
// No official CELPIP logo, no Paragon or Prometric mark, and no other
// brand's artwork appears here or anywhere near it.
//
// Two tones:
//
//   light     ink navy brackets and wordmark, for a light surface
//   reversed  off-white brackets and wordmark, for the navy surfaces
//
// The centre dot is teal in both, a lighter teal on navy so it keeps its
// contrast against the dark ground.

export type CelpipDecodedLogoTone = "light" | "reversed";
export type CelpipDecodedLogoSize = "sm" | "md" | "lg";

export type CelpipDecodedLogoProps = {
  tone?: CelpipDecodedLogoTone;
  size?: CelpipDecodedLogoSize;
  // Set false for a mark on its own, for example a compact mobile bar.
  showWordmark?: boolean;
  // Small Decode · Practice · Succeed line under the wordmark only (hero, footer).
  showPromiseBelow?: boolean;
  // Colour of that line. Defaults to the muted tone that matches the logo.
  promiseTone?: BrandPromiseTaglineTone;
  className?: string;
};

const markSizes: Record<CelpipDecodedLogoSize, string> = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-11 w-11",
};

const wordSizes: Record<CelpipDecodedLogoSize, string> = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

const gapSizes: Record<CelpipDecodedLogoSize, string> = {
  sm: "gap-2",
  md: "gap-2.5",
  lg: "gap-3",
};

const toneStyles: Record<
  CelpipDecodedLogoTone,
  { word: string; accent: string }
> = {
  light: {
    word: "text-brand-ink",
    accent: "text-brand-teal-deep",
  },
  reversed: {
    word: "text-brand-offwhite",
    accent: "text-brand-teal",
  },
};

function LogoMark({
  size,
  ariaHidden,
}: {
  size: CelpipDecodedLogoSize;
  ariaHidden?: boolean;
}) {
  return (
    <span
      aria-hidden={ariaHidden ? true : undefined}
      className={cx("inline-flex shrink-0", markSizes[size])}
    >
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="10"
          fill="#0E2740"
          stroke="#3D5A80"
          strokeWidth="1.5"
        />
        <path
          d="M15 12h-4v16h4M25 12h4v16h-4"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="20" r="3.4" fill="#2FCB8E" />
      </svg>
    </span>
  );
}

function LogoWordmark({
  size,
  styles,
}: {
  size: CelpipDecodedLogoSize;
  styles: (typeof toneStyles)[CelpipDecodedLogoTone];
}) {
  return (
    <span
      className={cx(
        "min-w-0 truncate font-semibold leading-tight tracking-tight",
        wordSizes[size],
        styles.word,
      )}
    >
      CELPIP <span className={styles.accent}>Decoded</span>
    </span>
  );
}

export function CelpipDecodedLogo({
  tone = "light",
  size = "md",
  showWordmark = true,
  showPromiseBelow = false,
  promiseTone,
  className,
}: CelpipDecodedLogoProps) {
  const styles = toneStyles[tone];
  const taglineTone = promiseTone ?? (tone === "reversed" ? "onDark" : "onLight");
  const lockupWithPromise = showWordmark && showPromiseBelow;

  if (lockupWithPromise) {
    return (
      <span
        className={cx(
          "inline-grid grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_auto] gap-x-2.5 gap-y-0.5 sm:gap-x-3",
          className,
        )}
      >
        <span className="row-span-2 self-center">
          <LogoMark size={size} ariaHidden />
        </span>
        <span className="col-start-2 row-start-1 self-end">
          <LogoWordmark size={size} styles={styles} />
        </span>
        <BrandPromiseTagline
          tone={taglineTone}
          compact
          className="col-start-2 row-start-2 self-start"
        />
      </span>
    );
  }

  return (
    <span
      className={cx("inline-flex items-center", gapSizes[size], className)}
      aria-label={showWordmark ? undefined : BRAND_NAME}
      role={showWordmark ? undefined : "img"}
    >
      <LogoMark size={size} ariaHidden={showWordmark} />
      {showWordmark ? <LogoWordmark size={size} styles={styles} /> : null}
    </span>
  );
}
