import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { stats } from "@/lib/service-content";

export function ProofStats() {
  return (
    <section className="bg-wash py-20">
      <div className="mx-auto max-w-6xl px-7">
        <Eyebrow>Track record</Eyebrow>

        <dl className="mt-10 grid gap-10 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 70}>
              <div>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <CountUp
                    value={stat.value}
                    suffix={stat.suffix}
                    className="block font-display text-[38px] font-bold leading-none tracking-[-0.04em] text-ink"
                  />
                  <span className="mt-2.5 block text-[13.5px] text-ink-45">{stat.label}</span>
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
