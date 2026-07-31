import { designerSheets } from "@/lib/sl-series-content";
import { EyebrowPill, SectionTitle, WRAP } from "./primitives";

/* [8] DESIGNER SHEETS — Figma 267:11752 (1440×661), centred head.
   A 6 × 2 grid of 144×147 swatches, 35px apart horizontally, with the caption
   24px under each tile.

   Two outliers in the frame are normalised here. Eleven of the twelve tiles are
   rounded-18 with a 4px white inset border and an Inter Medium 15px caption; the
   first ("Black Hairline") alone is rounded-12 with a 1px hairline and a 13px
   Instrument Sans caption. The majority treatment wins so the grid reads as one
   set of finishes rather than one odd tile.

   The swatches are presented as a plain list, not focusable controls — nothing in
   the frame selects or toggles, and a focusable element with no action is worse
   for keyboard users than a well-labelled static one. If these should become real
   selectable finishes they need a handler and `aria-pressed`. */

export function DesignerSheets() {
  return (
    <section
      aria-labelledby="sl-sheets-title"
      className={`${WRAP} bg-white pb-14 pt-12 lg:pb-[32px] lg:pt-[38px]`}
    >
      <div className="mx-auto flex max-w-[1126px] flex-col items-center gap-10 lg:gap-[47px]">
        <div className="flex flex-col items-center gap-3 text-center lg:gap-[9px]">
          <EyebrowPill>{designerSheets.eyebrow}</EyebrowPill>
          <SectionTitle
            id="sl-sheets-title"
            accent={designerSheets.titleAccent}
            className="max-w-[538px] text-center"
          >
            {designerSheets.title}
          </SectionTitle>
        </div>

        <ul className="grid w-full grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-6 lg:gap-x-[35px] lg:gap-y-[3px]">
          {designerSheets.finishes.map((finish) => (
            /* 228px cells with a 3px row gap, matching the frame's 459px grid */
            <li
              key={finish.name}
              className="flex flex-col items-start gap-3 lg:min-h-[228px] lg:gap-[24px]"
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: finish.hex }}
                className="h-[100px] w-full rounded-[18px] border-4 border-white shadow-[0_22px_40.6px_0_rgba(177,177,177,0.25)] lg:h-[147px] lg:w-[144px]"
              />
              <span className="font-sans text-[13px] font-medium leading-normal text-[#17181a] lg:text-[15px]">
                {finish.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
