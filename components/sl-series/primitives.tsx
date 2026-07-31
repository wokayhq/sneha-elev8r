import type { ReactNode } from "react";
import {
  Ambulance,
  ArrowUpDown,
  Bell,
  DollarSign,
  DoorClosed,
  DoorOpen,
  LifeBuoy,
  Shield,
  ShieldAlert,
  TriangleAlert,
  Wrench,
} from "lucide-react";
import { TriangleGlyph } from "@/components/home/icons";
import { cn } from "@/lib/utils";

/* Shared building blocks for the SL Series page (Figma 267:11596, 1440 canvas,
   120px gutters, 1200px content). The frame has no mobile counterpart, so every
   value below is written mobile-first and the Figma desktop numbers are layered
   on at `lg`/`xl` — the small screen is designed rather than shrunk.

   The frame carries seven type families (Host Grotesk, Instrument Sans, Inter,
   DM Sans, Outfit, Manrope, Open Sans, SF Pro Display) because its sections were
   assembled from separate generated variants. Only Host Grotesk is distinctive
   enough to load; the rest collapse onto this site's existing roles — headings
   and UI on Instrument Sans, body copy on Inter. */

/** Content column: 1200px capped, matching the frame's 120px desktop gutters. */
export const WRAP = "mx-auto w-full max-w-[1440px] px-5 md:px-10 xl:px-[120px]";

/* ── eyebrows ─────────────────────────────────────────────────────────────── */

/* The white capsule with the 8px red triangle. Used by Key Highlights,
   Applications, Personalisation, Door Options, Designer Sheets, Smart Controls
   and Safety — 11px/2.2px tracking, 1px hairline, soft drop shadow. */
export function EyebrowPill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        // 29px tall in the frame — pinned, because the eyebrow opens every
        // section and a few px of line-box drift here compounds down the page
        "inline-flex h-[30px] shrink-0 items-center gap-2 rounded-[999px] border border-[rgba(23,24,26,0.06)] bg-white pl-[14px] pr-4 shadow-[0_10px_28px_0_rgba(23,24,26,0.09)] lg:h-[29px]",
        className,
      )}
    >
      <TriangleGlyph className="shrink-0" />
      <span className="whitespace-nowrap font-instrument text-[10px] font-semibold uppercase leading-normal tracking-[2px] text-[#d93a2b] lg:text-[11px] lg:tracking-[2.2px]">
        {children}
      </span>
    </div>
  );
}

/* The tighter capsule used by How It Works, We Work Fast and Technical
   Specifications: #ededec border, 12px/0.48px, and — as of the latest file
   revision — the same red triangle the pill carries. Figma draws that triangle at
   8×8 in the two process sections and 4.67×4 in the spec section; the 8×8 glyph is
   used throughout so the three chips read as one component. */
export function EyebrowChip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "inline-flex h-[30px] shrink-0 items-center gap-[6px] rounded-[100px] border border-[#ededec] bg-white px-[14px] lg:h-[29px]",
        className,
      )}
    >
      <TriangleGlyph className="shrink-0" />
      <span className="whitespace-nowrap font-instrument text-[11px] font-semibold uppercase leading-normal tracking-[0.44px] text-[#d93a2b] lg:text-[12px] lg:tracking-[0.48px]">
        {children}
      </span>
    </div>
  );
}

/* ── headings ─────────────────────────────────────────────────────────────── */

/* Every section title on the page. Figma runs two sizes — 44px (Key Highlights,
   Applications, Personalisation, Door Options, Smart Controls, Safety) and 40px
   (How It Works, Technical Specifications) — at ~1.06 leading. `accent` renders
   the trailing phrase in brand red; `tail` is the bit after it, which only the
   Smart Controls title ("Lop and Cop.") needs. */
export function SectionTitle({
  children,
  accent,
  tail,
  size = 44,
  id,
  className,
}: {
  children: ReactNode;
  accent?: string;
  tail?: string;
  size?: 40 | 44;
  /** target for the section's aria-labelledby */
  id?: string;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={cn(
        // Order matters here. tailwind-merge treats `text-[44px]` as Tailwind's
        // size-shorthand, which also carries a line-height — so any `leading-*`
        // sitting BEFORE the size classes in this list gets stripped and the
        // heading silently falls back to 1.5. Size first, leading after.
        //
        // No [text-wrap:balance] on purpose either: the frame sets an explicit
        // width on every title, so the line breaks are designed, and balancing
        // pushes them onto an extra line.
        "font-instrument font-bold text-[#17181a]",
        size === 44 ? "text-[28px] lg:text-[44px]" : "text-[26px] lg:text-[40px]",
        "leading-[1.1] lg:leading-[1.06]",
        className,
      )}
    >
      {children}
      {accent ? <span className="text-[#d93a2b]">{accent}</span> : null}
      {tail}
    </h2>
  );
}

/* ── icons ────────────────────────────────────────────────────────────────── */

/* The frame's icon layers are named for the Lucide glyphs they were drawn from
   (`arrow-up-down`, `wrench`, `dollar-sign`, `shield`, `door-open`, `life-buoy`,
   `bell`), and lucide-react is already a dependency — so the live glyph ships
   instead of a flattened PNG export. Stroke width matches the 1.5 in the file. */
const GLYPHS = {
  "arrow-up-down": ArrowUpDown,
  wrench: Wrench,
  "dollar-sign": DollarSign,
  shield: Shield,
  "door-open": DoorOpen,
  "life-buoy": LifeBuoy,
  bell: Bell,
  // the redesigned Safety section swapped all four of its glyphs
  "door-closed": DoorClosed,
  ambulance: Ambulance,
  "alert-triangle": TriangleAlert,
  "shield-alert": ShieldAlert,
} as const;

export type GlyphName = keyof typeof GLYPHS;

/* Red-tinted rounded tile behind a glyph. Key Highlights draws it at 40px with a
   20px icon, Safety at 44px with a 22px icon.

   NOTE: in Figma the Key Highlights tile is filled rgba(255,255,255,0.06) — a
   leftover from the section's dark-theme origin, which renders invisible on the
   white background it now sits on. Safety uses rgba(217,58,43,0.12) for the same
   component, so that is the fill used in both. */
export function IconChip({
  name,
  size = 44,
  /** `soft` is the redesigned Safety section's tile: #FDF0F0 fill, 20px radius */
  tone = "tint",
}: {
  name: GlyphName;
  size?: 40 | 44;
  tone?: "tint" | "soft";
}) {
  const Glyph = GLYPHS[name];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center text-[#d93a2b]",
        tone === "soft" ? "bg-[#fdf0f0]" : "bg-[rgba(217,58,43,0.12)]",
        size === 44
          ? "size-[44px] rounded-[12px] [&_svg]:size-[22px]"
          : "size-[40px] [&_svg]:size-[20px]",
        size === 40 && (tone === "soft" ? "rounded-[20px]" : "rounded-[10px]"),
      )}
    >
      <Glyph strokeWidth={1.5} />
    </span>
  );
}
