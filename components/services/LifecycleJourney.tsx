import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { lifecycle } from "@/lib/service-content";

export function LifecycleJourney() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-7">
        <SectionHeading
          eyebrow={lifecycle.eyebrow}
          title={lifecycle.title}
          body={lifecycle.body}
          align="center"
        />

        <div className="relative mt-16">
          <div
            className="absolute left-[10%] right-[10%] top-8 hidden h-px bg-line lg:block"
            aria-hidden="true"
          />

          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {lifecycle.stages.map((stage, i) => (
              <Reveal as="li" key={stage.title} delay={i * 90} className="group relative">
                <div className="flex flex-col items-start lg:items-center lg:text-center">
                  <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-white text-brand transition-colors duration-300 group-hover:border-brand">
                    <Icon name={stage.icon} className="h-6 w-6" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink font-display text-[11px] font-semibold text-white">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-5 font-display text-[16.5px] font-semibold tracking-[-0.01em] text-ink">
                    {stage.title}
                  </h3>
                  <p className="mt-2 max-w-[30ch] text-[14px] leading-relaxed text-ink-70">
                    {stage.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
