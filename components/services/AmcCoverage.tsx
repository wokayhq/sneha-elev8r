import { ArrowRight, Check, Minus } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn, CONTAINER } from "@/lib/utils";
import { amc } from "@/lib/service-content";

export function AmcCoverage() {
  return (
    <section className="bg-white py-24">
      <div className={cn(CONTAINER, "grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16")}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={amc.eyebrow} title={amc.title} body={amc.body} />

          <LinkButton href="#request" variant="ghost" className="mt-8">
            See AMC plans
            <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
          </LinkButton>

          <div className="mt-10 rounded-2xl border border-line bg-wash p-6">
            <div className="text-caption font-semibold uppercase tracking-[0.12em] text-ink-70">
              Not covered
            </div>
            <ul className="mt-4 space-y-3">
              {amc.notIncluded.map((item) => (
                <li key={item} className="flex gap-3 text-body-sm text-ink-70">
                  <Minus className="mt-1 h-3.5 w-3.5 flex-none text-ink-45" strokeWidth={2.4} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line-soft bg-line-soft sm:grid-cols-2">
          {amc.included.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 2) * 80} className="bg-white">
              <div className="h-full bg-white p-7">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <h3 className="font-display text-h4 font-semibold leading-snug text-ink">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 pl-8 text-body-sm text-ink-70">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
