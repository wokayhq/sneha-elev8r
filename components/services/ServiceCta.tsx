import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";

export function ServiceCta() {
  return (
    <section id="request" className="scroll-mt-24 bg-white pb-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="relative overflow-hidden rounded-3xl bg-brand px-8 py-16 text-center text-white lg:px-16">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-white/[0.07]"
            aria-hidden="true"
          />

          <div className="relative">
            <h2 className="mx-auto max-w-[18ch] font-display text-[clamp(28px,3.4vw,42px)] font-semibold leading-[1.1] tracking-[-0.025em]">
              Talk to a service engineer
            </h2>
            <p className="mx-auto mt-5 max-w-[48ch] text-[16.5px] leading-relaxed text-white/80">
              Tell us your building and lift type. We will come back with a response plan and a
              clear AMC quote, usually within one working day.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <LinkButton href="/contact" variant="light">
                Request service
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </LinkButton>
              <LinkButton href="https://wa.me/919123456789" variant="outlineLight">
                <MessageCircle className="h-4 w-4" strokeWidth={2} />
                WhatsApp our team
              </LinkButton>
            </div>

            <div className="mt-10 flex items-center justify-center gap-2.5 text-[14.5px] text-white/80">
              <Phone className="h-4 w-4" strokeWidth={2} />
              Lift stuck right now? Call
              <a
                href="tel:+914012345678"
                className="font-semibold text-white underline underline-offset-4"
              >
                +91 40 1234 5678
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
