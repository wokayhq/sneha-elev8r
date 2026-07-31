"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* Mobile carousel for the image-card rows (Applications, Door Options). The
   Figma frame is desktop-only, so this is a derived layout: below `lg` the cards
   become a scroll-snap track, and from `lg` up the wrapper dissolves via
   `lg:contents` so the children lay themselves out exactly as the frame draws
   them — no duplicated markup, no second copy of the cards in the DOM.

   Swipe alone is not an accessible control, so the track keeps real prev/next
   buttons, is focusable and arrow-key navigable, and reports position through an
   aria-live status. */

export function SnapCarousel({
  label,
  count,
  children,
  className,
  desktopClassName,
}: {
  /** names the group for screen readers, e.g. "SL Series applications" */
  label: string;
  count: number;
  children: ReactNode;
  /** classes for the mobile scroll track */
  className?: string;
  /** classes applied to the same element from `lg` up, once it is the real row */
  desktopClassName?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  // derive the active card from scroll position rather than tracking taps, so
  // swiping, arrow keys and the buttons all report the same thing
  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const slide = el.scrollWidth / count;
    setIndex(Math.min(count - 1, Math.max(0, Math.round(el.scrollLeft / slide))));
  }, [count]);

  const goTo = useCallback(
    (next: number) => {
      const el = trackRef.current;
      if (!el) return;
      const clamped = Math.min(count - 1, Math.max(0, next));
      el.scrollTo({
        left: (el.scrollWidth / count) * clamped,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    },
    [count],
  );

  // keep the reported index honest if the viewport crosses into the desktop grid
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const reset = () => mq.matches && setIndex(0);
    mq.addEventListener("change", reset);
    return () => mq.removeEventListener("change", reset);
  }, []);

  return (
    <div className="lg:contents">
      <div
        ref={trackRef}
        onScroll={onScroll}
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goTo(index + 1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            goTo(index - 1);
          }
        }}
        className={cn(
          "flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:w-full [&>*]:shrink-0 [&>*]:snap-start",
          "lg:overflow-visible lg:pb-0 lg:[&>*]:w-auto lg:[&>*]:shrink lg:[&>*]:snap-align-none",
          className,
          desktopClassName,
        )}
      >
        {children}
      </div>

      {/* controls + live region: mobile only, and never rendered at lg */}
      <div className="mt-4 flex items-center gap-3 lg:hidden">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label="Previous card"
          className="flex size-10 items-center justify-center rounded-full border border-[rgba(23,24,26,0.1)] bg-white text-[#17181a] transition-[border-color,opacity] duration-200 hover:border-[rgba(23,24,26,0.28)] disabled:opacity-35 [&_svg]:size-[18px]"
        >
          <ChevronLeft strokeWidth={1.75} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={index === count - 1}
          aria-label="Next card"
          className="flex size-10 items-center justify-center rounded-full border border-[rgba(23,24,26,0.1)] bg-white text-[#17181a] transition-[border-color,opacity] duration-200 hover:border-[rgba(23,24,26,0.28)] disabled:opacity-35 [&_svg]:size-[18px]"
        >
          <ChevronRight strokeWidth={1.75} aria-hidden="true" />
        </button>
        <p aria-live="polite" className="font-sans text-[13px] text-[#5a5c60]">
          {index + 1} of {count}
        </p>
      </div>
    </div>
  );
}
