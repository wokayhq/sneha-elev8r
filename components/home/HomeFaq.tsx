"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow, SectionTitle, WRAP } from "./primitives";

/* FLOOR 6 · FREQUENTLY ASKED QUESTIONS — Figma 193:384 (1440×502).
   Two columns: a 476px heading rail and a 571px accordion. The open affordance
   is a filled red circle with a white ×, not a rotated chevron — the closed
   state is a bare thin +. Item 1 is open on load. */

const FAQS: { q: string; a: string }[] = [
  {
    q: "How long does a new elevator installation take?",
    a: "From order confirmation to commissioning, a typical residential VL Series installation takes 8–12 weeks. SL Series villa installations are usually 6–8 weeks. RMG Series and larger commercial installations can take 10–16 weeks depending on the number of elevators and civil readiness.",
  },
  {
    q: "What does an Annual Maintenance Contract include?",
    a: "Our Standard AMC covers monthly preventive maintenance visits, basic repair labour, safety-compliance checks and priority breakdown response. The Comprehensive AMC adds most common spare parts and a guaranteed response-time SLA. Both tiers are available on SL, VL and RMG Series, and on most other manufacturers’ elevators.",
  },
  {
    q: "Which series should I choose for my project?",
    a: "It comes down to building height, shaft space and power supply. SL Series is purpose-built for villas, duplexes and retrofits into existing homes. VL Series suits apartments and commercial buildings with no room for a separate machine room. RMG Series is for mid- to high-rise buildings under heavy daily usage.",
  },
  {
    q: "Do you handle civil work for the elevator shaft?",
    a: "We don’t take on civil construction directly, but we issue detailed civil drawings and specifications to your contractor and our site engineers verify the work before installation begins. We can also recommend trusted civil contractors across Hyderabad, Bangalore, Vijayawada and Visakhapatnam.",
  },
];

export default function HomeFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-12 lg:pb-[72px] lg:pt-[84px]">
      <div className={WRAP}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-[151px]">
          <div className="flex flex-col items-start lg:w-[476px] lg:shrink-0">
            <Eyebrow floor="FLOOR 6" label="FREQUENTLY ASKED QUESTIONS" tight />
            <div className="mt-4 flex flex-col gap-[8px] lg:mt-[44px]">
              <SectionTitle className="lg:leading-[1.06]">Answers to common questions.</SectionTitle>
              <p className="font-sans text-[14px] font-normal leading-[1.6] text-[#5a5c60] lg:text-[16px] lg:leading-[1.65]">
                Practical answers to the questions buyers, building managers and project consultants
                most often ask before specifying or contracting Sneha Elev8r.
              </p>
            </div>
          </div>

          <div className="flex w-full flex-col gap-[4px] lg:w-[571px]">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={f.q}
                  className={cn(
                    "flex flex-col items-start py-[19px]",
                    i < FAQS.length - 1 && "border-b border-[rgba(23,24,26,0.12)]",
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 text-left"
                  >
                    <span className="font-instrument text-[14px] font-semibold leading-normal text-[#17181a] lg:text-[16px]">
                      {f.q}
                    </span>
                    {isOpen ? (
                      <span
                        aria-hidden="true"
                        className="flex size-[22px] shrink-0 items-center justify-center rounded-[999px] bg-[#ee3035] font-instrument text-[15px] font-normal leading-normal text-white"
                      >
                        ×
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="shrink-0 font-instrument text-[15px] font-normal leading-normal text-[#17181a]"
                      >
                        +
                      </span>
                    )}
                  </button>

                  {/* 0fr → 1fr keeps the open/close height animation in Tailwind alone */}
                  <div
                    className={cn(
                      "grid w-full transition-[grid-template-rows] duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-[8px] font-instrument text-[13px] font-normal leading-[1.6] text-[#5a5c60] lg:text-[14px] lg:leading-[1.65]">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
