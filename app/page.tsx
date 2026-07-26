"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Lobby from "../components/Lobby";
import Doors from "../components/Doors";
import Nav from "../components/Nav";
import Reveal from "../components/Reveal";
import { InstallArt, MaintainArt, ModernArt } from "../components/ServiceArt";
import Footer from "../components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Home as HomeIcon,
  Building,
  Sun,
  Weight,
  Award,
  Users,
  MapPin,
  PhoneCall,
  Landmark,
  Factory,
  HardHat,
  Wrench,
  Sparkles,
  Check,
  ChevronDown,
  Building2,
  ShieldCheck,
} from "lucide-react";

/* ─────────────────────────── shared class tokens ─────────────────────────── */
const WRAP = "mx-auto w-[min(1200px,100%-48px)]";
const FLOOR_TAG =
  "inline-flex items-center gap-2 rounded-full border border-[rgba(23,24,26,0.06)] bg-white py-2 pl-[14px] pr-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6a6c70] shadow-[0_10px_28px_rgba(23,24,26,0.09)] before:text-[8px] before:leading-none before:text-[#d93a2b] before:content-['▲']";

function SectionHead({
  tag,
  title,
  sub,
  headClass,
  titleClass,
  subClass,
}: {
  tag: ReactNode;
  title: ReactNode;
  sub: ReactNode;
  headClass?: string;
  titleClass?: string;
  subClass?: string;
}) {
  return (
    <Reveal className={cn("mx-auto mb-12 flex max-w-[780px] flex-col items-center gap-[18px] text-center", headClass)}>
      <span className={FLOOR_TAG}>{tag}</span>
      <div className="flex flex-col items-center gap-[6px]">
        <h2 className={cn("text-[clamp(30px,3.6vw,44px)] font-bold leading-[1.06] tracking-[-0.02em] text-[#17181a]", titleClass)}>
          {title}
        </h2>
        <p className={cn("max-w-[640px] text-[16px] leading-[1.65] text-[#5a5c60]", subClass)}>{sub}</p>
      </div>
    </Reveal>
  );
}

/* ─────────────────────────── data ─────────────────────────── */
const PARTNERS: { name: string; src: string }[] = [
  { name: "Vasavi Group", src: "/partners/vasavi.png" },
  { name: "Raymond", src: "/partners/raymond.png" },
  { name: "Vasmiram", src: "/partners/vasmiram.png" },
  { name: "My Home", src: "/partners/myhome.png" },
  { name: "UrbanX", src: "/partners/urbanx.png" },
  { name: "Hallmark", src: "/partners/hallmark.png" },
  { name: "Muppa", src: "/partners/muppa.png" },
  { name: "Kinara", src: "/partners/kinara.png" },
  { name: "Rajapushpa", src: "/partners/rajapushpa.png" },
  { name: "Jyothi Woods", src: "/partners/jyothiwoods.png" },
  { name: "PMR Group", src: "/partners/pmrgroup.png" },
  { name: "Raichandani", src: "/partners/raichandani.png" },
  { name: "Zudio", src: "/partners/zudio.png" },
  { name: "Speed", src: "/partners/speed.png" },
  { name: "APR Group", src: "/partners/apr-group.png" },
  { name: "Vessella Meadows", src: "/partners/Vessella_Meadows.png" },
  { name: "Sakat", src: "/partners/sakat.png" },
  { name: "Magna", src: "/partners/magna.png" },
  { name: "Sri Srinivasa", src: "/partners/srisrinivasa.png" },
  { name: "Virchows", src: "/partners/virchows.png" },
  { name: "ATZ", src: "/partners/atz.png" },
  { name: "Raghavendra", src: "/partners/raghavendra.png" },
  { name: "Kala", src: "/partners/kala.png" },
];

type HeroStat = { icon: ReactNode; n: string; s: string; l: string };

const HERO_STATS: HeroStat[] = [
  { icon: <Building2 strokeWidth={1.6} />, n: "3,500", s: "+", l: "Live installations" },
  { icon: <HardHat strokeWidth={1.6} />, n: "24", s: "×7", l: "Service engineers" },
  { icon: <ShieldCheck strokeWidth={1.6} />, n: "98", s: "%", l: "AMC renewal" },
  { icon: <MapPin strokeWidth={1.6} />, n: "15", s: "+", l: "Cities served" },
];

type Product = {
  code: string; sub: string; badge: string; title: string;
  specs: [string, string][]; icon: ReactNode; img: string; featured?: boolean;
};
const PRODUCTS: Product[] = [
  {
    code: "SL Series", sub: "Home & villa elevator", badge: "For homes & villas",
    title: "Elegant lifts for villas and existing homes",
    specs: [["Drive", "Compact MRL"], ["Capacity", "Up to 272 kg"], ["Best for", "Villas & duplexes"]],
    icon: <HomeIcon strokeWidth={1.9} />, img: "/design/prod-sl.png",
  },
  {
    code: "VL Series", sub: "Residential elevator", badge: "For residential apartments",
    title: "Smart, space-efficient elevators",
    specs: [["Drive", "Machine-Room-Less"], ["Capacity", "4–30 persons"], ["Best for", "Apartments & offices"]],
    icon: <HomeIcon strokeWidth={1.9} />, img: "/design/prod-vl.png",
  },
  {
    code: "RMG Series", sub: "Highrise elevator", badge: "For highrise places",
    title: "Performance and economy for mid-to-high-rise",
    specs: [["Drive", "Gearless traction"], ["Capacity", "4–30 persons"], ["Best for", "Mid to high-rise"]],
    icon: <HomeIcon strokeWidth={1.9} />, img: "/design/prod-rmg.png", featured: true,
  },
];
const SPEC_ICONS = [Sun, Weight, Building];

type Advantage = { icon: ReactNode; title: string; desc: string };
const WHY: Advantage[] = [
  { icon: <Award strokeWidth={1.8} />, title: "ISO 9001:2015 Certified", desc: "Our manufacturing and service processes are certified to ISO 9001:2015, ensuring consistent quality from production through installation and inspection." },
  { icon: <Users strokeWidth={1.8} />, title: "In-House Service Team", desc: "A dedicated in-house team of certified engineers and technicians across three states. No third-party AMC handover — the team that installs also services." },
  { icon: <MapPin strokeWidth={1.8} />, title: "3,500+ Live AMC Sites", desc: "A growing post-installation track record since 2017. Proven response times and parts availability at scale." },
  { icon: <PhoneCall strokeWidth={1.8} />, title: "24/7 Emergency Response", desc: "For AMC clients, a dedicated breakdown line with structured escalation. Same-day response in Hyderabad metro area." },
  { icon: <Landmark strokeWidth={1.8} />, title: "Part of the Sneha Group", desc: "Decades of group operating history across multiple industries gives our customers institutional-grade reliability and continuity." },
  { icon: <Factory strokeWidth={1.8} />, title: "Manufactured in Hyderabad", desc: "Our factory at Bollaram lets us customise every installation to your civil layout and shorten lead times for South India projects." },
];

type Service = { icon: ReactNode; art: ReactNode; title: string; desc: string; points: string[] };
const SERVICES: Service[] = [
  { icon: <HardHat strokeWidth={1.8} />, art: <InstallArt />, title: "New Installation", desc: "End-to-end installation of new elevators from our manufacturing facility. Site survey, civil verification, electrical coordination, commissioning, and handover.", points: ["Free site survey and proposal", "Civil drawing verification", "Commissioning and BIS handover", "3 months of free service"] },
  { icon: <Wrench strokeWidth={1.8} />, art: <MaintainArt />, title: "Maintenance & Repair", desc: "Quick, efficient repair to restore elevator operation. Available for AMC customers and as standalone callouts.", points: ["Breakdown troubleshooting", "Genuine spare-parts replacement", "Rapid response by trained technicians", "Transparent labour and parts pricing"] },
  { icon: <Sparkles strokeWidth={1.8} />, art: <ModernArt />, title: "Modernisation & Upgrades", desc: "Upgrade ageing elevators with modern technology for better performance, safety and energy efficiency. Suitable for elevators 10+ years old.", points: ["Control panel and VVVF drive upgrades", "Cabin and interior refresh", "Safety system enhancement", "Manual-to-automatic conversion"] },
];

type Project = { title: string; meta: string; img: string };
const PROJECTS_PORTFOLIO: Project[] = [
  { title: "Residential Tower — Hyderabad", meta: "8 VL SERIES ELEVATORS · 32 FLOORS · 2024", img: "/design/proj-1.png" },
  { title: "Multi-Specialty Hospital — Vijayawada", meta: "6 RMG SERIES + 2 GOODS LIFTS · 12 FLOORS · 2024", img: "/design/proj-2.png" },
  { title: "Corporate Office — Bangalore", meta: "4 RMG SERIES ELEVATORS · 15 FLOORS · 2024", img: "/design/proj-3.png" },
  { title: "Premium Villa Project — Hyderabad", meta: "28 SL SERIES VILLA LIFTS · GATED COMMUNITY · 2023", img: "/design/proj-4.png" },
];

type Metric = { value: string; label: string; tag: string; tone: "pink1" | "pink2" | "pink3" | "red" };
const METRICS: Metric[] = [
  { value: "3,500+", label: "Live AMC sites", tag: "and growing", tone: "pink1" },
  { value: "2017", label: "Operating since", tag: "family-run", tone: "pink2" },
  { value: "3", label: "States served", tag: "AP · TG · KA", tone: "pink3" },
  { value: "100%", label: "Built in-house", tag: "Own factory", tone: "red" },
];
const METRIC_BG: Record<Metric["tone"], string> = {
  pink1: "bg-[#fbe4e1]", pink2: "bg-[#fdeeec]", pink3: "bg-[#fff0ed]", red: "bg-[#d93a2b] text-white",
};

type Testimonial = { initials: string; name: string; meta: string; rating: string; text: string };
const TESTIMONIALS: Testimonial[] = [
  { initials: "PD", name: "Project Developer", meta: "Bulk-order client · Telangana", rating: "5.0 ★", text: "We’ve worked with Sneha Elev8r across multiple residential towers. Response times on AMC calls stay consistent, and the factory customises to our civil drawings — saving time on every project." },
  { initials: "HO", name: "Homeowner", meta: "Verified install · Hyderabad", rating: "5.0 ★", text: "Excellent service from start to finish. The installation was smooth, with quality materials and proper safety standards. Special appreciation to Site Engineer T. Siva Krishna — knowledgeable, responsive, and on time." },
];

type Faq = { q: string; a: string };
const FAQS: Faq[] = [
  { q: "How long does a new elevator installation take?", a: "From order confirmation to commissioning, a typical residential VL Series installation takes 8–12 weeks. SL Series villa installations are usually 6–8 weeks. RMG Series and larger commercial installations can take 10–16 weeks depending on the number of elevators and civil readiness." },
  { q: "What does an Annual Maintenance Contract include?", a: "Our Standard AMC includes monthly preventive maintenance visits, basic repair labour, safety-compliance checks, and priority breakdown response. Our Comprehensive AMC additionally includes most common spare parts and a guaranteed response-time SLA. Both tiers are available for SL, VL and RMG Series elevators, and we also service most other manufacturers’ elevators." },
  { q: "Which series should I choose for my project?", a: "It depends on three things: your building height, your space constraints, and your power supply. SL Series is purpose-built for villas, duplexes and existing homes. VL Series is best for residential apartments and low- to high-rise commercial buildings without space for a separate machine room. RMG Series suits buildings where a machine room is available and consistent operation under heavy daily usage is critical." },
  { q: "Do you handle civil work for the elevator shaft?", a: "We don’t do civil construction directly, but we provide detailed civil drawings and specifications to your contractor, and our site engineers verify the civil work before installation begins. We can also recommend trusted civil contractors in Hyderabad, Bangalore, Vijayawada and Visakhapatnam." },
  { q: "What warranty do you provide?", a: "All new Sneha Elev8r elevators come with a standard 12-month warranty from the date of commissioning, covering manufacturing defects in equipment we supply. The warranty is transferable to subsequent owners with prior notice. Extended warranty options are available as part of the Comprehensive AMC." },
  { q: "Do you service elevators not installed by Sneha Elev8r?", a: "Yes. Our technicians are trained to service most major elevator brands — Otis, Kone, Schindler, ThyssenKrupp, Mitsubishi, and many regional manufacturers. We do an initial system evaluation and offer an appropriate AMC contract, and we stock multi-brand-compatible parts at our Hyderabad warehouse." },
];

/* card hover shadow + border helpers reused across sections */

export default function Home() {
  const [phase, setPhase] = useState("lobby"); // lobby | arming | open | done
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0); // single-open accordion
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  /* soft two-tone elevator ding via WebAudio, no asset files */
  function ding() {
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

  const preArrival = phase === "lobby" || phase === "arming";
  const locked = phase !== "done";

  return (
    <>
      {phase !== "done" && <Doors phase={phase} />}
      {preArrival && <Lobby onSelect={enter} fading={phase !== "lobby"} reduced={reduced.current} />}

   
      <div
        className={cn(
          "transition-transform [transition-duration:1600ms] [transition-timing-function:var(--ease-out)]",
          locked && "h-screen overflow-hidden",
          preArrival ? "translate-y-[7vh]" : "translate-y-0"
        )}
      >
        <Nav />
        {/* ─── FLOOR G · HERO ─── */}
        <section id="hero" className="relative isolate -mt-20 flex min-h-[100svh] flex-col overflow-hidden bg-[#f3ede3] pt-[104px] pb-6 text-[#17181a] sm:pb-8">

          <div className="absolute inset-0 -z-10" aria-hidden="true">
            <Image
              src="/design/hero-cabin-new.png"
              alt=""
              fill
              priority
              quality={88}
              sizes="100vw"
              
              className="object-cover object-[64%_42%] md:object-center"
            />
            <div className="absolute inset-0 bg-hero-wash-mobile md:bg-hero-wash" />
          </div>

        
          <div className={cn(WRAP, "flex flex-1 flex-col justify-start pb-6 lg:pt-11 mt-8")}>
            <div className="max-w-[620px]">
              <div
                style={{ animationDelay: "0.04s" }}
                className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-white/75 py-[7px] pl-[13px] pr-4 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#5f6165] shadow-[0_1px_2px_rgba(23,24,26,0.04)] ring-1 ring-inset ring-black/[0.07] backdrop-blur-[8px] animate-hero-rise before:h-[6px] before:w-[6px] before:shrink-0 before:rounded-full before:bg-[#d93a2b] before:content-['']"
              >
             
                <span>Built in Hyderabad<span className="hidden sm:inline"> · Trusted across South India</span></span>
              </div>
              <h1
                style={{ animationDelay: "0.1s" }}
                className="text-[clamp(38px,5.1vw,66px)] font-bold leading-[1.1] animate-hero-rise"
              >
                South India’s
                <br />
                <span className="text-[#d93a2b]">Most Trusted</span>
                <br />
                Elevator Company<span className="text-[#d93a2b]">.</span>
              </h1>
              <p
                style={{ animationDelay: "0.16s" }}
                className="mt-6 mb-8 max-w-[500px] text-[17px] leading-[1.62] text-[#45474b] [text-wrap:pretty] animate-hero-rise"
              >
                Designing, manufacturing and maintaining elevators for homes, apartments, hospitals, hotels and commercial buildings since 2017.
              </p>
              <div
                style={{ animationDelay: "0.22s" }}
                className="flex flex-col items-stretch gap-3 animate-hero-rise sm:flex-row sm:items-center sm:gap-4"
              >
                <Button asChild size="lg" className="w-full sm:w-auto [&_svg]:transition-transform [&:hover_svg]:translate-x-[3px]">
                  <Link href="#cta">Get Free Site Survey <ArrowRight aria-hidden="true" /></Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full bg-white border border-neutral-100  sm:w-auto">
                  <Link href="#products">View Elevator Series</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className={WRAP}>
            <dl
              style={{ animationDelay: "0.3s" }}
              className="grid grid-cols-2 gap-x-4 gap-y-4 rounded-[24px] bg-white/90 px-5 py-4 shadow-[0_18px_44px_rgba(23,24,26,0.1),0_2px_6px_rgba(23,24,26,0.05)] ring-1 ring-inset ring-black/[0.06] backdrop-blur-[12px] animate-hero-rise sm:px-7 sm:py-[18px] lg:grid-cols-4 lg:gap-x-0 lg:py-[14px]"
            >
              {HERO_STATS.map((st, i) => (
                <div
                  key={st.l}
                  className={cn(
                   
                    "flex items-center gap-2.5 sm:gap-3",
                   
                    i > 0 &&
                      "lg:relative lg:before:absolute lg:before:left-0 lg:before:top-1/2 lg:before:h-8 lg:before:w-px lg:before:-translate-y-1/2 lg:before:bg-[rgba(23,24,26,0.1)]",
                    "lg:justify-center lg:px-5"
                  )}
                >
                  <span
                    className="flex shrink-0 text-[#d93a2b] [&_svg]:h-8 [&_svg]:w-8 sm:[&_svg]:h-9 sm:[&_svg]:w-9"
                    aria-hidden="true"
                  >
                    {st.icon}
                  </span>
                  {/* dt must precede dd in the DOM; column-reverse puts the
                      number on top where it belongs visually */}
                  <span className="flex flex-col-reverse">
                    {/* two lines are reserved on the 2×2 phone grid so a label
                        that wraps can't drop its own number out of line with
                        the one beside it */}
                    <dt className="mt-1 min-h-[30px] text-[12px] font-medium leading-tight text-[#6a6c70] sm:min-h-0">{st.l}</dt>
                    <dd className="text-[24px] font-bold leading-none tracking-[-0.02em] text-[#17181a] [font-variant-numeric:tabular-nums]">
                      {st.n}
                      {st.s}
                    </dd>
                  </span>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ─── CLIENT LOGO STRIP ─── */}
        <section aria-label="Clients we’ve worked with" className="overflow-hidden bg-[#f7f7f7] py-[30px] text-center">
          <div className="mb-[22px] text-[11px] font-semibold uppercase tracking-[0.24em] text-black">Clients associated with us</div>
          <div className="group relative [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-hidden="true">
            <div className="flex w-max items-center gap-[64px] animate-marquee group-hover:[animation-play-state:paused]">
              {[...PARTNERS, ...PARTNERS].map((p, i) => (
                <img
                  key={i}
                  src={p.src}
                  alt={p.name}
                  loading="lazy"
                  className="h-[42px] w-auto max-w-[150px] shrink-0 object-contain opacity-80 transition duration-300 hover:opacity-100"
                />
              ))}
            </div>
          </div>
        </section>

        {/* ─── FLOOR 1 · PRODUCTS ─── */}
        <section id="products" className="bg-white pt-[46px] pb-[76px]">
          <div className={WRAP}>
            <SectionHead
              tag={<><span className="text-[#d93a2b]">FLOOR 1</span> · Our range</>}
              title={<>Built for <span className="text-[#d93a2b]">villas</span>, apartments, offices &amp; hospitals.</>}
              titleClass="max-w-[644px] leading-[1.04]"
              subClass="max-w-[760px]"
              sub="Three product series cover residential through high-rise commercial. Every installation is custom-engineered to the building’s civil layout, usage pattern and power conditions."
            />
            <div className="grid grid-cols-3 items-stretch gap-[22px] max-lg:grid-cols-2 max-[680px]:grid-cols-1">
              {PRODUCTS.map((p, i) => (
                <Reveal
                  key={p.code}
                  delay={i * 80}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[rgba(23,24,26,0.1)] bg-white"
                >
                  <div className="relative h-[191px] shrink-0 overflow-hidden">
                    <Image src={p.img} alt="" fill sizes="(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                    <span className="absolute left-4 top-3 rounded-full border border-white/35 bg-black/[0.42] px-[13px] py-[7px] text-[11px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-[6px]">{p.badge}</span>
                  </div>
                  <div className="flex flex-1 flex-col px-[26px] pt-[26px] pb-[28px]">
                    <div className="flex items-center gap-[14px] pb-5">
                      <span className="flex h-[37px] w-[37px] shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#e8503f] to-[#b22a1e] text-white [&_svg]:h-[21px] [&_svg]:w-[21px]" aria-hidden="true">{p.icon}</span>
                      <span className="flex flex-col">
                        <b className="text-[20px] font-bold leading-none text-[#17181a]">{p.code}</b>
                        <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#494949]">{p.sub}</span>
                      </span>
                    </div>
                    <h3 className="max-w-[240px] text-[16px] font-bold leading-[1.18] text-[#17181a]">{p.title}</h3>
                    <div className="mt-[18px] flex flex-col">
                      {p.specs.map(([k, v], si) => {
                        const Ico = SPEC_ICONS[si] ?? Sun;
                        return (
                          <div key={k} className="flex items-center gap-[13px] py-2">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgba(217,58,43,0.16)] bg-white text-[#d93a2b] [&_svg]:h-[19px] [&_svg]:w-[19px]" aria-hidden="true">
                              <Ico strokeWidth={1.9} />
                            </span>
                            <span className="flex flex-col">
                              <span className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#8e9094]">{k}</span>
                              <span className="mt-0.5 text-[15px] font-bold text-[#17181a]">{v}</span>
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    <Link
                      href="#cta"
                      className={cn(
                        "mt-[18px] inline-flex h-11 items-center justify-center gap-[9px] rounded-xl text-[14.5px] font-bold transition-[transform,background-color] [&_svg]:h-[17px] [&_svg]:w-[17px] [&_svg]:transition-transform hover:[&_svg]:translate-x-[3px]",
                        p.featured
                          ? "bg-[#e33a27] text-white hover:bg-[#b22a1e]"
                          : "border border-black/[0.04] bg-[#fff7f6] text-[#9b180c] hover:-translate-y-px hover:bg-[#ffece8]"
                      )}
                    >
                      Explore {p.code} <ArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FLOOR 2 · WHY US ─── */}
        <section id="why" className="bg-[#fff7f6] py-[55px]">
          <div className={WRAP}>
            <SectionHead
              headClass="max-w-[620px]"
              tag={<><span className="text-[#d93a2b]">FLOOR 2</span> · Why Sneha Elev8r</>}
              title={<>Manufacturing, installation and service — <span className="font-semibold text-[#ff4b36]">one team</span>.</>}
              titleClass="max-w-none text-[clamp(28px,3vw,36px)] leading-[1.08]"
              subClass="max-w-none text-[15px] leading-[1.7] text-[#777]"
              sub="Six practical advantages that builders, developers and homeowners tell us matter most."
            />
            <div className="grid grid-cols-3 gap-x-[18px] gap-y-[17px] max-lg:grid-cols-2 max-[680px]:grid-cols-1">
              {WHY.map((w, i) => (
                <Reveal
                  key={w.title}
                  delay={i * 80}
                  className="rounded-[18px] border border-[rgba(23,24,26,0.05)] bg-white p-[26px_24px] hover:border-[rgba(217,58,43,0.28)] hover:shadow-soft"
                >
                  <div className="mb-[18px] flex h-[46px] w-[46px] items-center justify-center rounded-[13px] bg-[#d93a2b] text-white [&_svg]:h-5 [&_svg]:w-5">{w.icon}</div>
                  <h3 className="mb-2 text-[17px] font-bold leading-[1.2] text-[#17181a]">{w.title}</h3>
                  <p className="text-[14px] leading-[1.62] text-[#5a5c60]">{w.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FLOOR 3 · SERVICES ─── */}
        <section id="services" className="bg-white pt-[53px] pb-[84px]">
          <div className={WRAP}>
            <SectionHead
              headClass="gap-[14px]"
              tag={<><span className="text-[#d93a2b]">FLOOR 3</span> · Our services</>}
              title={<>End-to-end elevator <span className="text-[#d93a2b]">service</span> solutions.</>}
              subClass="max-w-[600px]"
              sub="From new installation to spare-parts support, we cover every stage of the elevator’s operating life. Choose the right service for your situation."
            />
            <div className="grid grid-cols-3 items-stretch gap-[22px] max-lg:grid-cols-2 max-[680px]:grid-cols-1">
              {SERVICES.map((s, i) => (
                <Reveal
                  key={s.title}
                  delay={i * 80}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[rgba(23,24,26,0.1)] bg-white hover:border-[rgba(217,58,43,0.28)] hover:shadow-soft"
                >
                  <div className="relative h-[190px] shrink-0 bg-[#fffafa]">
                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden [&>*]:h-auto [&>*]:max-h-[76%] [&>*]:w-[68%]">{s.art}</div>
                    <span className="absolute right-5 top-[13px] z-[2] text-[32px] font-semibold leading-none text-[#d93a2b]" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <div className="absolute -bottom-[22px] left-4 z-[3] flex h-[44px] w-[44px] items-center justify-center rounded-[13px] border border-[rgba(23,24,26,0.1)] bg-[#d93a2b] text-white shadow-[0_8px_18px_rgba(217,58,43,0.3)] [&_svg]:h-5 [&_svg]:w-5">{s.icon}</div>
                  </div>
                  <div className="flex flex-1 flex-col p-[36px_28px_32px]">
                    <h3 className="mb-2.5 text-[19px] font-bold text-[#17181a]">{s.title}</h3>
                    <p className="text-[14.5px] leading-[1.65] text-[#5a5c60]">{s.desc}</p>
                    <ul className="mt-[22px] flex flex-col gap-3 border-t border-[rgba(23,24,26,0.08)] pt-3">
                      {s.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5 text-[14px] text-[#3a3c40]">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[rgba(217,58,43,0.1)] text-[#d93a2b] [&_svg]:h-3 [&_svg]:w-3" aria-hidden="true"><Check strokeWidth={2.6} /></span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FLOOR 4 · PROJECTS ─── */}
        <section id="projects" className="bg-[#f9f9f9] pt-[51px] pb-[84px]">
          <div className={WRAP}>
            <SectionHead
              tag={<><span className="text-[#d93a2b]">FLOOR 4</span> · Project portfolio</>}
              title={<>Installed across <span className="text-[#d93a2b]">South India</span>.</>}
              subClass="max-w-[600px] text-[#404040]"
              sub="A selection of residential, commercial, hospital and industrial installations backed by our own AMC service network."
            />
            <div className="grid grid-cols-2 gap-5 max-[680px]:grid-cols-1">
              {PROJECTS_PORTFOLIO.map((p, i) => (
                <Reveal key={p.title} delay={i * 80} className="group relative h-[300px] overflow-hidden rounded-[20px] border border-[rgba(23,24,26,0.06)] hover:border-[rgba(217,58,43,0.28)] hover:shadow-soft">
                  <Image src={p.img} alt={p.title} fill sizes="(max-width: 680px) 100vw, 50vw" className="object-cover transition-transform [transition-duration:600ms] ease-out group-hover:scale-[1.05]" />
                  <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(12,13,14,0.92)_62%)] px-[21px] pt-16 pb-5 text-white">
                    <h4 className="text-[17px] font-bold">{p.title}</h4>
                    <span className="mt-1.5 block text-[11px] uppercase tracking-[0.12em] text-white/90">{p.meta}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FLOOR 5 · TRUST ─── */}
        <section id="trust" className="bg-white pt-[59px] pb-[84px]">
          <div className={WRAP}>
            <SectionHead
              headClass="gap-3"
              tag={<><span className="text-[#d93a2b]">FLOOR 5</span> · Voices of trust</>}
              title={<>What our <span className="text-[#d93a2b]">customers</span> say.</>}
              subClass="max-w-[600px]"
              sub="The results our clients and their buildings see, in their own words — backed by third-party-verified compliance."
            />
            <div className="grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-[680px]:grid-cols-1">
              <MetricCard m={METRICS[0]} delay={0} />
              <MetricCard m={METRICS[1]} delay={80} />
              <QuoteCard t={TESTIMONIALS[0]} delay={160} />
              <QuoteCard t={TESTIMONIALS[1]} delay={0} />
              <MetricCard m={METRICS[2]} delay={80} />
              <MetricCard m={METRICS[3]} delay={160} />
            </div>
          </div>
        </section>

        {/* ─── FLOOR 6 · FAQ ─── */}
        {/* the card floats on a full-bleed split backdrop — white behind its top
            half, brand-red behind its bottom half — so it reads as half on white
            and half on the red that carries down into the CTA below */}
        <section id="faq" className="relative z-[2]">
          {/* split backdrop — white top anchored to a FIXED height so the
              white/red boundary stays put as answers open/close (only the red
              extends further down toward the CTA, it never travels up) */}
          <div aria-hidden="true" className="absolute inset-0 z-0 flex flex-col">
            <div className="h-[300px] bg-white sm:h-[360px]" />
            <div className="flex-1 bg-[#d93a2b]" />
          </div>
          <div className={cn(WRAP, "relative z-10")}>
            <div className="rounded-[24px] border border-black/10 bg-white px-6 py-10 shadow-[0_40px_80px_rgba(23,24,26,0.14)] sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-16 lg:py-16">
              <div className="grid gap-x-16 gap-y-9 lg:grid-cols-[0.82fr_1.18fr]">
                {/* left rail — heading; sticks alongside the list on desktop */}
                <Reveal className="flex flex-col items-start gap-[18px] text-left lg:sticky lg:top-28 lg:self-start">
                  <span className={FLOOR_TAG}><span className="text-[#d93a2b]">FLOOR 6</span> · FAQ</span>
                  <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.07] tracking-[-0.02em] text-[#17181a]">
                    Answers to common <span className="text-[#d93a2b]">questions</span>.
                  </h2>
                  <p className="text-[15px] leading-[1.65] text-[#5a5c60] lg:max-w-[330px]">
                    Practical answers to the questions buyers, building managers and project consultants most often ask before specifying or contracting Sneha Elev8r.
                  </p>
                  <Link
                    href="#cta"
                    className="mt-1 inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#d93a2b] [&_svg]:h-[16px] [&_svg]:w-[16px] [&_svg]:transition-transform hover:[&_svg]:translate-x-[3px]"
                  >
                    Still have a question? Talk to us <ArrowRight aria-hidden="true" />
                  </Link>
                </Reveal>

                {/* accordion — single-open: opening one auto-closes the rest */}
                <div className="flex flex-col">
                  {(showAllFaqs ? FAQS : FAQS.slice(0, 4)).map((f, i) => {
                    const open = openFaq === i;
                    return (
                      <div key={f.q} className="group border-b border-[rgba(23,24,26,0.1)] first:border-t">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(open ? null : i)}
                          aria-expanded={open}
                          className="flex w-full cursor-pointer items-center justify-between gap-4 py-[18px] text-left text-[15.5px] font-semibold text-[#17181a] transition-colors hover:text-[#d93a2b] sm:text-[16px]"
                        >
                          <span>{f.q}</span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              "flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full border text-[16px] leading-none transition-[transform,background-color,color,border-color] [transition-duration:250ms]",
                              open
                                ? "rotate-45 border-[#d93a2b] bg-[#d93a2b] text-white"
                                : "border-[rgba(23,24,26,0.2)] text-[#17181a] group-hover:border-[#d93a2b]"
                            )}
                          >
                            +
                          </span>
                        </button>
                        {/* grid-rows 0fr→1fr gives a smooth height transition, Tailwind-only */}
                        <div className={cn("grid transition-[grid-template-rows] duration-300 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                          <div className="overflow-hidden">
                            <p className="max-w-[560px] pb-[18px] text-[14px] leading-[1.65] text-[#5a5c60]">{f.a}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {FAQS.length > 4 && (
                    <div className="mt-6 flex justify-center lg:justify-start">
                      <Button variant="outline" size="sm" onClick={() => setShowAllFaqs((v) => !v)}>
                        {showAllFaqs ? "Show less" : `Show ${FAQS.length - 4} more`}
                        <ChevronDown aria-hidden="true" style={{ transform: showAllFaqs ? "rotate(180deg)" : "none" }} />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── FLOOR 7 · CTA + FOOTER ─── */}
        <section id="cta" className="relative overflow-hidden bg-[#17181a] pt-[160px] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-cta-glow" />
          <Reveal className={cn(WRAP, "relative z-[1] flex flex-col items-center text-center")}>
            <span className="mb-[21px] inline-flex items-center gap-2 rounded-full bg-white py-2 pl-[14px] pr-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8e9094] before:text-[8px] before:leading-none before:text-[#d93a2b] before:content-['▲']">
              <span className="text-[#d93a2b]">FLOOR 7</span> · Enquire
            </span>
            <h2 className="max-w-[640px] text-[clamp(36px,4.6vw,58px)] font-bold leading-[1.04] tracking-[-0.02em] text-white">
              Let’s find the right lift for your building.
            </h2>
            <p className="mx-auto mt-4 max-w-[634px] text-[17px] leading-[1.7] text-white/[0.84]">
              A 30-minute site survey gives you a costed proposal, a delivery timeline, and a clear picture of what your civil and electrical work needs to look like.
            </p>
            <div className="mt-9 flex w-full max-w-[380px] flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-[14px]">
              <Button size="lg" className="w-full bg-white text-[#5a2420] shadow-none hover:bg-white/90 sm:w-auto">Book a Site Survey</Button>
              <Button asChild variant="outline" size="lg" className="w-full border-white/40 bg-transparent text-white shadow-none hover:border-white hover:bg-white/10 sm:w-auto">
                <Link href="tel:+919100812345">Call +91 91008 12345</Link>
              </Button>
            </div>
          </Reveal>

          <Footer />
        </section>
      </div>
    </>
  );
}

function MetricCard({ m, delay }: { m: Metric; delay: number }) {
  const red = m.tone === "red";
  return (
    <Reveal delay={delay} className={cn("flex min-h-[262px] flex-col justify-between rounded-[20px] p-[28px]", METRIC_BG[m.tone])}>
      <div>
        <b className={cn("block text-[44px] font-bold leading-none", red ? "text-white" : "text-[#17181a]")}>{m.value}</b>
        <span className={cn("mt-1.5 block text-[15px]", red ? "text-white/90" : "text-[#9a6a62]")}>{m.label}</span>
      </div>
      <span className={cn("text-[13px] font-semibold uppercase tracking-wide", red ? "text-white" : "text-[#d93a2b]")}>{m.tag}</span>
    </Reveal>
  );
}

function QuoteCard({ t, delay }: { t: Testimonial; delay: number }) {
  return (
    <Reveal delay={delay} className="col-span-2 flex min-h-[262px] flex-col justify-center gap-4 rounded-[20px] border border-[#d1d0d0] bg-white p-8 max-[680px]:col-span-1">
      <div className="flex items-start justify-between text-[#d93a2b]">
        <span className="text-[40px] font-bold leading-[0.7]">“</span>
        <span className="text-[15px] tracking-[2px]">★★★★★</span>
      </div>
      <blockquote className="text-[16.5px] font-normal italic leading-[1.5] text-[#17181a]">{t.text}</blockquote>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#d93a2b] text-[15px] font-bold text-white">{t.initials}</span>
          <span>
            <b className="block text-[15px] font-bold text-[#17181a]">{t.name}</b>
            <span className="mt-0.5 block text-[13.5px] text-[#5a5c60]">{t.meta}</span>
          </span>
        </div>
        <span className="whitespace-nowrap text-[16px] font-bold text-[#17181a]">{t.rating}</span>
      </div>
    </Reveal>
  );
}
