import type { ReactNode } from "react";
import { Eyebrow, SectionTitle, WRAP } from "./primitives";
import { EmergencyIcon, FactoryIcon, GroupIcon, IsoIcon, SitesIcon, TeamIcon } from "./icons";

/* FLOOR 2 · WHY SNEHA ELEV8R — Figma 193:139 (1440×803, #FAFAFA).
   A true 3×2 grid (not flex-wrap) so every card in a row shares one height. */

type Card = { icon: ReactNode; title: string; body: string };

const CARDS: Card[] = [
  {
    icon: <IsoIcon />,
    title: "ISO 9001:2015 Certified",
    body: "Our manufacturing and service processes are certified to ISO 9001:2015, ensuring consistent quality from production through installation and inspection.",
  },
  {
    icon: <TeamIcon />,
    title: "In-House Service Team",
    body: "A dedicated in-house team of certified engineers and technicians across three states. No third-party AMC handover — the team that installs also services.",
  },
  {
    icon: <SitesIcon />,
    title: "3,500+ Live AMC Sites",
    body: "A growing post-installation track record since 2017. Proven response times and parts availability at scale.",
  },
  {
    icon: <EmergencyIcon />,
    title: "24/7 Emergency Response",
    body: "For AMC clients, a dedicated breakdown line with structured escalation. Same-day response in Hyderabad metro area.",
  },
  {
    icon: <GroupIcon />,
    title: "Part of the Sneha Group",
    body: "Decades of group operating history across multiple industries gives our customers institutional-grade reliability and continuity.",
  },
  {
    icon: <FactoryIcon />,
    title: "Manufactured in Hyderabad",
    body: "Our factory at Bollaram lets us customise every installation to your civil layout and shorten lead times for South India projects.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="bg-[#fafafa] py-12 lg:py-[55px]">
      <div className={WRAP}>
        <div className="flex flex-col gap-8 lg:gap-[49px]">
          <div className="flex flex-col items-start gap-4 lg:gap-[17px]">
            <Eyebrow floor="FLOOR 2" label="WHY SNEHA ELEV8R" />
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-[80px]">
              <SectionTitle className="lg:w-[640px] lg:shrink-0">
                Manufacturing, installation and service — one team.
              </SectionTitle>
              <p className="font-sans text-[14px] font-normal leading-[1.6] text-[#425748] lg:text-[16px]">
                Six practical advantages that builders, developers and homeowners tell us matter
                most.
              </p>
            </div>
          </div>

          {/* one column on mobile; a fixed 508px two-row grid from lg so both
              desktop rows of cards share a single height */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-[18px] sm:gap-y-[17px] lg:h-[508px] lg:grid-cols-3 lg:grid-rows-2">
            {CARDS.map((c) => (
              <article
                key={c.title}
                className="flex flex-col items-start rounded-[18px] border border-[rgba(23,24,26,0.05)] bg-white p-5 lg:px-[24px] lg:py-[26px]"
              >
                <span className="flex size-10 items-center justify-center rounded-[13px] bg-[#fcedec] lg:size-[46px] [&_svg]:size-[18px] lg:[&_svg]:size-5">
                  {c.icon}
                </span>
                <h3 className="mt-3 font-instrument text-[16px] font-bold leading-[1.2] text-[#17181a] lg:mt-[18px] lg:text-[18px]">
                  {c.title}
                </h3>
                <p className="mt-3 font-instrument text-[13px] font-normal leading-[1.6] text-[#5a5c60] lg:mt-[8px] lg:text-[15px] lg:leading-[1.62]">
                  {c.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
