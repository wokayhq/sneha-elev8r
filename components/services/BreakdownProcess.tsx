import { Siren } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { process } from "@/lib/service-content";

export function BreakdownProcess() {
  return (
    <section className="bg-ink py-24 text-white">
      <div className="mx-auto max-w-6xl px-7">
        <SectionHeading
          eyebrow={process.eyebrow}
          title={process.title}
          body={process.body}
          tone="light"
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
          <ol className="relative">
            <div
              className="absolute bottom-6 left-[86px] top-3 w-px bg-white/15"
              aria-hidden="true"
            />

            {process.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90}>
                <div className="relative grid grid-cols-[70px_auto_1fr] items-start gap-x-5 pb-10 last:pb-0">
                  <div className="pt-0.5 text-right font-display text-[13px] font-semibold uppercase tracking-[0.04em] text-brand">
                    {step.time}
                  </div>

                  <div className="relative flex h-6 w-6 items-center justify-center">
                    <span className="h-2.5 w-2.5 rounded-full bg-brand ring-4 ring-brand/20" />
                  </div>

                  <div className="-mt-1">
                    <h3 className="font-display text-[17px] font-semibold tracking-[-0.015em] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[46ch] text-[14.5px] leading-relaxed text-white/60">
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={200}>
            <aside className="rounded-2xl border border-brand/40 bg-brand/10 p-8 lg:sticky lg:top-28">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
                <Siren className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 font-display text-[18px] font-semibold tracking-[-0.015em] text-white">
                {process.escalation.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-white/65">
                {process.escalation.body}
              </p>
              <a
                href="tel:+914012345678"
                className="mt-6 inline-block font-display text-[19px] font-semibold tracking-[-0.02em] text-white underline decoration-brand decoration-2 underline-offset-4"
              >
                +91 40 1234 5678
              </a>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
