import { technicalSpecs } from "@/lib/sl-series-content";
import { EyebrowChip, SectionTitle, WRAP } from "./primitives";

/* [10] TECHNICAL SPECIFICATIONS — Figma 267:11817 (1440×501, bg #FFF8F8).
   Centred head, then two 568px white panels 24px apart. Rows are 60px tall with a
   #EDEDEC rule between them and none after the last.

   Each panel is a real <dl> — label/value pairs are a description list, not a
   grid of divs — with a visually-hidden <h3> naming it so the two lists are
   distinguishable in a screen reader's landmark/heading view. */

export function TechnicalSpecs() {
  return (
    <section
      aria-labelledby="sl-specs-title"
      // the frame's 72px auto-layout bottom padding is clipped by its fixed 463px
      // height; 41px is what actually renders
      className={`${WRAP} bg-[#fff8f8] pb-14 pt-12 lg:pb-[41px] lg:pt-[38px]`}
    >
      <div className="mx-auto flex max-w-[1160px] flex-col items-center gap-10 lg:gap-[37px]">
        <div className="flex flex-col items-center gap-3 text-center lg:gap-[5px]">
          <EyebrowChip>{technicalSpecs.eyebrow}</EyebrowChip>
          <SectionTitle
            id="sl-specs-title"
            size={40}
            accent={technicalSpecs.titleAccent}
            className="text-center lg:leading-[1.22]"
          >
            {technicalSpecs.title}
          </SectionTitle>
        </div>

        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:gap-[24px]">
          {technicalSpecs.columns.map((rows, col) => (
            <section
              key={rows[0].label}
              aria-labelledby={`sl-specs-panel-${col}`}
              className="flex flex-1 flex-col rounded-[16px] border border-[#ededec] bg-white px-5 py-[12px] lg:px-[32px]"
            >
              <h3 id={`sl-specs-panel-${col}`} className="sr-only">
                {col === 0 ? "Capacity and travel" : "Drive, power and shaft"}
              </h3>
              <dl>
                {rows.map((row, i) => (
                  <div
                    key={row.label}
                    className={
                      "flex items-center justify-between gap-4 py-[14px] lg:h-[60px] lg:py-[20px]" +
                      (i < rows.length - 1 ? " border-b border-[#ededec]" : "")
                    }
                  >
                    <dt className="font-instrument text-[14px] font-medium leading-normal text-[#5a5c60] lg:text-[16px]">
                      {row.label}
                    </dt>
                    <dd className="text-right font-instrument text-[14px] font-semibold leading-normal text-[#17181a] lg:text-[16px]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
