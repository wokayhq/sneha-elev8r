"use client";
import { useEffect, useState, type CSSProperties } from "react";
import Logo from "./Logo";
import { cn } from "@/lib/utils";

type Floor = { key: string; target: string; title: string; desc: string; wide?: boolean };

/* The call-panel buttons double as a site directory: each "floor" lands you at
   a real section once the doors open. Ground (G) is the primary "enter" action
   and rides you to the top of the site (empty target). */
const FLOORS: Floor[] = [
  { key: "1", target: "products", title: "Our Elevators", desc: "Villa, home & high-rise" },
  { key: "2", target: "services", title: "Services & AMC", desc: "Install · repair · upgrade" },
  { key: "3", target: "projects", title: "Projects", desc: "Installed across South India" },
  { key: "4", target: "why", title: "Why Sneha Elev8r", desc: "In-house team since 2017" },
];
const GROUND: Floor = { key: "G", target: "", title: "Enter — Ground Lobby", desc: "Take me to the top of the site", wide: true };

export default function Lobby({
  onSelect,
  fading,
  reduced,
}: {
  onSelect: (target: string) => void;
  fading: boolean;
  reduced: boolean;
}) {
  const [lit, setLit] = useState<string | null>(null);

  /* No choice? the doors open on their own — shown as a live countdown so it
     reads as the lift arriving, not the page stalling. */
  const AUTO_MS = reduced ? 2600 : 8000;
  const [secs, setSecs] = useState(Math.ceil(AUTO_MS / 1000));

  useEffect(() => {
    if (lit !== null || fading) return;
    const to = setTimeout(() => onSelect(""), AUTO_MS);
    const iv = setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => {
      clearTimeout(to);
      clearInterval(iv);
    };
  }, [lit, fading, onSelect, AUTO_MS]);

  function press(f: Floor) {
    if (lit !== null) return;
    setLit(f.key);
    setTimeout(() => onSelect(f.target), reduced ? 0 : 460);
  }

  return (
    <div
      role="dialog"
      aria-label="Choose your floor"
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-lobby text-ink transition-opacity [transition-duration:500ms]",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-lobby-seams before:content-['']",
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      )}
    >
      {/* recessed ceiling with a warm LED light strip + soft light pool */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[150px] bg-ceiling-shade before:absolute before:left-1/2 before:top-[24px] before:h-[9px] before:w-[min(640px,74vw)] before:-translate-x-1/2 before:rounded-full before:bg-light-strip before:shadow-light-strip before:content-[''] after:pointer-events-none after:absolute after:left-1/2 after:top-[30px] after:h-[300px] after:w-[min(860px,90vw)] after:-translate-x-1/2 after:bg-light-pool after:content-['']"
      />
      {/* satin handrail across the cabin wall */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[7%] bottom-[108px] h-[12px] rounded-full bg-rail shadow-rail before:absolute before:left-[30px] before:top-[10px] before:h-7 before:w-2 before:rounded-[3px] before:bg-[linear-gradient(180deg,#efeae2,#cfc8bc)] before:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_4px_rgba(116,105,90,0.3)] before:content-[''] after:absolute after:right-[30px] after:top-[10px] after:h-7 after:w-2 after:rounded-[3px] after:bg-[linear-gradient(180deg,#efeae2,#cfc8bc)] after:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_4px_rgba(116,105,90,0.3)] after:content-['']"
      />
      {/* polished floor with a warm reflection + wall/floor highlight line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[130px] bg-floor-shade before:absolute before:bottom-0 before:left-1/2 before:h-[80px] before:w-[min(860px,90vw)] before:-translate-x-1/2 before:bg-floor-pool before:content-[''] after:absolute after:inset-x-0 after:bottom-[34px] after:h-px after:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.95)_18%,rgba(255,255,255,0.95)_82%,transparent)] after:shadow-[0_1px_2px_rgba(116,105,90,0.35)] after:content-['']"
      />

      {/* ── the scene: one centered column — welcome copy above, call panel below ── */}
      <div className="relative z-[1] flex max-h-[100svh] w-[min(470px,90vw)] flex-col items-center gap-5 overflow-y-auto py-7 text-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {/* brand plaque */}
        <div style={{ animationDelay: "0.04s" }} className="inline-flex animate-hero-rise items-center gap-3 rounded-[14px] border border-[rgba(92,82,68,0.16)] bg-plaque px-[18px] py-2.5 shadow-plaque">
          <Logo size={30} />
          <span className="text-left text-[17px] font-extrabold leading-[1.02] tracking-[0.1em] text-brand">
            SNEHA
            <span className="block text-[11px] font-semibold tracking-[0.3em] text-steel">ELEV8R</span>
          </span>
        </div>

        {/* welcome copy */}
        <div className="flex flex-col items-center gap-3">
          <span style={{ animationDelay: "0.1s" }} className="inline-flex animate-hero-rise items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-steel before:h-[7px] before:w-[7px] before:rounded-full before:bg-brand before:shadow-[0_0_10px_rgba(217,58,43,0.6)] before:content-['']">
            Ground floor · Welcome
          </span>

          <h1 style={{ animationDelay: "0.16s" }} className="animate-hero-rise text-[clamp(28px,4.4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink [text-wrap:balance]">
            Where would you like to go?
          </h1>

          <p style={{ animationDelay: "0.22s" }} className="max-w-[400px] animate-hero-rise text-[15.5px] leading-[1.6] text-[#5a5c60] [text-wrap:pretty]">
            Step in and press a button — we&apos;ll take you straight up to the right floor.
          </p>
        </div>

        {/* the car operating panel (COP) */}
        <div
          style={{ animationDelay: "0.28s" }}
          className="relative w-full animate-hero-rise rounded-[26px] bg-cop-panel p-[7px] shadow-cop after:pointer-events-none after:absolute after:inset-0 after:z-[3] after:rounded-[26px] after:bg-screws after:bg-[length:10px_10px] after:bg-no-repeat after:[background-position:15px_15px,calc(100%_-_15px)_15px,15px_calc(100%_-_15px),calc(100%_-_15px)_calc(100%_-_15px)] after:content-['']"
        >
          <div className="rounded-[20px] border border-white/70 bg-white/20 px-[18px] pb-[16px] pt-3.5 shadow-cop-panel">
            {/* glossy floor-position display */}
            <div
              aria-hidden="true"
              className="relative flex h-[80px] flex-col items-center justify-center gap-[6px] overflow-hidden rounded-[13px] border border-[#0c0d0f] bg-cop-display px-5 shadow-cop-display before:pointer-events-none before:absolute before:inset-0 before:bg-scanlines before:content-[''] after:pointer-events-none after:absolute after:left-[8%] after:right-[30%] after:top-0 after:h-[45%] after:rounded-[0_0_100%_100%] after:bg-sheen after:content-['']"
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "text-[13px] leading-none transition-colors [transition-duration:200ms]",
                    lit
                      ? "animate-pd-blink text-[#35e07a] [text-shadow:0_0_9px_rgba(53,224,122,0.85),0_0_20px_rgba(53,224,122,0.4)]"
                      : "text-[#2b7a4b]"
                  )}
                >
                  ▲
                </span>
                <span className="min-w-[28px] text-center text-[26px] font-bold leading-none text-[#ff4b36] [text-shadow:0_0_10px_rgba(255,75,54,0.85),0_0_24px_rgba(255,75,54,0.4)]">
                  {lit ?? "G"}
                </span>
              </div>
              <span className="h-px w-[110px] bg-[#2c2e31]" />
              <span className="text-[9.5px] uppercase tracking-[0.32em] text-[#8a8f92]">
                {lit ? "Going up" : "Select floor"}
              </span>
            </div>

            {/* etched panel label with fading rules either side */}
            <div
              aria-hidden="true"
              className="mb-3 mt-4 flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8b8578] [text-shadow:0_1px_0_rgba(255,255,255,0.7)] before:h-px before:flex-1 before:bg-[linear-gradient(90deg,transparent,rgba(92,82,68,0.24))] before:content-[''] after:h-px after:flex-1 after:bg-[linear-gradient(90deg,rgba(92,82,68,0.24),transparent)] after:content-['']"
            >
              Select destination
            </div>

            {/* call buttons */}
            <div className="grid grid-cols-2 gap-2.5">
              {FLOORS.map((f) => {
                const isLit = lit === f.key;
                return (
                  <button
                    key={f.key}
                    onClick={() => press(f)}
                    aria-label={`${f.title} — floor ${f.key}`}
                    className="group flex items-center gap-3.5 rounded-[15px] border border-[rgba(92,82,68,0.16)] bg-call-btn px-3 py-3 text-left shadow-call-btn transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[rgba(217,58,43,0.4)] hover:shadow-[0_14px_28px_rgba(116,105,90,0.24)] active:translate-y-0 active:scale-[0.97]"
                  >
                    <span
                      className={cn(
                        "relative flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border bg-btn-ring text-[18px] font-bold transition-all [transition-duration:250ms]",
                        "before:pointer-events-none before:absolute before:inset-[5px] before:rounded-full before:border before:content-['']",
                        "after:pointer-events-none after:absolute after:bottom-[9px] after:left-1/2 after:h-[6px] after:w-[10px] after:-translate-x-1/2 after:bg-braille after:bg-[length:5px_4px] after:opacity-60 after:content-['']",
                        "group-active:shadow-ring-active",
                        isLit
                          ? "border-[rgba(217,58,43,0.85)] text-brand shadow-ring-lit before:border-[rgba(217,58,43,0.4)] [text-shadow:0_0_10px_rgba(217,58,43,0.5)]"
                          : "border-[rgba(92,82,68,0.24)] text-[#3a3c40] shadow-ring-idle before:border-white/70 group-hover:border-[rgba(217,58,43,0.45)] group-hover:text-brand group-hover:shadow-ring-hover"
                      )}
                    >
                      {f.key}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="text-[15px] font-bold leading-tight text-ink">{f.title}</span>
                      <span className="mt-0.5 truncate text-[12px] text-[#6a6c70]">{f.desc}</span>
                    </span>
                  </button>
                );
              })}

              {/* ground = the primary "enter the site" button */}
              <button
                onClick={() => press(GROUND)}
                aria-label="Enter the site — ground lobby"
                className="group col-span-2 mt-1 flex items-center gap-3.5 rounded-[15px] bg-[linear-gradient(180deg,#e5443a,#c42a19)] px-3 py-3 text-left text-white shadow-[0_14px_28px_rgba(217,58,43,0.34),inset_0_1px_0_rgba(255,255,255,0.35)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(217,58,43,0.44),inset_0_1px_0_rgba(255,255,255,0.35)] active:translate-y-0 active:scale-[0.98]"
              >
                <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_34%_26%,rgba(255,255,255,0.6),transparent_50%),radial-gradient(circle,#ffffff,#ffd9d2)] text-[18px] font-extrabold text-[#c42a19] shadow-[inset_0_2px_3px_rgba(255,255,255,0.85),0_4px_10px_rgba(150,30,20,0.4)]">
                  G
                </span>
                <span className="flex flex-1 flex-col">
                  <span className="text-[15px] font-bold leading-tight">Enter — Ground Lobby</span>
                  <span className="mt-0.5 text-[12px] text-white/85">Take me to the top of the site</span>
                </span>
                <span aria-hidden="true" className="mr-1 text-[15px] leading-none transition-transform duration-200 group-hover:-translate-y-0.5">
                  ▲
                </span>
              </button>
            </div>

            {/* etched certification plate, like the real cabin */}
            <div
              aria-hidden="true"
              className="mt-3.5 border-t border-[rgba(92,82,68,0.14)] pt-3 text-center text-[9.5px] font-medium uppercase tracking-[0.26em] text-[#8b8578] [text-shadow:0_1px_0_rgba(255,255,255,0.7)]"
            >
              Rated load 544 kg · 8 passengers · IS 14665
            </div>
          </div>
        </div>

        {/* auto-open progress + skip */}
        <div style={{ animationDelay: "0.36s" }} className="w-full max-w-[400px] animate-hero-rise">
          <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
            <span>{lit ? "Going up" : "Doors open automatically"}</span>
            <span className="tabular-nums text-[#3a3c40]">{lit ? "→" : `${secs}s`}</span>
          </div>
          <div className="h-[6px] w-full overflow-hidden rounded-full bg-[rgba(92,82,68,0.14)] shadow-[inset_0_1px_2px_rgba(116,105,90,0.25)]">
            <div
              className={cn(
                "h-full w-full origin-left rounded-full bg-[linear-gradient(90deg,#e5443a,#ff8a75)] shadow-[0_0_10px_rgba(217,58,43,0.5)]",
                !lit && "animate-countdown"
              )}
              style={!lit ? ({ animationDuration: `${AUTO_MS}ms` } as CSSProperties) : undefined}
            />
          </div>
          <button
            onClick={() => onSelect("")}
            className="group mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-steel transition-colors duration-200 hover:text-brand"
          >
            Skip intro
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
