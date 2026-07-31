import Image from "next/image";
import { applications } from "@/lib/sl-series-content";
import { cn } from "@/lib/utils";
import { EyebrowPill, SectionTitle, WRAP } from "./primitives";
import { SnapCarousel } from "./SnapCarousel";

/* [4] APPLICATIONS — Figma 267:11636 (1440×578, bg #FAFAFA) with the three cards
   as absolutely-placed siblings (267:11997 / 12003 / 12009).

   Desktop: a 480px copy column at x=120 against a 556px stack of 146px image
   cards at x=767, 20px apart. Hospitals is drawn as the ACTIVE state — a lighter
   scrim (41% vs 59% black) and a tighter 29px text inset instead of 39px — so
   hover reproduces exactly that state on the other two. */

export function Applications() {
  return (
    <section
      aria-labelledby="sl-applications-title"
      className="bg-[#fafafa] py-12 lg:py-[50px]"
    >
      <div
        className={`${WRAP} flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-0`}
      >
        <div className="flex flex-col items-start gap-4 lg:w-[480px] lg:gap-[17px]">
          <EyebrowPill>{applications.eyebrow}</EyebrowPill>
          <SectionTitle id="sl-applications-title" className="lg:w-[364px]">
            {applications.title}
          </SectionTitle>
          <p className="font-sans text-[15px] font-normal leading-[1.6] text-[#8e8e93] [text-wrap:pretty] lg:text-[16px]">
            {applications.body}
          </p>
        </div>

        <SnapCarousel
          label={applications.title}
          count={applications.cards.length}
          desktopClassName="lg:w-[556px] lg:flex-col lg:gap-[20px]"
        >
          {applications.cards.map((card) => (
            <article
              key={card.title}
              className={cn(
                "group relative h-[146px] overflow-hidden rounded-[28px] transition-shadow duration-300 lg:w-[556px]",
                card.active
                  ? "shadow-[0_18px_44px_rgba(23,24,26,0.16)]"
                  : "shadow-[0_8px_24px_rgba(23,24,26,0.08)] hover:shadow-[0_18px_44px_rgba(23,24,26,0.16)]",
              )}
            >
              <Image
                src={card.image}
                alt={card.alt}
                width={908}
                height={503}
                sizes="(min-width: 1024px) 556px, 100vw"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
              />
              {/* left-to-right scrim: solid to the stop, then clearing. The active
                  card holds the brighter 41% and hover matches it. */}
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 transition-[background-image] duration-200",
                  card.active
                    ? "bg-[linear-gradient(90deg,rgba(0,0,0,0.41)_49%,rgba(255,255,255,0)_100%)]"
                    : "bg-[linear-gradient(90deg,rgba(0,0,0,0.59)_43%,rgba(255,255,255,0)_100%)] group-hover:bg-[linear-gradient(90deg,rgba(0,0,0,0.41)_49%,rgba(255,255,255,0)_100%)]",
                )}
              />
              <div
                className={cn(
                  "absolute inset-y-0 flex flex-col justify-center pt-[17px]",
                  card.active ? "left-[29px]" : "left-[39px]",
                )}
              >
                <h3 className="font-host text-[22px] font-bold leading-normal text-white lg:text-[24px]">
                  {card.title}
                </h3>
                <p className="font-sans text-[13px] font-normal leading-normal text-[#fafafa] lg:text-[14px]">
                  {card.caption}
                </p>
              </div>
            </article>
          ))}
        </SnapCarousel>
      </div>
    </section>
  );
}
