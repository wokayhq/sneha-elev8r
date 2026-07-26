import { Reveal } from "@/components/ui/Reveal";
import { trustBar } from "@/lib/service-content";

export function TrustBar() {
  return (
    <section className="bg-white pt-6 pb-12 lg:pt-10 lg:pb-16">
      <div className="mx-auto max-w-6xl px-7">
        <Reveal>
          {/* gap-px over a line-coloured background paints crisp 1px dividers in
              every grid configuration — no per-cell border bookkeeping */}
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line shadow-[0_24px_60px_-34px_rgba(14,15,18,0.4)] lg:grid-cols-5">
            {trustBar.map((item, i) => (
              <div
                key={item.label}
                className={`flex flex-col-reverse items-center justify-center gap-2.5 bg-white px-4 py-8 text-center lg:py-10 ${
                  i === trustBar.length - 1 ? "max-lg:col-span-2" : ""
                }`}
              >
                {/* dt first in the DOM (label is the term); flex-col-reverse lifts
                    the number above it visually */}
                <dt className="text-[11.5px] font-semibold uppercase leading-tight tracking-[0.14em] text-ink-45">
                  {item.label}
                </dt>
                <dd className="whitespace-nowrap font-display text-[clamp(27px,2.9vw,38px)] font-bold leading-none tracking-[-0.03em] text-ink [font-variant-numeric:tabular-nums]">
                  {item.value}
                  {item.accent ? <span className="text-brand">{item.accent}</span> : null}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
