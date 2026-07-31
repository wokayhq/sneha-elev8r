import Image from "next/image";
import { ArrowRight, MessageCircle, Wrench } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { cn, CONTAINER } from "@/lib/utils";
import { hero } from "@/lib/service-content";

export function ServiceHero() {
  return (
    <section className="relative overflow-hidden bg-white pt-28 pb-12 lg:pt-32 lg:pb-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,#f1f1f4_1px,transparent_1px),linear-gradient(to_bottom,#f1f1f4_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_20%,black,transparent)]"
        aria-hidden="true"
      />

      <div className={cn(CONTAINER, "relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16")}>
        <div>
         
          <h1
            style={{ animationDelay: "0.1s" }}
            className="mt-6 animate-hero-rise font-display text-h1 font-bold text-ink [text-wrap:balance]"
          >
            {hero.title}
            <span className="mt-1 block text-brand">{hero.titleAccent}</span>
          </h1>

          <p
            style={{ animationDelay: "0.16s" }}
            className="mt-6 max-w-[46ch] animate-hero-rise text-body-lg text-ink-70 [text-wrap:pretty]"
          >
            {hero.body}
          </p>

          <div style={{ animationDelay: "0.22s" }} className="mt-9 flex animate-hero-rise flex-wrap gap-3">
            <LinkButton
              href={hero.primaryCta.href}
              className="[&_svg]:transition-transform hover:[&_svg]:translate-x-[3px]"
            >
              {hero.primaryCta.label}
              <ArrowRight strokeWidth={2.2} />
            </LinkButton>
            <LinkButton href={hero.secondaryCta.href} variant="ghost">
              <MessageCircle strokeWidth={2} />
              {hero.secondaryCta.label}
            </LinkButton>
          </div>
        </div>

        <div className="relative animate-hero-rise" style={{ animationDelay: "0.28s" }}>
          <div className="relative aspect-[4/3.3] overflow-hidden rounded-3xl bg-wash shadow-soft ring-1 ring-inset ring-black/[0.06]">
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

          {/* floating live-status badge — grounds the image and adds hierarchy */}
          <div className="absolute -bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-soft ring-1 ring-inset ring-black/[0.06] sm:-left-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand">
              <Wrench className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="flex items-center gap-1.5 text-caption font-semibold text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                {hero.badge}
              </span>
              <span className="text-caption text-ink-45">In-house engineers · no call centre</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
