import Image from "next/image";
import { hero, heroStats } from "@/lib/sl-series-content";
import { WRAP } from "./primitives";

/* [1] HERO + [2] STATS BAR — Figma 290:29 ("Hero", 1451×757), which SUPERSEDES
   the hero inside frame 267:11596. What changed: the H1 is now "SL Series for /
   homes & villas", the photo runs full-bleed from x=0 instead of being inset at
   x=56, the white wash holds solid far longer, the copy sits 46px lower, and the
   CTA button is switched off.

   Frame geometry, all on a 1440 content grid with the photo overhanging to 1451:
     photo box   0 → 708 vertically, 1451 wide; the photo itself is placed inside
                 it at left 11.9% / top −1.99%, sized 88.1% × 104.53%, so the
                 left ~173px of the box is empty and the image bleeds right
     vignette    811 wide (55.89% of 1451), 715 tall, solid white to 69.4% then
                 fading out — NOT a gradient that starts fading immediately
     copy        x=120, y=227, 640 wide
     stats       x=144, y=665, 1152×92 — bottom flush with the 757px frame

   The photo and wash are sized in percentages rather than pixels so the whole
   composition scales with the viewport instead of stretching out of proportion
   above 1440. `-mt` pulls the section up under the sticky <Nav> so the photo
   starts at the frame's y=0, the same trick the home hero uses. */

export function SlHero() {
  return (
    <section
      id="hero"
      aria-labelledby="sl-hero-title"
      className="relative isolate -mt-[60px] overflow-hidden bg-white lg:-mt-[66px] lg:h-[757px]"
    >
      {/* ── photo ──
          Its box stops at 708px, so it never runs behind the stats bar's lower
          half. Below lg it becomes a full-bleed backdrop instead. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full overflow-hidden lg:h-[708px]"
      >
        <Image
          src={hero.image.src}
          alt=""
          width={hero.image.width}
          height={hero.image.height}
          priority
          quality={88}
          sizes="100vw"
          className="h-full w-full max-w-none object-cover object-[68%_center] lg:absolute lg:left-[11.9%] lg:top-[-1.99%] lg:h-[104.53%] lg:w-[88.1%] lg:object-center"
        />
      </div>

      {/* ── white wash ──
          Desktop: 811/1451 of the width, opaque to 69.4% then a fast falloff.
          Mobile: a vertical wash, since the copy sits over the photo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,rgba(255,255,255,0.94)_42%,rgba(255,255,255,0.55)_66%,rgba(255,255,255,0.86)_100%)] lg:inset-y-0 lg:left-0 lg:right-auto lg:h-[715px] lg:w-[55.89%] lg:bg-[linear-gradient(90deg,#ffffff_0%,#ffffff_69.4%,rgba(255,255,255,0)_100%)]"
      />

      <div className={WRAP}>
        {/* content-stack — text-group only; the button layer is hidden in 290:29.
            To bring it back, drop a <Link href={hero.cta.href}> here and restore
            the stack's 47px gap. */}
        <div className="flex max-w-[640px] flex-col items-start pt-[104px] lg:pt-[227px]">
          {/* text-group: 12px rhythm */}
          <div className="flex flex-col items-start gap-3">
            <p className="font-instrument text-[13px] font-bold uppercase leading-normal text-[#d93a2b] lg:text-[14px]">
              {hero.eyebrow}
            </p>

            <h1
              id="sl-hero-title"
              className="font-host text-[clamp(34px,4.44vw,63.851px)] font-extrabold leading-[1.03] text-black"
            >
              {/* Figma forces the break and overlaps the two lines by 9px */}
              <span className="mb-[-0.141em] block">{hero.titleLines[0]}</span>
              <span className="block">{hero.titleLines[1]}</span>
            </h1>

            <p className="max-w-[491px] font-sans text-[16px] font-light leading-[1.6] text-[#212121] [text-wrap:pretty] lg:text-[18px]">
              {hero.lead}
            </p>
          </div>
        </div>
      </div>

      {/* ── [2] stats bar ──
          1152×92 centred, bottom flush with the section. The frame's 44px
          auto-layout padding is clipped by that fixed 92px height, so the real
          inset is 16px above and below a 60px row. */}
      <div className={`${WRAP} mt-10 pb-12 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:pb-0`}>
        <dl className="mx-auto grid max-w-[1152px] grid-cols-2 gap-x-4 gap-y-6 rounded-[22px] bg-white border border-neutral-200 px-6 py-7  sm:grid-cols-3 lg:flex lg:h-[92px] lg:items-center lg:justify-center lg:gap-0 lg:px-0 lg:py-0">
          {heroStats.map((stat, i) => (
            <div
              key={stat.label}
              className={
                // Figma applies its 50px gap between every child *including* the
                // dividers, so adjacent stats sit 101px apart — hence 50px of
                // padding a side, with the 1px × 44px 12%-ink rule on the edge.
                "flex flex-col items-center gap-[6px] text-center lg:px-[50px] " +
                (i > 0
                  ? "lg:relative lg:before:absolute lg:before:left-0 lg:before:top-1/2 lg:before:h-[44px] lg:before:w-px lg:before:-translate-y-1/2 lg:before:bg-[rgba(58,59,62,0.12)]"
                  : "")
              }
            >
              {/* dt precedes dd in the DOM; column-reverse puts the value on top */}
              <span className="flex flex-col-reverse items-center gap-[6px]">
                <dt className="font-sans text-[12px] font-medium leading-normal tracking-[0.26px] text-[#686868] lg:text-[13px]">
                  {stat.label}
                </dt>
                <dd className="whitespace-nowrap font-host text-[18px] font-bold leading-normal text-black lg:text-[22px]">
                  {stat.value}
                </dd>
              </span>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
