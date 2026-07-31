"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { CONTAINER } from "@/lib/utils";
import { testimonials } from "@/lib/service-content";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const item = testimonials[index];

  const go = (dir: number) => setIndex((prev) => (prev + dir + total) % total);

  return (
    <section className="bg-wash pb-24">
      <div className={CONTAINER}>
        <figure className="rounded-3xl border border-line bg-white p-10 shadow-soft lg:p-14">
          <div className="flex gap-1 text-brand" aria-label="Rated 5 out of 5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" strokeWidth={0} />
            ))}
          </div>

          <blockquote className="mt-7 max-w-[52ch] font-display text-[clamp(20px,2.4vw,27px)] font-normal leading-[1.35] tracking-[-0.02em] text-ink">
            {item.quote}
          </blockquote>

          <div className="mt-9 flex flex-wrap items-end justify-between gap-6">
            <figcaption>
              <div className="font-display text-body-lg font-semibold text-ink">{item.name}</div>
              <div className="mt-0.5 text-body-sm text-ink-70">{item.role}</div>
            </figcaption>

            <div className="flex items-center gap-3">
              <span className="mr-1 text-caption tabular-nums text-ink-45">
                {index + 1} / {total}
              </span>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
