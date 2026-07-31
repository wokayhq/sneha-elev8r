"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow, SectionTitle, WRAP } from "./primitives";

/* FLOOR 4 · PROJECT PORTFOLIO — Figma 193:303 (1440×734).
   A filmstrip: one 709px panel plus three 147.67px strips across 1200px with
   16px gaps. Selecting a strip promotes it and collapses the previous panel.
   The widths are driven by flex-grow (709 : 147.67) rather than a hard width so
   the 400ms transition interpolates smoothly and the row still totals 1200. */

const GROW_ACTIVE = 709;
const GROW_IDLE = 147.667;

type Project = { title: string; meta: string; img: string };

const PROJECTS: Project[] = [
  {
    title: "Residential Tower — Hyderabad",
    meta: "8 VL SERIES ELEVATORS · 32 FLOORS · 2024",
    img: "/figma/proj-1.jpg",
  },
  {
    title: "Multi-Specialty Hospital — Vijayawada",
    meta: "6 RMG SERIES + 2 GOODS LIFTS · 12 FLOORS · 2024",
    img: "/figma/proj-2.jpg",
  },
  {
    title: "Corporate Office — Bangalore",
    meta: "4 RMG SERIES ELEVATORS · 15 FLOORS · 2024",
    img: "/figma/proj-3.jpg",
  },
  {
    title: "Premium Villa Project — Hyderabad",
    meta: "28 SL SERIES VILLA LIFTS · GATED COMMUNITY · 2023",
    img: "/figma/proj-4.jpg",
  },
];

export default function Portfolio() {
  const [active, setActive] = useState(0);

  return (
    <section id="projects" className="bg-white pb-12 pt-9 lg:pb-[58px] lg:pt-[44px]">
      <div className={WRAP}>
        <div className="flex flex-col gap-8 lg:gap-[42px]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="flex max-w-[720px] flex-col items-start gap-4">
              <Eyebrow floor="FLOOR 4" label="PROJECT PORTFOLIO" className="[&_p]:text-[#8e9094]" />
              <SectionTitle>Installed across South India.</SectionTitle>
            </div>
            {/* Figma sets this 420px wide in Manrope; Inter runs wider, so the
                column is widened to keep the same two-line wrap */}
            <p className="font-sans text-[14px] font-normal leading-[1.6] text-[#8a94a6] lg:w-[460px] lg:shrink-0 lg:text-[15px] lg:leading-[1.65]">
              A selection of residential, commercial, hospital and industrial installations backed
              by our own AMC service network.
            </p>
          </div>

          {/* a stack of panels on mobile (the selected one taller), the sliding
              filmstrip from lg up */}
          <div className="flex flex-col gap-4 lg:h-[500px] lg:flex-row lg:gap-[16px]">
            {PROJECTS.map((p, i) => {
              const isActive = i === active;
              return (
                <button
                  key={p.title}
                  type="button"
                  aria-label={p.title}
                  aria-pressed={isActive}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  style={{ "--grow": isActive ? GROW_ACTIVE : GROW_IDLE } as React.CSSProperties}
                  className={cn(
                    "relative block w-full overflow-hidden border border-[rgba(255,255,255,0.08)] text-left",
                    // mobile: height carries the selection; lg: flex-grow does
                    isActive ? "h-[260px]" : "h-[200px]",
                    "lg:h-full lg:w-auto lg:min-w-0 lg:basis-0 lg:[flex-grow:var(--grow)]",
                    "transition-[flex-grow,height] [transition-duration:400ms] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]",
                    !isActive && "cursor-pointer",
                  )}
                >
                  <Image
                    src={p.img}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 709px"
                    className="object-cover"
                  />
                  <span className="absolute inset-0 bg-[rgba(0,0,0,0.3)]" />

                  {/* caption + gradient live on the active panel only */}
                  <span
                    aria-hidden={!isActive}
                    className={cn(
                      "absolute inset-x-0 bottom-0 flex h-[67px] flex-col gap-[4px] bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_0%,rgba(8,12,26,0.93)_80%)] p-4 transition-opacity [transition-duration:400ms] lg:h-[142px] lg:gap-[8px] lg:p-[24px]",
                      isActive ? "opacity-100" : "pointer-events-none opacity-0",
                    )}
                  >
                    <span className="font-sans text-[15px] font-bold leading-[1.15] text-white lg:text-[22px]">
                      {p.title}
                    </span>
                    <span className="font-sans text-[11px] font-medium leading-[114.375%] tracking-[0.66px] text-[#8a94a6] lg:w-[210px]">
                      {p.meta}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
