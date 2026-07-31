import { howItWorks } from "@/lib/sl-series-content";
import { cn } from "@/lib/utils";
import { EyebrowChip, SectionTitle, WRAP } from "./primitives";

/* [6] HOW IT WORKS — Figma 267:11670 (1440×614, bg #FAFAFA), the vertical
   timeline. The frame contains this section TWICE: 267:11670 (timeline) and
   267:11699 (four 272px cards). The timeline is the one that ships.

   Desktop: a 40px rail of red numbered circles at x=123 with a 2px 25%-opacity
   connector down the middle, then 1122px white pill-cards at x=195 — 93px tall,
   28px padding, 15px apart. The connector is drawn as two half-height segments
   per row rather than one absolute bar, so it stays correct when rows grow taller
   at narrow widths. */

export function HowItWorks() {
  const last = howItWorks.steps.length - 1;

  return (
    <section
      aria-labelledby="sl-process-title"
      className={`${WRAP} bg-[#fafafa] pb-12 pt-10 lg:pb-[40px] lg:pt-[40px]`}
    >
      <div className="flex flex-col items-start gap-8 lg:gap-[37px]">
        <div className="flex flex-col items-start gap-2 lg:gap-[2px]">
          <EyebrowChip>{howItWorks.eyebrow}</EyebrowChip>
          <SectionTitle
            id="sl-process-title"
            size={40}
            accent={howItWorks.titleAccent}
            // the frame's "normal" leading on Instrument Sans lands at ~1.22, not
            // the 1.5 Tailwind's `leading-normal` resolves to
            className="lg:leading-[1.22]"
          >
            {howItWorks.title}
          </SectionTitle>
        </div>

        <ol className="flex w-full flex-col gap-3 lg:gap-[15px]">
          {howItWorks.steps.map((step, i) => (
            <li key={step.n} className="flex items-stretch gap-4 lg:gap-[32px]">
              {/* rail — connector segments sit behind the centred circle */}
              <span className="relative w-[28px] shrink-0 lg:w-[40px]" aria-hidden="true">
                {i > 0 && (
                  <span className="absolute bottom-1/2 left-1/2 top-0 w-[2px] -translate-x-1/2 bg-[#d93a2b] opacity-25" />
                )}
                {i < last && (
                  <span className="absolute -bottom-3 left-1/2 top-1/2 w-[2px] -translate-x-1/2 bg-[#d93a2b] opacity-25 lg:-bottom-[15px]" />
                )}
                <span className="absolute left-1/2 top-1/2 z-10 flex size-[28px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#d93a2b] font-instrument text-[11px] font-bold leading-normal tracking-[0.28px] text-white lg:size-[40px] lg:text-[14px]">
                  {step.n}
                </span>
              </span>

              <div
                className={cn(
                  "flex flex-1 flex-col justify-center gap-[2px] rounded-[19px] border border-[rgba(0,0,0,0.1)] bg-white p-5 transition-[transform,box-shadow,border-color] duration-300 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] hover:border-[rgba(0,0,0,0.18)] hover:shadow-[0_12px_40px_rgba(23,24,26,0.08)]",
                  "lg:h-[93px] lg:p-[28px]",
                )}
              >
                <h3 className="font-instrument text-[17px] font-semibold leading-normal text-[#17181a] lg:text-[20px]">
                  {step.title}
                </h3>
                <p className="font-instrument text-[14px] font-normal leading-[1.5] text-[#5a5c60] lg:text-[15px]">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
