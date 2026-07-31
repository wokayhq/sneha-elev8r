import { howItWorks, weWorkFast } from "@/lib/sl-series-content";
import { EyebrowChip, SectionTitle, WRAP } from "./primitives";

/* WE WORK FAST — Figma 267:11699 (1440×414, bg #FFFFFF).

   This is the section that used to be a straight duplicate of the HOW IT WORKS
   timeline. The latest revision gave it its own eyebrow, so it is now a distinct
   section and both ship: the timeline states the process, this restates it as four
   scannable cards.

   1160px inner column (140px gutters), head at y=40 with a 2px gap, cards at
   y=155 — four 272px cards 24px apart, 217px tall, 28px padding, 14px rhythm. */

export function WeWorkFast() {
  return (
    <section
      aria-labelledby="sl-wework-title"
      className={`${WRAP} bg-white pb-12 pt-10 lg:pb-[42px] lg:pt-[40px]`}
    >
      <div className="mx-auto flex max-w-[1160px] flex-col gap-8 lg:gap-[35px]">
        <div className="flex flex-col items-start justify-center gap-2 lg:gap-[2px]">
          <EyebrowChip>{weWorkFast.eyebrow}</EyebrowChip>
          <SectionTitle
            id="sl-wework-title"
            size={40}
            accent={weWorkFast.titleAccent}
            className="lg:leading-[1.22]"
          >
            {weWorkFast.title}
          </SectionTitle>
        </div>

        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[24px]">
          {howItWorks.steps.map((step) => (
            <li
              key={step.n}
              className="flex flex-1 flex-col items-start gap-3 rounded-[19px] border border-[rgba(0,0,0,0.1)] bg-white p-5 transition-[transform,box-shadow,border-color] duration-300 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 hover:border-[rgba(0,0,0,0.18)] hover:shadow-[0_12px_40px_rgba(23,24,26,0.08)] motion-reduce:hover:translate-y-0 lg:min-h-[217px] lg:gap-[14px] lg:p-[28px]"
            >
              {/* 1.22, not leading-normal — at 1.5 the numeral is 21px tall and
                  pushes the card past its 217px row */}
              <span className="font-instrument text-[13px] font-bold leading-[1.22] tracking-[0.28px] text-[#d93a2b] lg:text-[14px]">
                {step.n}
              </span>
              <h3 className="font-instrument text-[17px] font-semibold leading-[1.22] text-[#17181a] lg:text-[20px]">
                {step.title}
              </h3>
              <p className="font-instrument text-[14px] font-normal leading-[1.5] text-[#5a5c60] lg:text-[15px]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
