import Image from "next/image";
import { smartControls } from "@/lib/sl-series-content";
import { cn } from "@/lib/utils";
import { EyebrowPill, SectionTitle, WRAP } from "./primitives";

/* [9] SMART CONTROLS — Figma 267:11798 (1440×601, bg #FAFAFA).
   A 1145px inner column, centred head, two equal cards 20px apart. Each card
   stages its 370×301 render with ~96px of breathing room either side — the panels
   are product photography on a near-white ground, so they are `object-contain`
   and never cropped — over a full-width label bar. */

export function SmartControls() {
  return (
    <section
      aria-labelledby="sl-controls-title"
      className={`${WRAP} bg-[#fafafa] pb-14 pt-12 lg:pb-[62px] lg:pt-[42px]`}
    >
      <div className="mx-auto flex max-w-[1145px] flex-col items-center gap-10 lg:gap-[44px]">
        <div className="flex flex-col items-center gap-3 text-center lg:gap-[14px]">
          <EyebrowPill>{smartControls.eyebrow}</EyebrowPill>
          <SectionTitle
            id="sl-controls-title"
            accent={smartControls.titleAccent}
            tail={smartControls.titleTail}
            className="text-center"
          >
            {smartControls.title}
          </SectionTitle>
        </div>

        <ul className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:gap-[20px]">
          {smartControls.cards.map((card) => (
            <li
              key={card.label}
              className="flex flex-1 flex-col items-center overflow-hidden rounded-[20px] border border-[rgba(23,24,26,0.1)] bg-white"
            >
              {/* 301px stage + 62px label bar = the frame's 363px card */}
              <div className="flex w-full items-center justify-center">
                <Image
                  src={card.image}
                  alt={card.alt}
                  width={954}
                  height={638}
                  sizes="(min-width: 1024px) 370px, (min-width: 768px) 50vw, 100vw"
                  className="h-[240px] w-full max-w-[370px] object-contain lg:h-[301px]"
                />
              </div>
              <div
                className={cn(
                  "flex w-full flex-col items-start justify-center px-[24px] py-[20px] lg:h-[62px] lg:py-0",
                  card.barClass,
                )}
              >
                <h3
                  className={cn(
                    "font-instrument text-[16px] font-bold leading-normal lg:text-[18px]",
                    card.labelClass,
                  )}
                >
                  {card.label}
                </h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
