import Link from "next/link";
import { Calendar } from "lucide-react";
import { cta } from "@/lib/sl-series-content";
import { WRAP } from "./primitives";

/* [12] CTA — Figma 290:327, inside the frame's FOOTER group.

   This REPLACES the centred "FLOOR 7 · ENQUIRE" band the page previously borrowed
   from the home page (components/home/EnquireCta, Figma 193:460). The redesign is a
   horizontal split inside a 1160×237 panel: a red 60px calendar badge and the
   40px/1.04 title on the left (490 wide), body and buttons on the right (518
   wide), 76px between the two columns.

   EnquireCta is deliberately left untouched — the home page still uses it, and
   forking the shared band would change that page too. */

export function SlSeriesCta() {
  return (
    <section id="cta" aria-labelledby="sl-cta-title" className={`${WRAP} bg-white pb-12 lg:pb-[40px]`}>
      {/* the frame pads 30 top / 44 bottom around a 162px content row */}
      <div className="mx-auto max-w-[1160px] overflow-hidden rounded-[24px] border border-[rgba(74,74,74,0.1)] bg-[#fff9f9] px-6 py-8 lg:rounded-[34px] lg:px-[35px] lg:pb-[44px] lg:pt-[30px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-[76px]">
          {/* badge + title */}
          <div className="flex items-center gap-4 lg:w-[490px] lg:gap-[20px]">
            <span
              aria-hidden="true"
              className="flex size-[52px] shrink-0 items-center justify-center rounded-[30px] bg-[#ee3035] text-white lg:size-[60px] [&_svg]:size-[24px] lg:[&_svg]:size-[28px]"
            >
              <Calendar strokeWidth={1.75} />
            </span>
            <h2
              id="sl-cta-title"
              className="font-instrument text-[28px] font-bold leading-[1.04] text-[#eb4246] lg:w-[410px] lg:text-[40px]"
            >
              {cta.titleAccent}
              <span className="text-black">{cta.title}</span>
            </h2>
          </div>

          {/* body + buttons */}
          <div className="flex flex-col items-start gap-6 lg:w-[518px] lg:gap-[27px]">
            <p className="font-instrument text-[15px] font-normal leading-[1.7] text-[rgba(59,59,59,0.84)] lg:text-[17px]">
              {cta.body}
            </p>
            <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center lg:gap-[14px]">
              <Link
                href={cta.primary.href}
                className="flex items-center justify-center rounded-[12px] bg-[#d93a2b] px-[28px] py-[15px] font-instrument text-[15px] font-bold leading-[1.2] text-white transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-px hover:bg-[#c2311f] hover:shadow-[0_10px_26px_rgba(217,58,43,0.32)] active:translate-y-0 motion-reduce:hover:translate-y-0"
              >
                {cta.primary.label}
              </Link>
              <Link
                href={cta.secondary.href}
                className="flex items-center justify-center rounded-[12px] border border-[rgba(157,157,157,0.4)] bg-white px-[28px] py-[15px] font-instrument text-[15px] font-bold leading-[1.2] text-black transition-[border-color,transform] duration-200 hover:-translate-y-px hover:border-[rgba(157,157,157,0.75)] active:translate-y-0 motion-reduce:hover:translate-y-0"
              >
                {cta.secondary.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
