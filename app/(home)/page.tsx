"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Lobby from "@/components/Lobby";
import Doors from "@/components/Doors";
import Nav from "@/components/Nav";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn, CONTAINER } from "@/lib/utils";
import { ArrowRight, MapPin, HardHat, Building2, ShieldCheck } from "lucide-react";
import OurRange from "@/components/home/OurRange";
import WhyUs from "@/components/home/WhyUs";
import OurServices from "@/components/home/OurServices";
import Portfolio from "@/components/home/Portfolio";
import VoicesOfTrust from "@/components/home/VoicesOfTrust";
import HomeFaq from "@/components/home/HomeFaq";
import EnquireCta from "@/components/home/EnquireCta";

/* ─────────────────────────── shared class tokens ─────────────────────────── */
// Same container the services page + footer use, so gutters and max-width match
// across the whole site.
const WRAP = CONTAINER;

/* `lm` is the shorter label Figma's mobile stat grid uses (node 219:6945) */
type HeroStat = { icon: ReactNode; n: string; s: string; l: string; lm: string };

const HERO_STATS: HeroStat[] = [
  { icon: <Building2 strokeWidth={1.6} />, n: "3,500", s: "+", l: "Live installations", lm: "Live installs" },
  { icon: <HardHat strokeWidth={1.6} />, n: "24", s: "×7", l: "Service engineers", lm: "Engineers" },
  { icon: <ShieldCheck strokeWidth={1.6} />, n: "98", s: "%", l: "AMC renewal", lm: "AMC renewal" },
  { icon: <MapPin strokeWidth={1.6} />, n: "15", s: "+", l: "Cities served", lm: "Cities served" },
];

export default function Home() {
  const [phase, setPhase] = useState("lobby"); // lobby | arming | open | done
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  /* soft two-tone elevator ding via WebAudio, no asset files. Gated on the
     Lobby's sound toggle (off by default) so nothing ever autoplays. */
  function ding() {
    if (!(window as unknown as { __elevSound?: boolean }).__elevSound) return;
    try {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctor();
      ([[830, 0], [622, 0.18]] as [number, number][]).forEach(([f, t]) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine";
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
        g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.9);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(ctx.currentTime + t);
        o.stop(ctx.currentTime + t + 1);
      });
    } catch {
      /* audio blocked, no problem */
    }
  }

  function enter(target = "") {
    const r = reduced.current;
    setPhase("arming");
    setTimeout(() => { ding(); setPhase("open"); }, r ? 50 : 700);
    setTimeout(() => {
      setPhase("done");

      if (target) {
        setTimeout(() => {
          window.location.hash = `#${target}`;
        }, 80);
      }
    }, r ? 120 : 2050);
  }

  /* The logo rides you back down: doors shut, car returns to the ground lobby.
     Scroll is reset first so the page is at the hero when you next come up. */
  function backToLobby() {
    window.scrollTo({ top: 0, behavior: "auto" });
    setPhase("lobby");
  }

  const preArrival = phase === "lobby" || phase === "arming";
  const locked = phase !== "done";

  return (
    <>
      {phase !== "done" && <Doors phase={phase} />}
      {preArrival && <Lobby onSelect={enter} fading={phase !== "lobby"} reduced={reduced.current} />}


      <div
        className={cn(
          // the ride: the page rides up as the car arrives, settling with a hint
          // of overshoot (the lift easing into the floor) — one motion with the Lobby exit
          "transition-transform [transition-duration:1600ms] [transition-timing-function:cubic-bezier(0.22,1.12,0.36,1)]",
          locked && "h-screen overflow-hidden",
          preArrival ? "translate-y-[7vh]" : "translate-y-0"
        )}
      >
        <Nav onLogoClick={backToLobby} />
        {/* ─── FLOOR G · HERO ───
            Desktop (lg+) is the approved photographic hero, untouched.
            Below lg it becomes Figma's mobile hero (node 219:6909): flat warm
            background with a soft glow instead of the cabin photo, 32px
            headline, and the four stats in a bordered card. */}
        <section id="hero" className="relative isolate -mt-20 flex flex-col overflow-hidden bg-white pb-[22px] pt-[133px] text-[#17181a] lg:min-h-[100svh] lg:pb-8 lg:pt-[104px]">

          {/* mobile-only glow (Figma 219:6910) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[50px] top-[18px] size-[200px] rounded-full bg-[radial-gradient(circle,rgba(238,48,53,0.13),rgba(238,48,53,0)_70%)] lg:hidden"
          />

          <div className="absolute inset-0 -z-10 hidden lg:block" aria-hidden="true">
            <Image
              src="/design/hero-cabin-new.png"
              alt=""
              fill
              priority
              quality={88}
              sizes="100vw"

              className="object-cover object-[64%_42%] md:object-center"
            />
            {/* white wash, matching the SL Series hero. The old cream pair
                (bg-hero-wash / -mobile) is still in the config if this needs to
                go back. Only the desktop layer is referenced now — this whole
                block is `hidden lg:block`, so the mobile variant never applied. */}
            <div className="absolute inset-0 bg-hero-wash-white" />
          </div>


          <div className={cn(WRAP, "flex flex-col px-5 sm:px-8 lg:mt-8 lg:flex-1 lg:justify-start lg:pb-6 lg:pt-11")}>
            <div className="flex max-w-[620px] flex-col gap-5 lg:block lg:gap-0">
              <div
                style={{ animationDelay: "0.04s" }}
                className="inline-flex items-center gap-1.5 self-start rounded-full bg-white py-2 pl-4 pr-4 text-[10px] font-bold uppercase tracking-normal text-[#606268] ring-1 ring-inset ring-[rgba(23,24,26,0.06)] animate-hero-rise before:h-[6px] before:w-[6px] before:shrink-0 before:rounded-full before:bg-[#d93a2b] before:content-[''] sm:text-[11px] lg:mb-6 lg:gap-2.5 lg:bg-white/75 lg:py-[7px] lg:pl-[13px] lg:text-[11.5px] lg:font-semibold lg:tracking-[0.16em] lg:text-[#5f6165] lg:shadow-[0_1px_2px_rgba(23,24,26,0.04)] lg:ring-black/[0.07] lg:backdrop-blur-[8px]"
              >

                <span>Built in Hyderabad<span> · Trusted across South India</span></span>
              </div>
              <h1
                style={{ animationDelay: "0.1s" }}
                className="font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-ink animate-hero-rise lg:text-display lg:leading-[1.04] lg:tracking-[-0.025em]"
              >
                {/* the hard breaks are the approved desktop wrap; mobile lets
                    the headline flow, as Figma's 350px column does */}
                South India’s{" "}
                <br className="hidden lg:inline" />
                <span className="text-brand">Most Trusted</span>{" "}
                <br className="hidden lg:inline" />
                Elevator Company<span className="text-brand">.</span>
              </h1>
              <p
                style={{ animationDelay: "0.16s" }}
                className="max-w-[500px] text-[13px] leading-[1.6] text-[#606268] [text-wrap:pretty] animate-hero-rise lg:mb-8 lg:mt-6 lg:text-body-lg lg:text-ink-70"
              >
                Designing, manufacturing and maintaining elevators for homes, apartments, hospitals, hotels and commercial buildings since 2017.
              </p>
              <div
                style={{ animationDelay: "0.22s" }}
                className="flex flex-col items-stretch gap-3 animate-hero-rise lg:flex-row lg:items-center lg:gap-4"
              >
                {/* brand red is #EE3035 across the Figma file (mobile hero node
                    219:6937 included) — not the older #D93A2B */}
                <Button asChild size="lg" className="h-auto w-full rounded-[10px] bg-[#ee3035] px-6 py-[14px] text-[13px] hover:bg-[#d62a2f] lg:h-12 lg:w-auto lg:px-8 lg:py-0 lg:text-[15px] [&_svg]:size-[14px] [&_svg]:transition-transform [&:hover_svg]:translate-x-[3px] lg:[&_svg]:size-auto">
                  <Link href="#cta">Get Free Site Survey <ArrowRight aria-hidden="true" /></Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-auto w-full rounded-[10px] border border-[#d1d2d6] bg-white px-6 py-[14px] text-[13px] text-[#181a1f] lg:h-12 lg:w-auto lg:border-neutral-100 lg:px-8 lg:py-0 lg:text-[15px]">
                  <Link href="#products">View Elevator Series</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className={cn(WRAP, "mt-[8px] px-5 sm:px-8 lg:mt-0")}>
            <dl
              style={{ animationDelay: "0.3s" }}
              className="grid grid-cols-2 gap-x-4 gap-y-4 rounded-[16px] bg-white p-5 ring-1 ring-inset ring-[rgba(23,24,26,0.06)] drop-shadow-[0_8px_8px_rgba(23,24,26,0.03)] animate-hero-rise lg:rounded-[24px] lg:bg-white/90 lg:px-7 lg:py-[20px] lg:shadow-[0_18px_44px_rgba(23,24,26,0.1),0_2px_6px_rgba(23,24,26,0.05)] lg:ring-black/[0.06] lg:backdrop-blur-[12px] lg:drop-shadow-none lg:grid-cols-4 lg:gap-x-0"
            >
              {HERO_STATS.map((st, i) => (
                <div
                  key={st.l}
                  className={cn(
                    "flex items-center gap-3",
                    // mobile: one hairline across both columns (Figma 219:6961)
                    // — each half bridges the 16px column gap by 8px
                    i > 1 &&
                      "relative before:absolute before:-top-2 before:h-px before:bg-[rgba(23,24,26,0.08)] lg:before:hidden",
                    i === 2 && "before:left-0 before:-right-2",
                    i === 3 && "before:-left-2 before:right-0",
                    i > 0 &&
                      "lg:relative lg:before:absolute lg:before:inset-x-auto lg:before:left-0 lg:before:top-1/2 lg:before:h-8 lg:before:w-px lg:before:-translate-y-1/2 lg:before:bg-[rgba(23,24,26,0.1)]",
                    "lg:justify-center lg:px-5"
                  )}
                >
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#fcedec] text-[#ee3035] [&_svg]:size-5 lg:size-auto lg:rounded-none lg:bg-transparent lg:text-[#d93a2b] lg:[&_svg]:size-9"
                    aria-hidden="true"
                  >
                    {st.icon}
                  </span>
                  {/* dt must precede dd in the DOM; column-reverse puts the
                      number on top where it belongs visually */}
                  <span className="flex flex-col-reverse">
                    <dt className="text-[11px] font-medium leading-tight text-[#8d8f96] lg:mt-1 lg:text-[12px] lg:text-[#6a6c70]">
                      <span className="lg:hidden">{st.lm}</span>
                      <span className="hidden lg:inline">{st.l}</span>
                    </dt>
                    <dd className="text-[20px] font-bold leading-none tracking-[-0.02em] text-[#181a1f] [font-variant-numeric:tabular-nums] lg:text-[24px] lg:text-[#17181a]">
                      {st.n}
                      {st.s}
                    </dd>
                  </span>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ─── everything below the hero is the Figma landing page (node 193:9),
                built section-for-section in components/home ─── */}
        <OurRange />
        <WhyUs />
        <OurServices />
        <Portfolio />
        <VoicesOfTrust />
        <HomeFaq />
        <EnquireCta />
      </div>
    </>
  );
}
