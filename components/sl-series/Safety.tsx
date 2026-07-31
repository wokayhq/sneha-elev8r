import Image from "next/image";
import { safety } from "@/lib/sl-series-content";
import { IconChip, WRAP, type GlyphName } from "./primitives";

/* [11] SAFETY — Figma 267:11849 "SAFETY YOU CAN TRUST" (1440×397, bg #FFFFFF).

   Redesigned: the old version was a centred 2×2 of 570px cards under a pill
   eyebrow. This one is a 420×264 photo beside a 666px column — left-aligned head,
   then four compact 342×75 cards in a 2×2, 17px apart horizontally and 18px
   vertically. Content row sits at y=81 and is 264 tall.

   It also introduces a palette the rest of the page doesn't use: a plain red
   #EE3035 eyebrow with no capsule, #1C2740 navy headings, #555C6E body, #EAEBEE
   card borders and #FDF0F0 icon tiles. Those are kept literal rather than being
   mapped onto the page's #17181A / #5A5C60 pair — see the README. */

export function Safety() {
  return (
    <section
      aria-labelledby="sl-safety-title"
      className={`${WRAP} bg-white pb-14 pt-12 lg:pb-[52px] lg:pt-[81px]`}
    >
      <div className="mx-auto flex max-w-[1160px] flex-col items-stretch gap-8 lg:flex-row lg:items-center lg:gap-[39px]">
        <div className="relative h-[220px] shrink-0 overflow-hidden rounded-[17px] lg:h-[264px] lg:w-[420px]">
          <Image
            src={safety.photo.src}
            alt={safety.photo.alt}
            width={1024}
            height={1024}
            sizes="(min-width: 1024px) 420px, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col items-start gap-6 lg:w-[666px] lg:gap-[32px]">
          <div className="flex flex-col justify-center gap-1 lg:gap-[4px]">
            <p className="font-instrument text-[11px] font-bold uppercase leading-normal tracking-[1.5px] text-[#ee3035] lg:text-[12px]">
              {safety.eyebrow}
            </p>
            <h2
              id="sl-safety-title"
              className="font-instrument text-[26px] font-bold leading-[1.2] text-[#1c2740] lg:text-[36px]"
            >
              {safety.title}
            </h2>
          </div>

          <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-x-[17px] lg:gap-y-[18px]">
            {safety.cards.map((card) => (
              <li
                key={card.title}
                className="flex items-start gap-3 rounded-[16px] border border-[#eaebee] bg-white p-4 transition-[transform,box-shadow,border-color] duration-300 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5 hover:border-[#d8dae0] hover:shadow-[0_10px_30px_rgba(23,24,26,0.07)] motion-reduce:hover:translate-y-0 lg:h-[75px] lg:gap-[12px] lg:p-[16px]"
              >
                <IconChip name={card.icon as GlyphName} size={40} tone="soft" />
                <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
                  <h3 className="font-instrument text-[13px] font-bold leading-[1.3] text-[#1c2740] lg:text-[14px]">
                    {card.title}
                  </h3>
                  <p className="font-instrument text-[12px] font-normal leading-[1.4] text-[#555c6e]">
                    {card.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
