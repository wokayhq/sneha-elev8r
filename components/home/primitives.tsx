import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TriangleGlyph } from "./icons";

/* Shared building blocks for the Figma landing page.
   Desktop is node 193:9 (1440 canvas, 120px gutters, 1200px content); mobile is
   node 220:4 (390 canvas, 20px gutters, 350px content). Mobile values are the
   base and desktop is layered on at `lg`/`xl`, so the small screen is what
   renders first rather than what falls out of a shrunken desktop layout. */

export const WRAP = "mx-auto w-full max-w-[1440px] px-5 md:px-10 xl:px-[120px]";

/* The floor-tag chip above every section heading. `FLOOR n` is brand red, the
   ` · LABEL` tail is muted; the CTA band uses its own (borderless, navy) skin.
   Mobile drops to 10px/2px tracking. */
export function Eyebrow({
  floor,
  label,
  variant = "default",
  tight = false,
  className,
}: {
  floor: string;
  label: string;
  variant?: "default" | "cta";
  /** sections 5–7 set 1.98px rather than 2.2px tracking on desktop */
  tight?: boolean;
  className?: string;
}) {
  const cta = variant === "cta";
  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center gap-2 rounded-[999px] bg-white py-2 pl-[14px] pr-4",
        !cta && "border border-[rgba(23,24,26,0.06)] shadow-[0_10px_28px_0_rgba(23,24,26,0.09)]",
        className,
      )}
    >
      <TriangleGlyph className="shrink-0" />
      <p
        className={cn(
          "whitespace-nowrap font-instrument text-[10px] font-semibold leading-normal tracking-[2px] lg:text-[11px]",
          tight ? "lg:tracking-[1.98px]" : "lg:tracking-[2.2px]",
          cta ? "text-[#1c2740]" : "text-[#6a6c70]",
        )}
      >
        <span className={cta ? "text-[#ff5156]" : "text-[#ee3035]"}>{floor}</span>
        {` · ${label}`}
      </p>
    </div>
  );
}

/* Every section title on the page: 30/110% on mobile, 44/103% from lg up. The
   caller supplies the max-width so desktop line breaks land where Figma puts them. */
export function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "font-instrument text-[30px] font-bold leading-[1.1] text-[#17181a] lg:text-[44px] lg:leading-[1.03]",
        className,
      )}
    >
      {children}
    </h2>
  );
}
