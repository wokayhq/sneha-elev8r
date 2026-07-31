import Image from "next/image";
import { doorOptions } from "@/lib/sl-series-content";
import { EyebrowPill, SectionTitle, WRAP } from "./primitives";

/* [7] DOOR OPTIONS — Figma 267:11722 (1440×916, bg #FFF9F9).
   A 1184px inner column (128px gutters). Row 1 is two cards — the frame draws
   them 583 and 580 wide with a 21px gap, which is 580 + 580 + 24 once the 3px of
   slop is removed, so they ship as equal halves on the page's standard 24px gap.
   Row 2 is one full-width horizontal card: a 580px image on the left, copy
   vertically centred on the right. */

export function DoorOptions() {
  return (
    <section
      aria-labelledby="sl-doors-title"
      className={`${WRAP} bg-[#fff9f9] pb-14 pt-12 lg:pb-[73px] lg:pt-[54px]`}
    >
      <div className="mx-auto flex max-w-[1184px] flex-col gap-8 lg:gap-[45px]">
        <div className="flex flex-col items-start gap-3 lg:gap-[9px]">
          <EyebrowPill>{doorOptions.eyebrow}</EyebrowPill>
          <SectionTitle id="sl-doors-title" className="lg:leading-[1.03]">
            {doorOptions.title}
          </SectionTitle>
        </div>

        <div className="flex flex-col gap-5 lg:gap-[18px]">
          {/* row 1 — two halves */}
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-[24px]">
            {doorOptions.cards.map((card) => (
              <li
                key={card.title}
                className="group flex flex-col overflow-hidden rounded-[26px] border border-[#e5e5e5] bg-white lg:min-h-[390px] transition-[transform,box-shadow,border-color] duration-300 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 hover:border-[#d5d5d5] hover:shadow-[0_12px_40px_rgba(23,24,26,0.10)] motion-reduce:hover:translate-y-0"
              >
                <div className="relative h-[200px] w-full overflow-hidden lg:h-[250px]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    width={1536}
                    height={1024}
                    sizes="(min-width: 1024px) 580px, (min-width: 768px) 50vw, 100vw"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="flex flex-col gap-px px-5 pb-7 pt-5 lg:px-[25px] lg:pb-[30px] lg:pt-[22px]">
                  <h3 className="font-host text-[21px] font-extrabold leading-normal text-black lg:text-[24px]">
                    {card.title}
                  </h3>
                  <p className="max-w-[406px] font-sans text-[14px] font-normal leading-[1.5] text-[#505050] lg:text-[15px]">
                    {card.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* row 2 — full-width horizontal card, stacked below lg */}
          <article className="group grid grid-cols-1 overflow-hidden rounded-[26px] border border-[rgba(0,0,0,0.14)] bg-white transition-[box-shadow,border-color] duration-300 lg:grid-cols-[580px_1fr] lg:rounded-[32px] hover:border-[rgba(0,0,0,0.22)] hover:shadow-[0_12px_40px_rgba(23,24,26,0.10)]">
            <div className="relative h-[220px] w-full overflow-hidden lg:h-[253px]">
              <Image
                src={doorOptions.wideCard.image}
                alt={doorOptions.wideCard.alt}
                width={1536}
                height={1024}
                sizes="(min-width: 1024px) 580px, 100vw"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
              />
            </div>
            <div className="flex flex-col justify-center gap-[5px] px-5 pb-7 pt-5 lg:px-[44px] lg:py-0">
              <h3 className="font-host text-[22px] font-extrabold leading-normal text-black lg:text-[26px]">
                {doorOptions.wideCard.title}
              </h3>
              <p className="max-w-[406px] font-sans text-[14px] font-normal leading-[1.5] text-[#4e4e4e] lg:text-[15px]">
                {doorOptions.wideCard.body}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
