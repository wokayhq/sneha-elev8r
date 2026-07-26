import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

/* Shared chrome for standard content pages. Any page placed under app/(site)/
   inherits the site nav + footer automatically — no per-page wiring. The home
   page (/) and /v2 sit outside this group because they carry bespoke chrome. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      {children}
      <Footer />
    </>
  );
}
