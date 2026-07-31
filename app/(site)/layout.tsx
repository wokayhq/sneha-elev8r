import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

/* Shared chrome for standard content pages. Any page placed under app/(site)/
   inherits the site nav + footer automatically — no per-page wiring. The home
   page (/) and /v2 sit outside this group because they carry bespoke chrome. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* First focusable element on the page, so keyboard users can jump the nav.
          Off-screen until focused; pages under this group expose <main id="main">. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-instrument focus:text-[14px] focus:font-semibold focus:text-ink focus:shadow-soft focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-brand"
      >
        Skip to content
      </a>
      <Nav />
      {children}
      <Footer />
    </>
  );
}
