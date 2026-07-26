import { Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/lib/service-content";

export function ServiceFaq() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-7">
        <SectionHeading
          eyebrow="Common questions"
          title="Before you call us"
          align="center"
        />

        <div className="mt-14 border-t border-line">
          {faqs.map((faq, i) => (
            <Reveal key={faq.q} delay={i * 60}>
              <details className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-display text-[16.5px] font-medium tracking-[-0.01em] text-ink transition-colors group-open:text-brand [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <Plus
                    className="mt-1 h-4 w-4 flex-none text-ink-45 transition-transform duration-300 group-open:rotate-45 group-open:text-brand"
                    strokeWidth={2.2}
                  />
                </summary>
                <p className="max-w-[62ch] pb-7 pr-10 text-[15px] leading-relaxed text-ink-70">
                  {faq.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
