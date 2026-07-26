import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyUs } from "@/lib/service-content";

export function WhyUs() {
  return (
    <section className="bg-wash py-24">
      <div className="mx-auto max-w-6xl px-7">
        <SectionHeading eyebrow={whyUs.eyebrow} title={whyUs.title} body={whyUs.body} />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {whyUs.cards.map((card, i) => (
            <Reveal key={card.title} delay={(i % 3) * 90}>
              <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_18px_40px_-24px_rgba(14,15,18,0.35)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint text-brand">
                  <Icon name={card.icon} className="h-5 w-5" />
                </span>

                <h3 className="mt-6 font-display text-[17px] font-semibold tracking-[-0.015em] text-ink">
                  {card.title}
                </h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-ink-70">
                  {card.body}
                </p>

                <div className="mt-6 border-t border-line-soft pt-4 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-brand">
                  {card.stat}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
