import { Reveal } from "@/components/ui/Reveal";
import { CONTAINER } from "@/lib/utils";
import { trustBar } from "@/lib/service-content";

export function TrustBar() {
  return (
    <section className="bg-white pt-6 pb-12 lg:pt-10 lg:pb-16">
      <div className={CONTAINER}>
        <Reveal>
          {/* gap-px over a line-coloured background paints crisp 1px dividers in
              every grid configuration — no per-cell border bookkeeping */}
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-5">
            {trustBar.map((item, i) => (
              <div
                key={item.label}
                className={`flex flex-col-reverse items-center justify-center gap-2.5 bg-white px-4 py-8 text-center lg:py-10 ${
                  i === trustBar.length - 1 ? "max-lg:col-span-2" : ""
                }`}
              >
                {/* dt first in the DOM (label is the term); flex-col-reverse lifts
                    the number above it visually */}
                <dt className="text-eyebrow font-semibold uppercase leading-tight text-ink-70">
                  {item.label}
                </dt>
                <dd className="whitespace-nowrap font-display text-h2 font-bold leading-none text-ink [font-variant-numeric:tabular-nums]">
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
