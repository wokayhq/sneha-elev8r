import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { hero } from "@/lib/service-content";

export function ServiceHero() {
  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-10 lg:pt-28 lg:pb-12">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,#f1f1f4_1px,transparent_1px),linear-gradient(to_bottom,#f1f1f4_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_20%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-7 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="animate-hero-rise" style={{ animationDelay: "0.04s" }}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </div>

          <h1
            style={{ animationDelay: "0.1s" }}
            className="mt-6 animate-hero-rise font-display text-[clamp(38px,5vw,58px)] font-bold leading-[1.04] tracking-[-0.03em] text-ink [text-wrap:balance]"
          >
            {hero.title}
            <span className="mt-1 block text-brand">{hero.titleAccent}</span>
          </h1>

          <p
            style={{ animationDelay: "0.16s" }}
            className="mt-6 max-w-[46ch] animate-hero-rise text-[17.5px] leading-relaxed text-ink-70 [text-wrap:pretty]"
          >
            {hero.body}
          </p>

          <div
            style={{ animationDelay: "0.22s" }}
            className="mt-9 flex animate-hero-rise flex-wrap gap-3"
          >
            <LinkButton href={hero.primaryCta.href} className="[&_svg]:transition-transform hover:[&_svg]:translate-x-[3px]">
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </LinkButton>
            <LinkButton href={hero.secondaryCta.href} variant="ghost">
              <MessageCircle className="h-4 w-4" strokeWidth={2} />
              {hero.secondaryCta.label}
            </LinkButton>
          </div>
        </div>

        <div className="relative animate-hero-rise" style={{ animationDelay: "0.28s" }}>
          <div className="relative aspect-[4/3.3] overflow-hidden rounded-3xl bg-wash shadow-[0_30px_70px_-30px_rgba(14,15,18,0.4)] ring-1 ring-inset ring-black/[0.06]">
            <Image
              src="/design/service-hero.jpg"
              alt="A Sneha Elev8r engineer servicing an elevator control panel in a building lobby"
              fill
              priority
              quality={88}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[63%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/25 to-transparent" />
          </div>

          <div className="absolute left-5 top-5 flex items-center gap-2.5 rounded-xl bg-white/95 px-4 py-3 text-[12.5px] font-semibold text-ink shadow-lg backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {hero.badge}
          </div>

          <div className="absolute -bottom-6 right-5 rounded-2xl bg-ink px-6 py-5 text-white shadow-xl">
            <div className="font-display text-3xl font-bold tracking-[-0.03em]">4 hrs</div>
            <div className="mt-1 text-[12.5px] text-white/60">Average on-site response</div>
          </div>
        </div>
      </div>
    </section>
  );
}
