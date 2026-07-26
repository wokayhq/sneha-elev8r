"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { coverage } from "@/lib/service-content";

const shapes: Record<string, { d: string; pin: [number, number] }> = {
  telangana: {
    d: "M198 44 L292 66 L318 138 L286 186 L214 176 L172 118 Z",
    pin: [238, 122],
  },
  andhra: {
    d: "M286 186 L318 138 L364 190 L340 300 L272 350 L236 288 L252 214 Z",
    pin: [300, 250],
  },
  karnataka: {
    d: "M172 118 L214 176 L252 214 L236 288 L180 336 L124 268 L118 176 Z",
    pin: [178, 230],
  },
};

export function CoverageMap() {
  const [active, setActive] = useState<string>("telangana");
  const current = coverage.states.find((s) => s.id === active) ?? coverage.states[0];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={coverage.eyebrow}
              title={coverage.title}
              body={coverage.body}
            />

            <div className="mt-9 border-t border-line">
              {coverage.states.map((state) => {
                const isActive = state.id === active;
                return (
                  <button
                    key={state.id}
                    type="button"
                    onMouseEnter={() => setActive(state.id)}
                    onFocus={() => setActive(state.id)}
                    onClick={() => setActive(state.id)}
                    aria-pressed={isActive}
                    className={`w-full border-b border-line py-5 text-left transition-colors duration-200 ${
                      isActive ? "bg-brand-tint/60" : "hover:bg-wash"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4 px-4">
                      <div className="flex items-center gap-3">
                        <MapPin
                          className={`h-4 w-4 flex-none ${isActive ? "text-brand" : "text-ink-45"}`}
                          strokeWidth={2}
                        />
                        <span className="font-display text-[16px] font-semibold tracking-[-0.015em] text-ink">
                          {state.name}
                        </span>
                      </div>
                      <span className="font-display text-[13px] font-semibold text-brand">
                        {state.sites}
                      </span>
                    </div>
                    <p className="mt-2 pl-11 pr-4 text-[13.5px] leading-relaxed text-ink-45">
                      {state.cities.join(" · ")}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative rounded-3xl bg-wash p-8">
            <svg
              viewBox="0 0 420 400"
              role="img"
              aria-label={`Coverage map. Currently highlighting ${current.name}.`}
              className="h-auto w-full"
            >
              {coverage.states.map((state) => {
                const shape = shapes[state.id];
                const isActive = state.id === active;
                return (
                  <path
                    key={state.id}
                    d={shape.d}
                    className="cursor-pointer transition-colors duration-300 ease-out"
                    fill={isActive ? "#E5322B" : "#D8D9DE"}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                    onMouseEnter={() => setActive(state.id)}
                  />
                );
              })}

              {coverage.states.map((state) => {
                const [x, y] = shapes[state.id].pin;
                const isActive = state.id === active;
                return (
                  <g key={`pin-${state.id}`} className="pointer-events-none">
                    <circle
                      cx={x}
                      cy={y}
                      r={isActive ? 6 : 4}
                      fill="#FFFFFF"
                      className="[transition:r_300ms_ease-out]"
                    />
                    <text
                      x={x}
                      y={y - 16}
                      textAnchor="middle"
                      className="font-sans text-[13px] font-semibold transition-colors duration-300 ease-out"
                      fill={isActive ? "#0E0F12" : "#7C7F88"}
                    >
                      {state.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="absolute bottom-8 right-8 rounded-2xl bg-ink px-6 py-5 text-white">
              <div className="font-display text-3xl font-bold tracking-[-0.035em]">3,500+</div>
              <div className="mt-1 text-[12.5px] text-white/60">Sites under contract</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
