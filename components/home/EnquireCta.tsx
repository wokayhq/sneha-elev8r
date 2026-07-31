import Link from "next/link";
import { Eyebrow } from "./primitives";

/* FLOOR 7 · ENQUIRE — Figma 193:460.
   Not a full-bleed section: a 1246px rounded band centred on the 1440 canvas,
   which leaves 97px gutters. Content column is 634px, centred. */

export default function EnquireCta() {
  return (
    /* mobile: the tint runs full-bleed with no card edge (Figma 220:351);
       from xl it becomes the 1246px rounded band centred on the 1440 canvas */
    <section id="cta" className="bg-[#fff9f9] pt-12 lg:bg-white lg:pt-[29px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 xl:px-[97px]">
        <div className="flex flex-col items-center justify-center bg-[#fff9f9] pb-12 lg:rounded-[50px] lg:border lg:border-[rgba(74,74,74,0.1)] lg:px-12 lg:py-[43px] xl:px-[306px] xl:pb-[62px]">
          <div className="flex w-full max-w-[634px] flex-col items-center gap-6 text-center lg:gap-[39px]">
            <div className="flex flex-col items-center gap-4 lg:gap-[16px]">
              <div className="flex flex-col items-center gap-4 lg:gap-[21px]">
                <Eyebrow floor="FLOOR 7" label="ENQUIRE" variant="cta" tight />
                <h2 className="font-instrument text-[30px] font-bold leading-[1.04] text-[#eb4246] sm:text-[40px] xl:text-[58px]">
                  Let’s find the right lift <span className="text-black">for your building.</span>
                </h2>
              </div>
              <p className="font-instrument text-[14px] font-normal leading-[1.6] text-[rgba(59,59,59,0.84)] lg:text-[17px] lg:leading-[1.7]">
                A 30-minute site survey gives you a costed proposal, a delivery timeline, and a clear
                picture of what your civil and electrical work needs to look like.
              </p>
            </div>

            {/* full-width stacked buttons on mobile, side by side from sm */}
            <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-[14px]">
              <Link
                href="#cta"
                className="flex items-center justify-center rounded-[12px] bg-[#d93a2b] px-[28px] py-[14px] font-instrument text-[15px] font-bold leading-normal text-white transition-colors duration-200 hover:bg-[#c2311f] lg:py-[15px]"
              >
                Book a Site Survey
              </Link>
              <Link
                href="tel:+919100812345"
                className="flex items-center justify-center rounded-[12px] border border-[rgba(157,157,157,0.4)] bg-white px-[28px] py-[14px] font-instrument text-[15px] font-bold leading-normal text-black transition-colors duration-200 hover:border-[rgba(157,157,157,0.75)] lg:py-[15px]"
              >
                Call +91 91008 12345
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
