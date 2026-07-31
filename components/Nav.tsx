"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Wordmark from "./Wordmark";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronDown, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/* `children` turns a nav item into a hover/focus mega-menu: the product list on
   the left, one preview image on the right that follows whatever row is active.

   A list-plus-one-preview beats a grid of five thumbnails here for two reasons.
   It keeps the panel calm — five photos competing at 200px each is noise — and
   only one image is on screen at a time, so the row you are pointing at is the
   one being illustrated. `series` is the internal name, kept as the secondary
   label so the sales team's vocabulary still resolves. */
type NavChild = {
  href: string;
  label: string;
  series: string;
  blurb: string;
  img: string;
};

const PRODUCTS: NavChild[] = [
  {
    href: "/products/sl-series",
    label: "Home & Villa Lifts",
    series: "SL Series",
    blurb: "Elegant lifts for villas and existing homes.",
    img: "/figma/prod-sl.jpg",
  },
  {
    href: "/#products",
    label: "Hospitals Lifts",
    series: "Bed & stretcher",
    blurb: "High-capacity clinical and sterile transit.",
    img: "/figma/sl/app-hospitals.png",
  },
  {
    href: "/#products",
    label: "Small Apartments Lifts",
    series: "VL Series",
    blurb: "Smart, space-efficient elevators.",
    img: "/figma/prod-vl.jpg",
  },
  {
    href: "/#products",
    label: "High-Rises",
    series: "RMG Series",
    blurb: "Performance and economy for mid-to-high-rise.",
    img: "/figma/prod-rmg.jpg",
  },
  {
    // TODO(assets): no goods/freight photograph exists yet — this borrows the
    // installation shot. Swap in a real service-lift image when there is one.
    href: "/#products",
    label: "Heavy duty Service Lifts",
    series: "Goods & freight",
    blurb: "Built for load, volume and constant duty.",
    img: "/figma/svc-install.png",
  },
];

const LINKS: { href: string; label: string; children?: NavChild[] }[] = [
  { href: "/", label: "Home" },
  { href: "#products", label: "Products", children: PRODUCTS },
  { href: "/services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#trust", label: "Clients" },
];

/* Desktop dropdown for a nav item that has children.

   Hover is the primary trigger, but hover alone is not an interface: the trigger
   is a real button with aria-expanded, opens on keyboard focus, closes on Escape
   (returning focus to itself) and on outside click, and toggles on tap so touch
   devices — which never fire a usable hover — can still reach it. Closing is
   delayed ~120ms so the pointer can cross the gap into the panel without the menu
   flickering shut. */
function NavMenu({ label, items }: { label: string; items: NavChild[] }) {
  const [open, setOpen] = useState(false);
  /** which row the preview is illustrating; resets to the first on close */
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => cancelClose, []);

  // outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={() => {
        scheduleClose();
        setActive(0);
      }}
      // focus moving anywhere outside the wrapper closes it, so tabbing past the
      // last item behaves like clicking away
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onFocus={() => setOpen(true)}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={cn(
          "relative flex items-center gap-1 py-1 text-[15px] font-semibold transition-colors",
          "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#d93a2b] after:transition-[width] after:duration-300",
          open ? "text-[#d93a2b] after:w-full" : "text-[#2a2b2e] after:w-0 hover:text-[#d93a2b]"
        )}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          strokeWidth={2.25}
          className={cn(
            "size-[14px] transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {/* pt-3 is the hover bridge between trigger and panel */}
      <div
        className={cn(
          "absolute left-1/2 top-full w-[min(660px,calc(100vw-48px))] -translate-x-1/2 pt-3 transition-[opacity,transform] duration-200 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0 motion-reduce:translate-y-0"
        )}
      >
        <div
          // hidden from the a11y tree while closed so its links leave the tab order
          {...(!open && { hidden: true })}
          className="rounded-[20px] border border-[rgba(23,24,26,0.07)] bg-white p-2.5 shadow-[0_24px_64px_-12px_rgba(23,24,26,0.18),0_2px_6px_rgba(23,24,26,0.04)]"
        >
          <div className="flex gap-2.5">
            <ul className="flex w-[290px] shrink-0 flex-col gap-0.5">
              {items.map((item, i) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setOpen(false)}
                    // rows stagger in behind the panel, 34ms apart
                    style={{ transitionDelay: open ? `${i * 34}ms` : "0ms" }}
                    className={cn(
                      "group/row flex items-center justify-between gap-3 rounded-[13px] px-3 py-2.5 transition-[background-color,opacity,transform] duration-200 [transition-timing-function:cubic-bezier(0.23,1,0.32,1)] active:scale-[0.985]",
                      active === i ? "bg-[#fdf2f0]" : "bg-transparent",
                      open
                        ? "translate-y-0 opacity-100"
                        : "translate-y-1 opacity-0 motion-reduce:translate-y-0"
                    )}
                  >
                    <span className="flex min-w-0 flex-col">
                      <span
                        className={cn(
                          "font-instrument text-[14.5px] font-semibold leading-tight transition-colors duration-200",
                          active === i ? "text-[#d93a2b]" : "text-[#17181a]"
                        )}
                      >
                        {item.label}
                      </span>
                      <span className="mt-0.5 font-sans text-[11.5px] leading-tight text-[#8b949e]">
                        {item.series}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      strokeWidth={2.25}
                      className={cn(
                        "size-[13px] shrink-0 -rotate-90 text-[#d93a2b] transition-[opacity,transform] duration-200 [transition-timing-function:cubic-bezier(0.23,1,0.32,1)]",
                        active === i
                          ? "translate-x-0 opacity-100"
                          : "-translate-x-1 opacity-0 motion-reduce:translate-x-0"
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>

            {/* preview — one image at a time. All five are stacked and crossfaded
                rather than swapping a single `src`, so there is never a flash of
                an unloaded image. The 2px blur on the outgoing frame bridges the
                crossfade: without it you read two overlapping photos instead of
                one changing photo. */}
            <div className="relative w-[298px] shrink-0 overflow-hidden rounded-[15px] bg-[#f4f1e8]">
              {items.map((item, i) => (
                <Image
                  key={item.label}
                  src={item.img}
                  alt=""
                  fill
                  sizes="238px"
                  className={cn(
                    "object-cover transition-[opacity,filter,transform] duration-200 [transition-timing-function:cubic-bezier(0.23,1,0.32,1)]",
                    active === i
                      ? "scale-100 opacity-100 blur-0"
                      : "scale-[1.03] opacity-0 blur-[2px] motion-reduce:scale-100"
                  )}
                />
              ))}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,transparent_38%,rgba(12,12,14,0.72)_100%)]"
              />
              <p className="absolute inset-x-0 bottom-0 p-3.5 font-sans text-[12px] leading-snug text-white/90">
                {items[active]?.blurb}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* `onLogoClick` is how the home page takes the logo back to the elevator lobby
   without a navigation — it just re-arms the intro. Pages that don't own the
   lobby (everything under app/(site)) omit it and the logo becomes a plain link
   to `/`, which lands in the lobby anyway since the home page always boots there. */
export default function Nav({ onLogoClick }: { onLogoClick?: () => void }) {
  // subtle cream frost over the hero, solid white once scrolled into the page
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // portal target only exists after mount (avoids SSR document access)
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight - 72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // lock the mobile panel closed once we grow past the breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  // freeze the page behind the full-screen menu while it's open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="pointer-events-none sticky top-0 z-50">
      <nav
        aria-label="Main"
        className={cn(
          // 20px gutters on mobile so the nav lines up with the page content
          "pointer-events-auto relative flex items-center justify-between py-[13px] px-5 transition-[background-color,border-color,box-shadow] duration-300 md:px-[max(24px,calc((100%-1200px)/2))]",
          solid
            ? "border-b border-[rgba(23,24,26,0.08)] bg-[rgba(255,255,255,0.9)] shadow-[0_12px_34px_rgba(23,24,26,0.08)] backdrop-blur-[16px] backdrop-saturate-150"
            // white frost, not the old cream — the hero behind it is white now,
            // and a warm tint left a visible band across the top of the page
            : "border-b border-[rgba(23,24,26,0.06)] bg-[rgba(255,255,255,0.72)] backdrop-blur-[12px] backdrop-saturate-150"
        )}
      >
        {onLogoClick ? (
          <button
            type="button"
            onClick={onLogoClick}
            className="flex items-center transition-transform duration-200 active:scale-[0.97]"
            aria-label="Sneha Elev8r — back to the lobby"
          >
            <Wordmark height={34} />
          </button>
        ) : (
          <Link href="/" className="flex items-center" aria-label="Sneha Elev8r — back to the lobby">
            <Wordmark height={34} />
          </Link>
        )}

        {/* desktop links */}
        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-7 max-lg:hidden">
          {LINKS.map((l) =>
            l.children ? (
              <NavMenu key={l.label} label={l.label} items={l.children} />
            ) : (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "relative py-1 text-[15px] font-semibold text-[#2a2b2e] transition-colors hover:text-[#d93a2b]",
                  "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[#d93a2b] after:transition-[width] after:duration-300 hover:after:w-full"
                )}
              >
                {l.label}
              </Link>
            )
          )}
        </div>

        <div className="flex items-center gap-3 md:gap-2.5">
          {/* Figma's mobile header (219:6922) keeps this CTA at 390px — it used
              to be hidden below 440px, which dropped it on every phone */}
          <Button
            asChild
            size="sm"
            className="h-auto rounded-[6px] bg-[#ec372a] px-3 py-2 text-[12px] font-bold hover:bg-[#d62a2f] md:h-10 md:rounded-md md:px-[22px] md:py-0 md:text-[13px]"
          >
            <Link href="#cta">Get a Quote</Link>
          </Button>
          {/* mobile / tablet toggle — 36px rounded square with three bars (219:6924) */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-9 flex-col items-center justify-center gap-[4px] rounded-[8px] border border-[rgba(23,24,26,0.06)] bg-white p-2 text-[#181a1f] transition-[transform,border-color] duration-200 hover:border-[rgba(23,24,26,0.2)] active:scale-[0.96] lg:hidden"
          >
            {open ? (
              <X strokeWidth={2} className="size-[18px]" />
            ) : (
              <>
                <span className="h-[2px] w-[18px] rounded-[1px] bg-[#181a1f]" />
                <span className="h-[2px] w-[18px] rounded-[1px] bg-[#181a1f]" />
                <span className="h-[2px] w-[18px] rounded-[1px] bg-[#181a1f]" />
              </>
            )}
          </button>
        </div>

      </nav>

      {/* mobile / tablet full-screen menu — portalled to <body> so it escapes the
          nav's backdrop-filter and the page's transform, both of which would
          otherwise trap position:fixed and stop it covering the viewport */}
      {mounted &&
        createPortal(
          <div
            className={cn(
              "fixed inset-0 z-[100] flex flex-col bg-white transition-opacity duration-300 [transition-timing-function:var(--ease-out)] lg:hidden",
              open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
            )}
          >
            {/* overlay's own bar — mirrors the nav so the logo + close stay put */}
            <div className="flex items-center justify-between px-[max(24px,calc((100%-1200px)/2))] py-[13px]">
              {onLogoClick ? (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onLogoClick();
                  }}
                  className="flex items-center"
                  aria-label="Sneha Elev8r — back to the lobby"
                >
                  <Wordmark height={34} />
                </button>
              ) : (
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="flex items-center"
                  aria-label="Sneha Elev8r — back to the lobby"
                >
                  <Wordmark height={34} />
                </Link>
              )}
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(23,24,26,0.1)] bg-white text-[#17181a] transition-[transform,border-color] duration-200 hover:border-[rgba(23,24,26,0.2)] active:scale-[0.96] [&_svg]:h-[22px] [&_svg]:w-[22px]"
              >
                <X strokeWidth={2} />
              </button>
            </div>

            <div className="flex flex-1 flex-col px-[max(24px,calc((100%-1200px)/2))] pb-[max(28px,env(safe-area-inset-bottom))] pt-4">
              {LINKS.map((l, i) => (
                <div
                  key={l.label}
                  style={{ transitionDelay: open ? `${70 + i * 40}ms` : "0ms" }}
                  className={cn(
                    "border-b border-[rgba(23,24,26,0.08)] transition-[opacity,transform] duration-300",
                    open ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"
                  )}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-[18px] text-[21px] font-semibold text-[#17181a] transition-colors duration-200 hover:text-[#d93a2b]"
                  >
                    {l.label}
                  </Link>
                  {/* no hover on touch, so children are listed inline rather than
                      hidden behind a disclosure */}
                  {l.children ? (
                    <ul className="-mt-1 flex flex-col gap-1 pb-4">
                      {l.children.map((c) => (
                        <li key={c.label}>
                          <Link
                            href={c.href}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 rounded-[12px] py-2 transition-colors duration-200 hover:bg-[#fdf2f0]"
                          >
                            <span className="relative block h-[44px] w-[64px] shrink-0 overflow-hidden rounded-[8px] bg-[#f4f1e8]">
                              <Image
                                src={c.img}
                                alt=""
                                fill
                                sizes="64px"
                                className="object-cover"
                              />
                            </span>
                            <span className="flex min-w-0 flex-col">
                              <span className="font-instrument text-[15px] font-semibold leading-tight text-[#17181a]">
                                {c.label}
                              </span>
                              <span className="mt-0.5 font-sans text-[11.5px] leading-tight text-[#8b949e]">
                                {c.series}
                              </span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
              <Button asChild size="lg" className="mt-8 w-full">
                <Link href="#cta" onClick={() => setOpen(false)}>Get a Quote</Link>
              </Button>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
