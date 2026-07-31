import Footer from "@/components/Footer";

/* The home page (/) carries its own bespoke chrome — the elevator-lobby intro
   and its own animated <Nav> — so it can't sit inside app/(site). This thin
   layout gives it the one shared Footer without the page importing it directly.
   Nav stays inside the page because it lives within the intro's ride animation. */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
