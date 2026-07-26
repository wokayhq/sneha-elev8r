"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "../../components/Reveal";
import Logo from "../../components/Logo";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Calendar,
  Layers,
  Users,
  MapPin,
  PhoneCall,
  Factory,
  Award,
  Landmark,
  Wrench,
  Sparkles,
  Quote,
  Star,
  BadgeCheck,
  Phone,
} from "lucide-react";

/* ---------------- shared class tokens ---------------- */
const WRAP = "mx-auto w-full max-w-[clamp(1160px,90vw,1480px)] px-6";
const SEC = "relative py-[104px] max-[680px]:py-[72px]";
const GRAIN =
  "after:pointer-events-none after:absolute after:inset-0 after:z-[2] after:bg-grain after:bg-[length:180px_180px] after:opacity-[0.04] after:[mix-blend-mode:overlay] after:content-['']";
const EYEBROW =
  "inline-flex items-center gap-[9px] text-[12px] font-semibold uppercase tracking-[0.24em] text-[#e5443a] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#e5443a] before:shadow-[0_0_10px_#e5443a] before:content-['']";
const H2 =
  "text-[clamp(30px,4vw,48px)] font-bold leading-[1.06] tracking-[-0.025em] text-white [&_i]:font-medium [&_i]:text-[#e5443a]";
const SUB = "mt-[18px] text-[17px] leading-[1.7] text-white/[0.62]";
const BTN =
  "inline-flex items-center justify-center gap-[9px] rounded-xl border border-transparent px-[22px] py-[13px] text-[15px] font-semibold transition-[transform,filter,box-shadow,background-color,border-color] duration-200 [&_svg]:h-[17px] [&_svg]:w-[17px] [&_svg]:transition-transform";
const BTN_PRIMARY =
  "bg-v2-btn text-white shadow-v2-btn hover:-translate-y-0.5 hover:brightness-[1.06] hover:shadow-v2-btn-hover hover:[&_svg]:translate-x-[3px] active:translate-y-0";
const BTN_GHOST =
  "border-white/[0.14] bg-white/5 text-white backdrop-blur-[8px] hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10";
const BTN_LG = "px-[26px] py-[15px] text-[15.5px]";
const CARD_ICON =
  "flex items-center justify-center rounded-[14px] bg-[rgba(229,68,58,0.12)] text-[#e5443a] shadow-[inset_0_0_0_1px_rgba(229,68,58,0.18)] transition-[background-color,color,box-shadow] [transition-duration:250ms] group-hover:bg-[#e5443a] group-hover:text-white group-hover:shadow-[0_10px_22px_rgba(217,58,43,0.4)]";
const ACCENT_BAR =
  "before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:origin-left before:scale-x-0 before:bg-v2-accent before:transition-transform before:duration-500 before:ease-out before:content-[''] hover:before:scale-x-100";

/* ---------------- data ---------------- */
const NAV_LINKS = [
  { href: "#top", label: "Home" },
  { href: "#products", label: "Products" },
  { href: "#why", label: "Why Us" },
  { href: "#services", label: "Services" },
  { href: "#clients", label: "Clients" },
];

const HERO_STATS = [
  { icon: Calendar, value: "2017", label: "Operating Since" },
  { icon: Layers, value: "3,500", sup: "+", label: "Live AMC Sites" },
  { icon: Users, value: "In‑House", label: "Engineering & Service Team" },
  { icon: MapPin, value: "3", label: "States Served" },
  { icon: PhoneCall, value: "24/7", label: "Emergency Response" },
];

const PRODUCTS = [
  {
    num: "01",
    tag: "Compact MRL · Up to 272 kg",
    title: "SL Series — Elegant lifts for villas and existing homes",
    desc: "Engineered specifically for villas, duplexes and existing structures with space constraints. Single-phase power, 150 mm minimum pit, and a motor that fits within the hoistway make it ideal for adding a lift to an existing home.",
    link: "Explore SL Series",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=900&auto=format&fit=crop",
  },
  {
    num: "02",
    tag: "Machine-Room-Less · 4–30 Persons",
    title: "VL Series — Smart, space-efficient elevators",
    desc: "Designed for residential apartments, office buildings and mid-rise commercial. The VL Series eliminates the need for a separate machine room, reducing civil work while delivering smooth, quiet, energy-efficient performance.",
    link: "Explore VL Series",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=900&auto=format&fit=crop",
  },
  {
    num: "03",
    tag: "Gearless Drive · 4–30 Persons",
    title: "RMG Series — Performance and economy for mid-to-high-rise",
    desc: "Gearless traction with a machine room. The RMG Series combines proven traction technology with modern controls for low to high-rise residential and commercial buildings where long-term operating cost matters.",
    link: "Explore RMG Series",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=900&auto=format&fit=crop",
  },
];

const WHY = [
  { icon: Factory, title: "Manufactured in Hyderabad", desc: "Our factory at Bollaram lets us customise every installation to your civil layout and shorten lead times for South India projects." },
  { icon: Award, title: "ISO 9001:2015 Certified", desc: "Our manufacturing and service processes are certified to ISO 9001:2015, ensuring consistent quality from production through installation and inspection." },
  { icon: Users, title: "In-House Service Team", desc: "A dedicated in-house team of certified engineers and technicians across three states. No third-party AMC handover — the team that installs also services." },
  { icon: MapPin, title: "3,500+ Live AMC Sites", desc: "A growing post-installation track record since 2017. Proven response times and parts availability at scale." },
  { icon: PhoneCall, title: "24/7 Emergency Response", desc: "For AMC clients, a dedicated breakdown line with structured escalation. Same-day response in Hyderabad metro area." },
  { icon: Landmark, title: "Part of the Sneha Group", desc: "Decades of group operating history across multiple industries gives our customers institutional-grade reliability and continuity." },
];

const PARTNERS = [
  "Vasavi Group", "Raymond", "Vasmiram", "MyHome", "UrbanX", "Hallmark", "Muppa", "Kinara", "Rajapushpa",
  "Jyothi Woods", "PMR Group", "Raichandani", "Zudio", "APR Group", "Vessella Meadows", "Magna", "Sri Srinivasa", "Virchows",
];

const SERVICES = [
  { icon: Wrench, title: "Maintenance & Repair", desc: "Breakdown troubleshooting, genuine spare-parts replacement, structured response times for AMC customers." },
  { icon: Sparkles, title: "Modernisation & Upgrade", desc: "Control panel and drive upgrades, cabin refresh, safety system enhancement for elevators 10+ years old." },
];

const TESTIMONIALS = [
  {
    initials: "RP",
    name: "Verified Customer",
    meta: "Residential project · Hyderabad",
    text: "Sneha Elev8r provided excellent service from start to finish. The installation was done smoothly, with good quality materials and proper safety standards. A special appreciation to Site Engineer T. Siva Krishna—he was knowledgeable, responsive, and ensured everything was completed on time. A reliable and professional team.",
  },
  {
    initials: "PD",
    name: "Project Developer",
    meta: "Bulk-order client · Telangana",
    text: "We’ve worked with Sneha Elev8r across multiple residential towers. Response time on AMC calls is consistent, and their factory’s ability to customise to our civil drawings has saved time on every project we’ve handed over.",
  },
];

export default function V2Home() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-[#0a0a0c] font-sans text-[#f4f4f5]">
      {/* ---------------- NAV ---------------- */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-[background-color,border-color] [transition-duration:350ms]",
          solid ? "border-b border-white/[0.08] bg-[rgba(10,10,12,0.82)] backdrop-blur-[16px]" : "border-b border-transparent"
        )}
      >
        <nav aria-label="Main" className="mx-auto flex max-w-[1600px] items-center gap-7 px-[clamp(24px,4vw,56px)] py-[18px]">
          <Link href="#top" className="flex items-center gap-[11px]">
            <Logo size={34} />
            <span className="text-[17px] font-extrabold leading-none tracking-[0.12em] text-[#e5443a]">
              SNEHA
              <span className="mt-[3px] block text-[11px] font-semibold tracking-[0.26em] text-white/[0.62]">ELEV8R</span>
            </span>
          </Link>
          <div className="mx-auto flex gap-[30px] max-[860px]:hidden">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="relative py-1 text-[15px] font-medium text-white/80 transition-colors hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[#e5443a] after:transition-[width] after:[transition-duration:250ms] hover:after:w-full"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <Link href="#cta" className={cn(BTN, BTN_PRIMARY, "px-[18px] py-2.5 text-[14px]")}>
            Enquire Now
          </Link>
        </nav>
      </header>

      {/* ---------------- HERO ---------------- */}
      <section className={cn("relative z-[2] isolate -mt-[74px] flex min-h-[100svh] flex-col justify-center overflow-visible bg-[#0a0a0c] pb-24 pt-[92px]", GRAIN)}>
        <div className="absolute inset-0 -z-[2] overflow-hidden" aria-hidden="true">
          <Image
            src="/hero.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="origin-[65%_50%] translate-x-[12%] scale-[0.82] object-cover object-[30%_center]"
          />
        </div>
        <div className="absolute inset-0 -z-[1] bg-v2-hero-shade" aria-hidden="true" />

        <div className={cn(WRAP, "relative z-[1]")}>
          <div className="mb-[26px] inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-white/5 py-2 pl-[15px] pr-[18px] text-[11.5px] uppercase tracking-[0.2em] text-white/85 backdrop-blur-[10px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#e5443a] before:shadow-[0_0_10px_#e5443a] before:content-['']">
            Built in Hyderabad · Trusted across South India
          </div>
          <h1 className="max-w-[15ch] text-[clamp(40px,5.4vw,76px)] font-bold leading-none tracking-[-0.03em] text-white [&_span]:text-[#e5443a]">
            Elevators that last. <span>Service that shows up.</span>
          </h1>
          <p className="mb-[34px] mt-[26px] max-w-[600px] text-[17.5px] leading-[1.72] text-white/[0.74]">
            We design, build, install and maintain residential, commercial, hospital and industrial elevators across
            Telangana, Andhra Pradesh and Karnataka — with 3,500+ live sites backed by our own in-house service network.
          </p>
          <div className="flex flex-wrap gap-[14px]">
            <Link href="#cta" className={cn(BTN, BTN_PRIMARY, BTN_LG)}>
              Book a Free Site Survey
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="#products" className={cn(BTN, BTN_GHOST, BTN_LG)}>
              Compare Our Series
            </Link>
          </div>
        </div>

        <div className={cn(WRAP, "absolute inset-x-0 bottom-0 z-[3] translate-y-1/2")}>
          <div className="grid grid-cols-5 rounded-[20px] border border-black/[0.06] bg-white px-2 py-6 shadow-v2-stats max-[1080px]:grid-cols-3 max-[1080px]:gap-y-[22px] max-[680px]:grid-cols-2">
            {HERO_STATS.map((s) => (
              <div key={s.label} className="flex items-center justify-center gap-[14px] border-r border-black/10 px-4 py-1 last:border-r-0">
                <s.icon strokeWidth={1.5} aria-hidden="true" className="h-[30px] w-[30px] shrink-0 text-[#e5443a]" />
                <span className="flex flex-col items-start">
                  <b className="text-[clamp(20px,1.7vw,26px)] font-extrabold leading-none tracking-[-0.01em] text-[#141418] [&_em]:not-italic [&_em]:text-[#e5443a]">
                    {s.value}
                    {s.sup && <em>{s.sup}</em>}
                  </b>
                  <span className="mt-[5px] text-[12.5px] text-black/55">{s.label}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PRODUCTS · Our Range ---------------- */}
      <section id="products" className="relative z-[1] border-t border-white/[0.08] bg-[#0e0e11] pb-[104px] pt-[132px] max-[680px]:pb-[72px]">
        <div className={WRAP}>
          <Reveal className="relative z-[1] mx-auto mb-[60px] max-w-[720px] text-center">
            <div className={EYEBROW}>Our Range</div>
            <h2 className={cn(H2, "mt-[18px]")}>
              Built for homes, offices, hospitals and <i>industry</i>
            </h2>
            <p className={SUB}>
              Three product series cover residential through high-rise commercial. Every installation is
              custom-engineered to the building’s civil layout, usage pattern and power conditions. All three series run
              on energy-efficient gearless drives.
            </p>
          </Reveal>
          <div className="grid grid-cols-3 gap-[22px] max-[1080px]:grid-cols-2 max-[680px]:grid-cols-1">
            {PRODUCTS.map((p, i) => (
              <Reveal
                key={p.num}
                delay={i * 90}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#141417] hover:[translate:0_-6px] hover:border-[rgba(229,68,58,0.3)] hover:shadow-v2-card",
                  ACCENT_BAR
                )}
              >
                <div className="relative h-[210px] overflow-hidden after:absolute after:inset-0 after:bg-v2-img-fade after:content-['']">
                  <Image
                    src={p.img}
                    alt=""
                    fill
                    sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw"
                    className="object-cover transition-transform [transition-duration:600ms] ease-out group-hover:scale-[1.06]"
                  />
                  <span className="absolute right-[18px] top-[14px] z-[2] text-[34px] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.4px_rgba(255,255,255,0.35)]" aria-hidden="true">
                    {p.num}
                  </span>
                  <span className="absolute bottom-[14px] left-4 z-[2] rounded-full border border-white/[0.14] bg-black/40 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-white/85 backdrop-blur-[6px]">
                    {p.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-[26px] pb-7 pt-[26px]">
                  <h3 className="mb-3 text-[20px] font-bold tracking-[-0.01em] text-white">{p.title}</h3>
                  <p className="flex-1 text-[14.5px] leading-[1.65] text-white/[0.62]">{p.desc}</p>
                  <span className="mt-[22px] inline-flex items-center gap-2 text-[14px] font-semibold tracking-[0.01em] text-[#e5443a] [&>svg]:h-4 [&>svg]:w-4 [&>svg]:transition-transform group-hover:[&>svg]:translate-x-1">
                    {p.link}
                    <ArrowRight aria-hidden="true" />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- WHY US ---------------- */}
      <section id="why" className={cn(SEC, "border-t border-white/[0.08] bg-[#0a0a0c]")}>
        <div className={WRAP}>
          <Reveal className="relative z-[1] mx-auto mb-[60px] max-w-[720px] text-center">
            <div className={EYEBROW}>Why Sneha Elev8r</div>
            <h2 className={cn(H2, "mt-[18px]")}>
              Manufacturing, installation and service in <i>one team</i>
            </h2>
            <p className={SUB}>Five practical advantages that builders, developers and homeowners tell us matter most.</p>
          </Reveal>
          <div className="grid grid-cols-3 gap-5 max-[1080px]:grid-cols-2 max-[680px]:grid-cols-1">
            {WHY.map((w, i) => (
              <Reveal
                key={w.title}
                delay={(i % 3) * 90}
                className="group relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-v2-card px-[26px] py-[30px] hover:[translate:0_-5px] hover:border-[rgba(229,68,58,0.28)] hover:shadow-v2-card-sm"
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className={cn(CARD_ICON, "h-12 w-12 [&_svg]:h-[21px] [&_svg]:w-[21px]")}>
                    <w.icon strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <span className="text-[40px] font-extrabold leading-[0.9] text-transparent [-webkit-text-stroke:1.3px_rgba(229,68,58,0.24)]" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mb-[9px] text-[18px] font-bold tracking-[-0.01em] text-white">{w.title}</h3>
                <p className="text-[14px] leading-[1.62] text-white/[0.62]">{w.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- TRUSTED PARTNERS ---------------- */}
      <section id="clients" className={cn("relative border-t border-white/[0.08] bg-[#0e0e11] py-[84px] text-center", GRAIN)}>
        <div className={WRAP}>
          <div className={cn(EYEBROW, "justify-center")}>Trusted Partners</div>
          <h2 className="mb-11 mt-[18px] text-[clamp(26px,3vw,38px)] font-bold tracking-[-0.02em] text-white">
            Clients we’ve worked with
          </h2>
        </div>
        <div className="group relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-hidden="true">
          <div className="flex w-max animate-marquee-slow gap-[14px] group-hover:[animation-play-state:paused]">
            {[...PARTNERS, ...PARTNERS].map((name, i) => (
              <span key={i} className="shrink-0 whitespace-nowrap rounded-full border border-white/[0.08] bg-[#141417] px-6 py-3 text-[15px] font-semibold tracking-[0.02em] text-white/80">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SERVICES · Beyond Installation ---------------- */}
      <section id="services" className={cn(SEC, "border-t border-white/[0.08] bg-[#0a0a0c]")}>
        <div className={WRAP}>
          <Reveal className="relative z-[1] mx-auto mb-[60px] max-w-[720px] text-center">
            <div className={EYEBROW}>Beyond Installation</div>
            <h2 className={cn(H2, "mt-[18px]")}>
              Service that keeps you <i>moving</i>
            </h2>
            <p className={SUB}>
              From preventive maintenance to emergency repairs, our service network covers every stage of an elevator’s
              operating life.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-[22px] max-[860px]:grid-cols-1">
            {SERVICES.map((s) => (
              <Reveal
                key={s.title}
                className={cn(
                  "group relative flex flex-col gap-4 overflow-hidden rounded-[22px] border border-white/[0.08] bg-v2-card px-[34px] py-[38px] hover:[translate:0_-6px] hover:border-[rgba(229,68,58,0.28)] hover:shadow-v2-card",
                  ACCENT_BAR
                )}
              >
                <div className={cn(CARD_ICON, "h-[54px] w-[54px] [&_svg]:h-6 [&_svg]:w-6")}>
                  <s.icon strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="text-[22px] font-bold tracking-[-0.01em] text-white">{s.title}</h3>
                <p className="text-[15px] leading-[1.65] text-white/[0.62]">{s.desc}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex justify-center">
            <Link href="#services" className={cn(BTN, BTN_GHOST, BTN_LG)}>
              See All Services
              <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------- TESTIMONIALS · Voices of Trust ---------------- */}
      <section className={cn(SEC, "border-t border-white/[0.08] bg-[#0e0e11]")}>
        <div className={WRAP}>
          <Reveal className="relative z-[1] mx-auto mb-[60px] max-w-[720px] text-center">
            <div className={EYEBROW}>Voices of Trust</div>
            <h2 className={cn(H2, "mt-[18px]")}>
              What our <i>customers</i> say
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-[22px] max-[860px]:grid-cols-1">
            {TESTIMONIALS.map((t) => (
              <Reveal
                key={t.initials}
                className="flex flex-col rounded-[22px] border border-white/[0.08] bg-[#141417] p-[34px] hover:[translate:0_-4px] hover:border-white/[0.14] hover:shadow-v2-quote"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[#e5443a] [&_svg]:h-[30px] [&_svg]:w-[30px] [&_svg]:fill-current" aria-hidden="true">
                    <Quote />
                  </span>
                  <span className="flex gap-[3px] text-[#e5443a] [&_svg]:h-[15px] [&_svg]:w-[15px] [&_svg]:fill-current" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} strokeWidth={1.5} />
                    ))}
                  </span>
                </div>
                <blockquote className="flex-1 text-[18px] font-medium italic leading-[1.58] text-white">{t.text}</blockquote>
                <div className="mt-[26px] flex items-center gap-[13px]">
                  <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[rgba(229,68,58,0.14)] text-[15px] font-bold text-[#e5443a] shadow-v2-avatar" aria-hidden="true">
                    {t.initials}
                  </span>
                  <span>
                    <span className="flex items-center gap-1.5 text-[15px] font-semibold text-white [&_svg]:h-4 [&_svg]:w-4 [&_svg]:text-[#e5443a]">
                      {t.name}
                      <BadgeCheck strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="mt-[3px] block text-[13px] text-white/[0.62]">{t.meta}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section id="cta" className={cn("relative overflow-hidden bg-v2-cta pb-[128px] pt-[104px] text-center", GRAIN)}>
        <Reveal className={cn(WRAP, "relative z-[1] mx-auto max-w-[720px]")}>
          <h2 className="text-[clamp(34px,4.8vw,60px)] font-bold leading-[1.03] tracking-[-0.025em] text-white [&_span]:text-[#ff5a45]">
            Let’s find the right lift for <span>your building</span>
          </h2>
          <p className="mx-auto mb-9 mt-[22px] max-w-[560px] text-[17px] leading-[1.7] text-[rgba(255,236,230,0.7)]">
            A 30-minute site survey gives you a costed proposal, a delivery timeline, and a clear picture of what your
            civil and electrical work needs to look like.
          </p>
          <div className="flex flex-wrap justify-center gap-[14px]">
            <Link href="#cta" className={cn(BTN, BTN_PRIMARY, BTN_LG)}>
              Book a Site Survey
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="tel:+919100812345" className={cn(BTN, BTN_GHOST, BTN_LG)}>
              <Phone aria-hidden="true" />
              Call us
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="relative overflow-hidden bg-[#0d0d0f] pt-10 text-white/[0.62]">
        <div className={WRAP}>
          <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr] gap-10 pb-2 max-[860px]:grid-cols-2">
            <div className="max-w-[340px] max-[860px]:col-span-full">
              <div className="mb-[18px] flex items-center gap-2.5 text-[16px] font-extrabold tracking-[0.1em] text-white">
                <Logo size={28} />
                <span>
                  SNEHA <b className="text-[#e5443a]">ELEV8R</b>
                </span>
              </div>
              <p className="text-[14px] leading-[1.65] text-white/55">
                Engineered in Hyderabad. Installed across South India. A flagship brand of the Sneha Group.
              </p>
            </div>
            <FootCol title="Products" links={[["#products", "SL Series"], ["#products", "VL Series"], ["#products", "RMG Series"], ["#products", "Compare All"]]} />
            <FootCol title="Company" links={[["#why", "Why Sneha Elev8r"], ["#services", "Services & AMC"], ["#clients", "Projects"], ["#cta", "Enquire now"]]} />
            <div className="[&_a]:block [&_a]:py-1.5 [&_a]:text-[14.5px] [&_a]:text-white/[0.82] [&_a]:transition-[color,translate] [&_a]:duration-200 hover:[&_a]:text-white hover:[&_a]:[translate:3px_0]">
              <h5 className="mb-3.5 text-[11px] uppercase tracking-[0.2em] text-white/50">Reach Us</h5>
              <Link href="tel:+919100812345">+91 91008 12345</Link>
              <Link href="mailto:enquiries@snehaelev8r.com">enquiries@snehaelev8r.com</Link>
              <span className="block py-1.5 text-[14.5px] text-white/[0.82]">Kondapur, Hyderabad — 500084</span>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] py-[22px] text-[12px] tracking-[0.04em] text-white/50">
            <span>© 2026 Sneha Elevators LLP. All rights reserved.</span>
            <span>GSTIN (Telangana): [TO BE SUPPLIED]</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FootCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h5 className="mb-3.5 text-[11px] uppercase tracking-[0.2em] text-white/50">{title}</h5>
      {links.map(([href, label]) => (
        <Link
          key={label}
          href={href}
          className="block py-1.5 text-[14.5px] text-white/[0.82] transition-[color,translate] duration-200 hover:text-white hover:[translate:3px_0]"
        >
          {label}
        </Link>
      ))}
    </div>
  );
}
