import { keyHighlights } from "@/lib/sl-series-content";
import { EyebrowPill, IconChip, SectionTitle, WRAP, type GlyphName } from "./primitives";

/* [3] KEY HIGHLIGHTS — Figma 267:11599 (1440×623, bg #FFFFFF).
   The standard section wrapper: 102px top / 47px bottom, 64px between the head
   block and the card grid, 19px inside the head. The editorial split is two
   equal columns 80px apart — a 416px-wide 44px title against a 16px paragraph. */

export function KeyHighlights() {
  return (
    <section
      aria-labelledby="sl-highlights-title"
      className={`${WRAP} flex flex-col gap-10 bg-white pb-12 pt-14 lg:gap-[64px] lg:pb-[47px] lg:pt-[102px]`}
    >
      <div className="flex flex-col items-start gap-5 lg:gap-[19px]">
        <EyebrowPill>{keyHighlights.eyebrow}</EyebrowPill>

        <div className="flex w-full flex-col items-start gap-6 lg:flex-row lg:gap-[80px]">
          <div className="flex min-w-0 flex-1 flex-col items-start">
            <SectionTitle
              id="sl-highlights-title"
              className="lg:w-[416px] lg:leading-[1.03]"
            >
              {keyHighlights.title}
            </SectionTitle>
          </div>
          <div className="flex min-w-0 flex-1 items-start">
            <p className="flex-1 font-sans text-[15px] font-normal leading-[1.65] text-[#8b949e] [text-wrap:pretty] lg:text-[16px]">
              {keyHighlights.body}
            </p>
          </div>
        </div>
      </div>

      {/* 4-up on desktop, 2-up from sm, stacked on phones */}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[24px]">
        {keyHighlights.cards.map((card) => (
          <li
            key={card.title}
            className="group flex flex-1 flex-col items-start gap-3 rounded-[20px] border border-[rgba(23,24,26,0.1)] bg-white px-[24px] py-[28px] lg:min-h-[227px] transition-[transform,box-shadow,border-color] duration-300 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 hover:border-[rgba(23,24,26,0.18)] hover:shadow-[0_12px_40px_rgba(23,24,26,0.10)] motion-reduce:hover:translate-y-0"
          >
            <IconChip name={card.icon as GlyphName} size={40} />
            {/* 1.22 is what the frame's "normal" leading resolves to on
                Instrument Sans; leading-normal would give 1.5 and push the card
                past its 227px row */}
            <h3 className="font-instrument text-[18px] font-bold leading-[1.22] text-[#17181a]">
              {card.title}
            </h3>
            <p className="font-sans text-[14px] font-normal leading-[1.5] text-[#5a5c60]">
              {card.body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
