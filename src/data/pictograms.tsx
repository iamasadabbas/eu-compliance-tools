import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Authentic EU CE Marking conforming to Regulation (EC) No 765/2008 Annex II.
 * Constructed from two circular arcs without an enclosing box.
 */
export function CeMarkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 50" fill="currentColor" aria-label="CE Mark" {...props}>
      {/* Letter C */}
      <path d="M 27.5,0 A 25 25 0 0 0 27.5,50 L 27.5,41.2 A 16.2 16.2 0 0 1 27.5,8.8 Z" />
      {/* Letter E outer arc & arms */}
      <path d="M 72.5,0 A 25 25 0 0 0 48.5,21.5 L 68.5,21.5 L 68.5,28.5 L 48.5,28.5 A 25 25 0 0 0 72.5,50 L 72.5,41.2 A 16.2 16.2 0 0 1 54.8,29 L 72.5,29 L 72.5,21 L 54.8,21 A 16.2 16.2 0 0 1 72.5,8.8 Z" />
    </svg>
  );
}

/**
 * Official WEEE Crossed-Out Wheeled Bin conforming to Directive 2012/19/EU Annex IX & EN 50419.
 * Includes crossed-out "X" and mandatory post-2005 solid underline bar.
 */
export function WeeeBinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-label="WEEE Crossed Bin" {...props}>
      {/* Bin lid & handle */}
      <path d="M 22 12 h 20 v 3 H 22 Z" fill="currentColor" />
      <path d="M 16 15 h 32 v 4 H 16 Z" fill="currentColor" />
      {/* Bin tapered body */}
      <path
        d="M 19 21 L 23 48 H 41 L 45 21 Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Bin vertical body ribs */}
      <path d="M 27 24 v 20 M 32 24 v 20 M 37 24 v 20" stroke="currentColor" strokeWidth="1.5" />
      {/* Wheels */}
      <circle cx="23" cy="51" r="2.5" fill="currentColor" />
      <circle cx="41" cy="51" r="2.5" fill="currentColor" />
      {/* Mandatory EN 50419 thick identification bar (post August 2005) */}
      <rect x="17" y="56" width="30" height="4.5" rx="1" fill="currentColor" />
      {/* Crossed-out "X" bars */}
      <path d="M 13 14 L 51 52 M 51 14 L 13 52" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Standard Warning Triangle (ISO 7010-W001)
 */
export function WarningTriangleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-label="Warning Triangle" {...props}>
      <path
        d="M 32 6 L 60 54 H 4 Z"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M 32 22 v 16" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="32" cy="46" r="2.75" fill="currentColor" />
    </svg>
  );
}

/**
 * Official Toy Safety Warning Pictogram (EN 71-1): 0-3 Age Warning with Child Profile Face.
 */
export function NoUnder3Icon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-label="Not suitable for children under 3 years" {...props}>
      {/* Outer Warning Circle */}
      <circle cx="32" cy="32" r="27" stroke="currentColor" strokeWidth="4" />
      {/* Diagonal Slash */}
      <path d="M 13 13 L 51 51" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      {/* Child face profile (left side) */}
      <circle cx="23" cy="28" r="9" stroke="currentColor" strokeWidth="1.8" />
      {/* Sad/neutral drooping mouth & eye */}
      <circle cx="21" cy="26" r="1.2" fill="currentColor" />
      <path d="M 19 33 C 21 31, 25 31, 27 33" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {/* '0-3' Text/Glyphs (right side) */}
      <text
        x="41"
        y="35"
        fill="currentColor"
        fontSize="13"
        fontWeight="bold"
        fontFamily="sans-serif"
        textAnchor="middle"
      >
        0-3
      </text>
    </svg>
  );
}

/**
 * Keep away from fire pictogram
 */
export function KeepAwayFromFireIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-label="Keep away from fire" {...props}>
      <circle cx="32" cy="32" r="27" stroke="currentColor" strokeWidth="3" />
      <path
        d="M 32 14 C 34 22 26 24 28 32 C 30 36 34 37 34 41 C 34 46 29 49 25 46 C 22 43 23 38 25 34 C 27 30 30 27 30 22 C 30 18 28 16 32 14 Z"
        fill="currentColor"
      />
      <path d="M 14 14 L 50 50" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Handle with care / Fragile pictogram (ISO 7000 / broken glass symbol)
 */
export function FragileIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-label="Fragile" {...props}>
      {/* Wine glass / stem symbol */}
      <path
        d="M 21 12 h 22 v 14 c 0 7 -5 13 -11 13 s -11 -6 -11 -13 Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Crack zig-zag in the glass */}
      <path d="M 32 12 l -4 8 l 6 4 l -4 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      {/* Stem and base */}
      <path d="M 32 39 v 13 M 23 52 h 18" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Mobius loop Recyclable symbol (ISO 7000-1135)
 */
export function RecyclableIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-label="Recyclable Mobius Loop" {...props}>
      {/* Top arrow */}
      <path d="M 28 8 L 36 8 L 33 2 L 43 10 L 33 18 L 36 12 L 28 12 C 22 12 18 16 16 21 L 19 23 C 21 19 24 16 28 16 Z" />
      {/* Bottom right arrow */}
      <path d="M 44 26 L 48 33 L 53 30 L 49 42 L 38 39 L 43 36 L 39 29 C 36 24 31 22 25 22 L 25 18 C 32 18 39 21 44 26 Z" />
      {/* Bottom left arrow */}
      <path d="M 25 44 L 21 37 L 16 40 L 20 28 L 31 31 L 26 34 L 30 41 C 33 46 38 48 44 48 L 44 52 C 37 52 30 49 25 44 Z" />
    </svg>
  );
}
