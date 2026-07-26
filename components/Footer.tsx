import Link from "next/link";
import Logo from "./Logo";

const WRAP = "mx-auto w-[min(1200px,100%-48px)]";

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h5 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">{title}</h5>
      {links.map(([href, label]) => (
        <Link key={label} href={href} className="block py-1.5 text-[14.5px] text-white/[0.82] transition-[color,translate] duration-200 hover:text-white hover:[translate:3px_0]">
          {label}
        </Link>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-[#17181a] pt-[88px] text-white">
      <div className={WRAP}>
        <div className="grid grid-cols-[340px_1fr_1fr_1fr] gap-10 max-[680px]:grid-cols-2">
          <div className="max-w-[340px] max-[680px]:col-span-2">
            <div className="mb-[18px] flex items-center gap-2.5 text-[16px] font-bold tracking-[0.08em] text-white">
              <Logo size={26} />
              <span><b className="font-bold text-[#ff4b36]">SNEHA</b> ELEV8R</span>
            </div>
            <p className="max-w-[300px] text-[14px] leading-[1.65] text-white/55">
              Engineered in Hyderabad, installed across South India. A flagship brand of the Sneha Group — manufacturing, installation and in-house service under one team.
            </p>
          </div>
          <FooterCol title="Products" links={[["#products", "SL Series"], ["#products", "VL Series"], ["#products", "RMG Series"], ["#products", "Compare series"]]} />
          <FooterCol title="Company" links={[["#why", "Why Sneha Elev8r"], ["#services", "Services & AMC"], ["#projects", "Projects"], ["#faq", "FAQ"]]} />
          <FooterCol title="Reach us" links={[["#cta", "Enquire now"], ["tel:+919100812345", "+91 91008 12345"], ["mailto:sales@snehaelev8r.com", "sales@snehaelev8r.com"], ["#hero", "Kondapur, Hyderabad"]]} />
        </div>
        <div className="mt-[52px] flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.12] py-[22px] text-[11px] tracking-[0.08em] text-white/50 max-[680px]:justify-start">
          <span>© 2026 Sneha Elevators LLP. All rights reserved.</span>
          <span>Kondapur, Hyderabad — 500084 · Telangana, India</span>
        </div>
      </div>
      <div className="select-none pb-2 text-center text-[clamp(60px,15vw,190px)] font-bold leading-[0.8] tracking-[-0.02em] text-white/[0.05]" aria-hidden="true">
        SNEHA ELEV8R
      </div>
    </footer>
  );
}
