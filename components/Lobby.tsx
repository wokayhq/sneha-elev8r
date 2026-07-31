"use client";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { cn } from "@/lib/utils";
import { Volume2, VolumeX } from "lucide-react";

type Floor = { key: string; target: string; title: string; desc: string; primary?: boolean };

/* Each button is one destination — the call panel is the lift-type directory.
   Floor 1 opens onto the hero itself; 2–5 land on the product range. Ground (G)
   is the primary "enter" action and rides you to the top (empty target). */
const FLOORS: Floor[] = [
  { key: "1", target: "hero", title: "Home & Villa Lifts", desc: "Elegant lifts for villas and existing homes" },
  { key: "2", target: "products", title: "Hospital Lifts", desc: "Stretcher-ready, smooth and silent" },
  { key: "3", target: "products", title: "Small Apartment Lifts", desc: "Space-saving lifts for compact buildings" },
  { key: "4", target: "products", title: "High-Rise Lifts", desc: "Speed and ride quality for towers" },
  { key: "5", target: "products", title: "Heavy-Duty Service Lifts", desc: "Goods and service lifts built to work" },
  { key: "G", target: "", title: "Enter — Ground Lobby", desc: "Take me to the top of the site", primary: true },
];

/* The whole scene is one <button>-driven cabin. On press: the cap sinks + the ring
   lights and stays lit, the indicator flicks to the floor, then — after a beat of
   stillness — the parent takes the car up. The exit here (translate + blur + fade)
   IS the first half of that ride; the doors part behind to reveal the page. */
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
  const [focusIdx, setFocusIdx] = useState(0);
  const [sound, setSound] = useState(false);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  /* The parent hands us `reduced` via a ref, which can read stale on first paint —
     detect it locally too so the beat + auto-open always honour the OS setting. */
  const [rmLocal, setRmLocal] = useState(false);
  useEffect(() => {
    setRmLocal(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  const reduce = reduced || rmLocal;

  /* Soft, short square-wave click for the button; the arrival chime lives in the
     parent and is gated on the same window flag. Off by default, never autoplays —
     the first sound only ever fires from a real press or the toggle itself. */
  function blip(freq: number, peak: number, ms: number) {
    try {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctor();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "square";
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(peak, ctx.currentTime + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000);
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + ms / 1000 + 0.02);
    } catch {
      /* audio blocked — no problem */
    }
  }

  function toggleSound() {
    setSound((s) => {
      const next = !s;
      (window as unknown as { __elevSound?: boolean }).__elevSound = next;
      if (next) blip(660, 0.05, 70);
      return next;
    });
  }

  function press(f: Floor) {
    if (lit !== null || fading) return;
    setLit(f.key);
    if (sound) blip(320, 0.06, 55);
    // press feedback + a held beat of stillness (~150ms) before the car departs
    window.setTimeout(() => onSelect(f.target), reduce ? 0 : 300);
  }

  /* Reduced-motion: don't trap the user behind a manual gate — the doors open on
     their own shortly. Full-motion visitors choose their floor at their own pace. */
  useEffect(() => {
    if (!reduce || lit !== null || fading) return;
    const to = window.setTimeout(() => onSelect(""), 2600);
    return () => window.clearTimeout(to);
  }, [reduce, lit, fading, onSelect]);

  /* Roving focus: one tab stop, arrows move between buttons, Enter/Space press. */
  function onKey(e: React.KeyboardEvent) {
    const n = FLOORS.length;
    let next = focusIdx;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (focusIdx + 1) % n;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (focusIdx - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setFocusIdx(next);
    btnRefs.current[next]?.focus();
  }

  const chosen = lit !== null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Choose your floor"
      className={cn(
        // the whole car: one light brushed-metal material, GPU transform-only exit
        "fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-cab text-ink will-change-[transform,opacity]",
        "[transition-property:transform,opacity,filter] [transition-duration:760ms]",
        fading
          ? "pointer-events-none -translate-y-[5vh] scale-[1.05] opacity-0 blur-[7px] [transition-timing-function:cubic-bezier(0.45,0,0.85,0.35)]"
          : "translate-y-0 scale-100 opacity-100 blur-0 [transition-timing-function:cubic-bezier(0.23,1,0.32,1)]"
      )}
    >
      {/* light from above — a soft warm pool, not flat even lighting */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[46vh] bg-cab-light" />
      {/* edges fall into shadow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-cab-vignette" />
      {/* hairline seam where the doors meet, dead-centre (aligns with the doors behind) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[linear-gradient(90deg,rgba(92,82,68,0.3),rgba(255,255,255,0.9),rgba(92,82,68,0.3))]"
      />
      {/* one satin handrail, low and dim, to ground the space as a real cabin */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[9%] bottom-[13vh] h-[10px] rounded-full bg-rail opacity-70 shadow-rail"
      />
      {/* the shaft rushing past — a speed gradient that only appears on the ride */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-[-30%] h-[160%] bg-speed opacity-0",
          fading && "animate-shaft"
        )}
      />

      {/* sound: single toggle, off by default */}
      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={sound}
        aria-label={sound ? "Mute sound" : "Enable sound"}
        className="absolute right-[max(20px,env(safe-area-inset-right))] top-[max(20px,env(safe-area-inset-top))] z-[3] flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(92,82,68,0.18)] bg-white/50 text-steel backdrop-blur-sm transition-[transform,color,border-color,background-color] duration-200 hover:border-[rgba(92,82,68,0.36)] hover:text-ink focus-visible:text-ink active:scale-[0.96] [&_svg]:h-[18px] [&_svg]:w-[18px]"
      >
        {sound ? <Volume2 strokeWidth={1.9} /> : <VolumeX strokeWidth={1.9} />}
      </button>

      {/* ── the scene: welcome copy under the light, call panel below ── */}
      <div className="relative z-[1] flex max-h-[100svh] w-[min(430px,90vw)] flex-col items-center gap-6 overflow-y-auto px-1 py-8 text-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex flex-col items-center gap-4">
          <span
            style={{ animationDelay: "0.04s" }}
            className="inline-flex animate-hero-rise items-center gap-2.5 rounded-full border border-[rgba(92,82,68,0.16)] bg-plaque px-3.5 py-2 shadow-plaque"
          >
            <Logo size={22} />
            <span className="text-[12px] font-extrabold leading-none tracking-[0.14em] text-brand">
              SNEHA <span className="font-semibold tracking-[0.24em] text-steel">ELEV8R</span>
            </span>
          </span>

          <span
            style={{ animationDelay: "0.1s" }}
            className="inline-flex animate-hero-rise items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.3em] text-steel before:h-[6px] before:w-[6px] before:rounded-full before:bg-brand before:shadow-[0_0_10px_rgba(217,58,43,0.75)] before:content-['']"
          >
            Ground floor · Select a floor
          </span>

          <h1
            style={{ animationDelay: "0.16s" }}
            className="animate-hero-rise text-[clamp(28px,4.6vw,40px)] font-extrabold leading-[1.04] tracking-[-0.02em] text-ink [text-wrap:balance]"
          >
            The Future of Elevators
          </h1>
        </div>

        {/* the car operating panel — a gunmetal plate seated in the wall */}
        <div
          style={{ animationDelay: "0.24s" }}
          className="w-full animate-hero-rise rounded-[28px] bg-cop-recess p-[7px] shadow-cop-recess"
        >
          <div className="rounded-[22px] bg-cop-face px-4 pb-4 pt-3.5 shadow-cop-face">
            {/* LCD floor indicator — idles on G, flicks to the target, arrow resolves */}
            <div
              aria-hidden
              className="relative mb-4 flex h-[74px] items-center justify-center gap-3.5 overflow-hidden rounded-[13px] bg-lcd px-5 shadow-lcd after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:h-1/2 after:bg-lcd-glass after:content-[''] before:pointer-events-none before:absolute before:inset-0 before:bg-scanlines before:content-['']"
            >
              <span
                className={cn(
                  "text-[15px] leading-none transition-colors duration-200",
                  chosen
                    ? "text-[#37e07d] [text-shadow:0_0_10px_rgba(55,224,125,0.85),0_0_22px_rgba(55,224,125,0.4)]"
                    : "text-[#1f6b40]"
                )}
              >
                ▲
              </span>
              {/* ghost 8 behind = the unlit seven-segment cells; the live digit sits on top */}
              <span className="relative inline-flex items-center justify-center">
                <span className="text-[34px] font-extrabold leading-none tracking-tight text-white/[0.055] [font-variant-numeric:tabular-nums]">
                  8
                </span>
                <span
                  key={lit ?? "G"}
                  className={cn(
                    "absolute inset-0 flex items-center justify-center text-[34px] font-extrabold leading-none tracking-tight text-[#ff4b36] [font-variant-numeric:tabular-nums] [text-shadow:0_0_12px_rgba(255,75,54,0.85),0_0_26px_rgba(255,75,54,0.4)]",
                    chosen && !reduce && "animate-flick"
                  )}
                >
                  {lit ?? "G"}
                </span>
              </span>
              <span className="absolute bottom-[9px] left-1/2 -translate-x-1/2 text-[8.5px] font-semibold uppercase tracking-[0.34em] text-white/35">
                {chosen ? "Going up" : "Select floor"}
              </span>
            </div>

            {/* call buttons — stacked, thumb-reachable, real button anatomy */}
            <nav aria-label="Select a floor" onKeyDown={onKey} className="flex flex-col gap-1.5">
              {FLOORS.map((f, i) => {
                const isLit = lit === f.key;
                const disabled = chosen && !isLit;
                return (
                  <button
                    key={f.key}
                    ref={(el) => {
                      btnRefs.current[i] = el;
                    }}
                    type="button"
                    onClick={() => press(f)}
                    onFocus={() => setFocusIdx(i)}
                    tabIndex={focusIdx === i ? 0 : -1}
                    disabled={disabled}
                    aria-label={`${f.title} — floor ${f.key}`}
                    className={cn(
                      "group flex items-center gap-3.5 rounded-2xl px-2.5 py-2 text-left",
                      "transition-[opacity,transform] duration-200 [transition-timing-function:cubic-bezier(0.23,1,0.32,1)]",
                      f.primary && "mt-1.5",
                      disabled ? "opacity-35" : "hover:-translate-y-px",
                      "disabled:cursor-not-allowed"
                    )}
                  >
                    {/* the cap: proud at rest, sinks 2px on press (fast down / slow settle),
                        ring lights on hover and STAYS lit once chosen */}
                    <span
                      className={cn(
                        // 48px, not 54 — six floors have to clear the fold on a
                        // short phone before the panel starts scrolling
                        "relative flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full text-[18px] font-bold",
                        "[transition-property:transform,box-shadow,color] [transition-duration:260ms] [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)]",
                        "group-active:[transition-duration:120ms] group-active:[transition-timing-function:cubic-bezier(0.22,0.61,0.36,1)] group-active:translate-y-[2px] group-active:shadow-cap-press",
                        f.primary
                          ? cn(
                              "bg-btn-cap-red text-white",
                              isLit ? "shadow-cap-lit" : "shadow-cap-red-rest group-hover:shadow-cap-red-hover"
                            )
                          : cn(
                              "bg-btn-cap",
                              isLit
                                ? "text-brand shadow-cap-lit [text-shadow:0_0_10px_rgba(217,58,43,0.5)]"
                                : "text-[#3a3c40] shadow-cap-rest group-hover:text-brand group-hover:shadow-cap-hover"
                            )
                      )}
                    >
                      {f.key}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="text-[15px] font-bold leading-tight text-ink">{f.title}</span>
                      <span className="mt-0.5 truncate text-[12px] text-[#6a6c70]">{f.desc}</span>
                    </span>
                    {f.primary && (
                      <span
                        aria-hidden
                        className="ml-auto mr-1 text-[14px] leading-none text-brand transition-transform duration-200 group-hover:-translate-y-0.5"
                      >
                        ▲
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelect("")}
          className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-steel transition-colors duration-200 hover:text-brand"
        >
          Skip intro
          <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
        </button>
      </div>
    </div>
  );
}
