import Image from "next/image";
import { personalisation } from "@/lib/sl-series-content";
import { EyebrowPill, SectionTitle, WRAP } from "./primitives";

/* [5] PERSONALISATION — Figma 267:11645 (1440×650, bg #FFFFFF).
   44px top / 96px bottom, a 1160px inner column (so 140px gutters rather than the
   page's usual 120px), 44px between the head and the grid, 18px inside the head.
   Cards are 373×374: a 312px image over a 62px white caption bar. */

export function Personalisation() {
  return (
    <section
      aria-labelledby="sl-personalisation-title"
      // 96px of auto-layout bottom padding in the frame, clipped by its fixed
      // 650px height down to the 47px that actually renders
      className={`${WRAP} bg-white pb-14 pt-12 lg:pb-[47px] lg:pt-[44px]`}
    >
      <div className="mx-auto flex max-w-[1160px] flex-col gap-8 lg:gap-[44px]">
        <div className="flex flex-col items-start gap-4 lg:gap-[18px]">
          <EyebrowPill>{personalisation.eyebrow}</EyebrowPill>
          <SectionTitle id="sl-personalisation-title" className="lg:w-[538px]">
            {personalisation.title}
          </SectionTitle>
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[20px]">
          {personalisation.cards.map((card) => (
            <li
              key={card.title}
              className="group flex flex-1 flex-col items-start overflow-hidden rounded-[20px] border border-[rgba(23,24,26,0.1)] bg-white shadow-[0_23px_27.4px_0_rgba(234,234,234,0.25)] transition-[transform,box-shadow,border-color] duration-300 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 hover:border-[rgba(23,24,26,0.18)] hover:shadow-[0_12px_40px_rgba(23,24,26,0.10)] motion-reduce:hover:translate-y-0"
            >
              <div className="relative h-[240px] w-full overflow-hidden lg:h-[312px]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  width={1024}
                  height={1024}
                  sizes="(min-width: 1024px) 373px, (min-width: 640px) 50vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                />
              </div>
              {/* 62px caption bar, so the card totals the frame's 374px */}
              <div className="flex w-full flex-col items-start justify-center bg-white px-[24px] py-[20px] lg:h-[62px] lg:py-0">
                <h3 className="font-instrument text-[16px] font-bold leading-normal text-[#17181a] lg:text-[18px]">

                  {card.title}
                </h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
