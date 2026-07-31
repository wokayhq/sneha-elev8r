import Link from "next/link";
import Wordmark from "./Wordmark";

/* FOOTER — Figma 193:417 (1200×278) plus the oversized wordmark below it.
   One shared footer for the whole site: rendered by app/(site)/layout and by
   app/(home)/layout. Light-mode only, no icons in the link columns. */

type FooterLink = { href: string; label: string };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "PRODUCTS",
    links: [
      { href: "/#products", label: "SL Series" },
      { href: "/#products", label: "VL Series" },
      { href: "/#products", label: "RMG Series" },
      { href: "/#products", label: "Compare series" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { href: "/#why", label: "Why Sneha Elev8r" },
      { href: "/services", label: "Services & AMC" },
      { href: "/#projects", label: "Projects" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "REACH US",
    links: [
      { href: "/#cta", label: "Enquire now" },
      { href: "tel:+919100812345", label: "+91 91008 12345" },
      { href: "mailto:sales@snehaelev8r.com", label: "sales@snehaelev8r.com" },
      { href: "/#hero", label: "Kondapur, Hyderabad" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-white pt-12 lg:pt-[107px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 xl:px-[120px]">
        <div className="flex flex-col gap-[9px]">
          {/* 4-across only once there is room for it — the link labels are
              nowrap at that size, and squeezing them earlier clips them */}
          <div className="flex flex-col gap-8 lg:gap-10 xl:flex-row xl:items-start xl:gap-[40px]">
            {/* brand */}
            <div className="flex flex-col items-start gap-[14px] lg:gap-[18px] xl:w-[340px] xl:shrink-0">
              <Link href="/#hero" aria-label="Sneha Elev8r — home">
                {/* the trimmed lockup is 197×68, so 41px tall lands it at the
                    120×41 Figma draws — no cropping needed */}
                <Wordmark height={34} className="lg:hidden" />
                <Wordmark height={41} className="hidden lg:block" />
              </Link>
              <p className="max-w-[350px] font-instrument text-[13px] font-normal leading-[1.6] text-[rgba(98,98,98,0.55)] lg:max-w-[300px] lg:text-[14px] lg:leading-[1.65]">
                Engineered in Hyderabad, installed across South India. A flagship brand of the Sneha
                Group — manufacturing, installation and in-house service under one team.
              </p>
            </div>

            {/* stacked on mobile (Figma 220:367), three across from sm;
                `xl:contents` dissolves this wrapper so the navs become direct
                children of the row above */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8 xl:contents">
              {COLUMNS.map((col) => (
              <nav
                key={col.title}
                aria-label={col.title}
                className="flex min-w-0 flex-1 flex-col items-start"
              >
                <h2 className="whitespace-nowrap font-instrument text-[11px] font-semibold leading-normal tracking-[2.2px] text-[rgba(0,0,0,0.5)]">
                  {col.title}
                </h2>
                <ul className="mt-2 flex flex-col gap-2 lg:mt-[14px] lg:gap-[12px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="font-instrument text-[14.5px] font-normal leading-normal text-[rgba(0,0,0,0.82)] transition-colors duration-200 hover:text-[#ee3035] xl:whitespace-nowrap"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              ))}
            </div>
          </div>

          <div className="h-8 lg:h-[52px]" />

          <div className="flex flex-col gap-2 border-t border-[rgba(0,0,0,0.12)] py-5 font-instrument text-[11px] font-normal leading-normal tracking-[0.88px] text-[rgba(0,0,0,0.5)] sm:flex-row sm:items-center sm:justify-between lg:py-[22px]">
            <p>© 2026 Sneha Elevators LLP. All rights reserved.</p>
            <p>Kondapur, Hyderabad — 500084 · Telangana, India</p>
          </div>
        </div>

        {/* oversized wordmark — decorative, and desktop-only: it needs a single
            line to read as a wordmark and the mobile frame omits it entirely */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden select-none whitespace-nowrap pb-[10px] pt-[45px] text-center font-instrument text-[clamp(48px,10.82vw,156px)] font-bold leading-[0.93] tracking-[-0.01em] text-[rgba(23,24,26,0.05)] lg:block"
        >
          SNEHA ELEV8R
        </div>
      </div>
    </footer>
  );
}
