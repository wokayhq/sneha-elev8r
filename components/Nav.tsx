"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "#products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#trust", label: "Clients" },
];

export default function Nav() {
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
          "pointer-events-auto relative flex items-center justify-between py-[13px] px-[max(24px,calc((100%-1200px)/2))] transition-[background-color,border-color,box-shadow] duration-300",
          solid
            ? "border-b border-[rgba(23,24,26,0.08)] bg-[rgba(255,255,255,0.9)] shadow-[0_12px_34px_rgba(23,24,26,0.08)] backdrop-blur-[16px] backdrop-saturate-150"
            : "border-b border-[rgba(23,24,26,0.06)] bg-[rgba(250,247,241,0.62)] backdrop-blur-[12px] backdrop-saturate-150"
        )}
      >
        <Link href="#hero" className="flex items-center gap-2.5" aria-label="Sneha Elev8r — home">
          <Logo size={30} />
          <span className="text-[20px] font-extrabold leading-[1.04] tracking-[0.08em] text-[#d93a2b] [font-stretch:112%]">
            SNEHA
            <span className="block text-[14px] font-semibold tracking-[0.26em] text-[#8e9094]">
              ELEV8R
            </span>
          </span>
        </Link>

        {/* desktop links */}
        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 gap-7 max-lg:hidden">
          {LINKS.map((l) => (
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
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <Button asChild size="sm" className="h-10 rounded-md px-[22px] text-[13px] max-[440px]:hidden">
            <Link href="#cta">Get a Quote</Link>
          </Button>
          {/* mobile / tablet toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(23,24,26,0.1)] bg-white/70 text-[#17181a] transition-[transform,background-color,border-color] duration-200 hover:border-[rgba(23,24,26,0.2)] active:scale-[0.96] lg:hidden [&_svg]:h-[22px] [&_svg]:w-[22px]"
          >
            {open ? <X strokeWidth={2} /> : <Menu strokeWidth={2} />}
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
              <span className="flex items-center gap-2.5">
                <Logo size={30} />
                <span className="text-[20px] font-extrabold leading-[1.04] tracking-[0.08em] text-[#d93a2b] [font-stretch:112%]">
                  SNEHA
                  <span className="block text-[14px] font-semibold tracking-[0.26em] text-[#8e9094]">ELEV8R</span>
                </span>
              </span>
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
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${70 + i * 40}ms` : "0ms" }}
                  className={cn(
                    "border-b border-[rgba(23,24,26,0.08)] py-[18px] text-[21px] font-semibold text-[#17181a] transition-[color,opacity,transform] duration-300 hover:text-[#d93a2b]",
                    open ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"
                  )}
                >
                  {l.label}
                </Link>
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
