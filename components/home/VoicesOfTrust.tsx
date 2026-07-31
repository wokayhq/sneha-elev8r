import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow, SectionTitle, WRAP } from "./primitives";

/* FLOOR 5 · VOICES OF TRUST — desktop 193:325 (1440×867), mobile 220:283.

   Desktop is a bento of two 590px columns whose rows deliberately do NOT line
   up, so it is built as two stacked columns rather than one uniform grid:
     left  → 181px stat pair, then a 341px quote
     right → 262px quote, then a 262px metric pair
   Both columns total 541px, which is what keeps their feet flush.

   Mobile reorders to: the four stats as a 2×2 grid, then the two quotes stacked
   full-width. The column wrappers become `display:contents` below lg so all six
   cards are direct children of one grid and `order-*` can interleave them —
   that avoids duplicating the cards for a second layout. */

export default function VoicesOfTrust() {
  return (
    <section id="trust" className="bg-[#fafafa] py-12 lg:pb-[66px] lg:pt-[52px]">
      <div className={WRAP}>
        <div className="flex flex-col gap-8 lg:gap-[56px]">
          {/* centred on mobile, left-aligned from lg */}
          <div className="flex flex-col items-center gap-4 text-center lg:items-start lg:gap-[18px] lg:text-left">
            <Eyebrow floor="FLOOR 5" label="VOICES OF TRUST" tight />
            <div className="flex flex-col gap-[6px]">
              <SectionTitle className="lg:leading-[1.06]">What our customers say.</SectionTitle>
              <p className="font-sans text-[14px] font-normal leading-[1.6] text-[#5a5c60] lg:w-[600px] lg:text-[16px] lg:leading-[1.65]">
                The results our clients and their buildings see, in their own words — backed by
                third-party-verified compliance.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[10px] lg:flex lg:flex-row lg:gap-[20px]">
            {/* left column */}
            <div className="contents lg:flex lg:flex-1 lg:flex-col">
              <div className="contents lg:grid lg:grid-cols-2 lg:gap-[20px]">
                <StatCard value="3,500+" label="Live AMC sites" foot="and growing" className="order-1 lg:order-none" />
                <StatCard value="2017" label="Operating since" foot="family-run" className="order-2 lg:order-none" />
              </div>
              <div className="hidden lg:block lg:h-[19px]" />
              <QuoteCard
                className="order-6 col-span-2 mt-[6px] lg:order-none lg:col-span-1 lg:mt-0 lg:h-[341px]"
                quote="Excellent service from start to finish. The installation was smooth, with quality materials and proper safety standards. Special appreciation to Site Engineer T. Siva Krishna — knowledgeable, responsive, and on time."
                avatar="/figma/avatar-homeowner.jpg"
                name="Homeowner"
                meta="Verified install · Hyderabad"
                aside={
                  <span className="whitespace-nowrap font-instrument text-[16px] font-bold leading-normal text-[#17181a]">
                    5.0 ★
                  </span>
                }
              />
            </div>

            {/* right column */}
            <div className="contents lg:flex lg:flex-1 lg:flex-col">
              <QuoteCard
                className="order-5 col-span-2 mt-[22px] lg:order-none lg:col-span-1 lg:mt-0 lg:h-[262px]"
                quote="We’ve worked with Sneha Elev8r across multiple residential towers. Response times on AMC calls stay consistent, and the factory customises to our civil drawings — saving time on every project."
                avatar="/figma/avatar-developer.jpg"
                name="Project Developer"
                meta="Bulk-order client · Telangana"
                aside={
                  <span className="whitespace-nowrap font-instrument text-[26.811px] font-bold leading-normal text-[#17181a]">
                    turn.
                  </span>
                }
              />
              <div className="hidden lg:block lg:h-[17px]" />
              <div className="contents lg:grid lg:grid-cols-2 lg:gap-[20px]">
                <BigMetric
                  value="3"
                  label="States served"
                  foot="AP · TG · KA"
                  className="order-3 border border-[rgba(0,0,0,0.15)] bg-[#1c2740] lg:order-none"
                />
                <BigMetric
                  value="100%"
                  label="Built in-house"
                  foot="Own factory"
                  className="order-4 bg-[#ee3035] lg:order-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* white stat tile — 173×90 on mobile (no footer chip), 286×181 from lg */
function StatCard({
  value,
  label,
  foot,
  className,
}: {
  value: string;
  label: string;
  foot: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-[90px] flex-col justify-between overflow-hidden whitespace-nowrap rounded-[14px] border border-[rgba(0,0,0,0.15)] bg-white p-4 leading-normal lg:h-[181px] lg:rounded-[20px] lg:p-[28px]",
        className,
      )}
    >
      <div className="flex flex-col gap-[2px] lg:gap-[6px]">
        <p className="font-instrument text-[26px] font-bold text-[#17181a] lg:text-[44px]">{value}</p>
        <p className="font-sans text-[13px] font-normal text-[#464646] lg:text-[16px]">{label}</p>
      </div>
      <p className="hidden font-instrument text-[13px] font-semibold uppercase text-black lg:block">
        {foot}
      </p>
    </div>
  );
}

/* filled metric tile — 173×90 on mobile, 286×262 from lg */
function BigMetric({
  value,
  label,
  foot,
  className,
}: {
  value: string;
  label: string;
  foot: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-[90px] flex-col justify-between overflow-hidden rounded-[14px] p-4 leading-normal text-white lg:h-[262px] lg:rounded-[20px] lg:p-[28px]",
        className,
      )}
    >
      <div className="flex flex-col gap-[2px] lg:gap-[6px]">
        <p className="whitespace-nowrap font-instrument text-[26px] font-bold lg:text-[44px]">
          {value}
        </p>
        <p className="font-instrument text-[13px] font-normal lg:text-[15px]">{label}</p>
      </div>
      <p className="hidden whitespace-nowrap font-instrument text-[13px] font-semibold uppercase lg:block">
        {foot}
      </p>
    </div>
  );
}

function QuoteCard({
  quote,
  avatar,
  name,
  meta,
  aside,
  className,
}: {
  quote: string;
  avatar: string;
  name: string;
  meta: string;
  aside: ReactNode;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "flex flex-col justify-between gap-4 overflow-hidden rounded-[14px] border border-[#d1d0d0] bg-white p-5 lg:gap-[18px] lg:rounded-[20px] lg:px-[32px] lg:py-[28px]",
        className,
      )}
    >
      <div className="flex flex-col gap-[10px] lg:gap-[14px]">
        <div className="flex items-start justify-between whitespace-nowrap leading-normal text-[#ee3035]">
          <span className="font-instrument text-[28px] font-bold lg:text-[40px]">“</span>
          <span className="font-instrument text-[13px] font-normal lg:text-[15px]">★★★★★</span>
        </div>
        <blockquote className="font-instrument text-[14px] font-normal italic leading-[1.5] text-[#17181a] lg:text-[16.5px]">
          {quote}
        </blockquote>
      </div>

      <figcaption className="flex items-center justify-between">
        <div className="flex items-center gap-[10px] lg:gap-[12px]">
          <Image
            src={avatar}
            alt=""
            width={46}
            height={46}
            className="size-9 shrink-0 rounded-full object-cover lg:size-[46px]"
          />
          <span className="flex flex-col gap-[2px] whitespace-nowrap leading-normal">
            <span className="font-instrument text-[14px] font-bold text-[#17181a] lg:text-[17px]">
              {name}
            </span>
            <span className="font-instrument text-[11px] font-normal text-[#5a5c60] lg:text-[13.5px]">
              {meta}
            </span>
          </span>
        </div>
        {/* the client wordmark / rating only appears on the desktop bento */}
        <span className="hidden lg:inline">{aside}</span>
      </figcaption>
    </figure>
  );
}
