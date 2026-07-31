import Image from "next/image";
import { cn } from "@/lib/utils";
import { Eyebrow, SectionTitle, WRAP } from "./primitives";
import { CheckGlyph } from "./icons";

/* FLOOR 3 · OUR SERVICES — Figma 193:214 (1440×1231).
   Three 288px bands: a 560px tinted illustration panel beside a 560px content
   column. The illustration keeps its exported pixel size and is centred in the
   panel — it is not stretched to fill. No right-hand paragraph in this header. */

type Band = {
  number: string;
  title: string;
  desc: string;
  points: string[];
  img: string;
  /** the frame Figma draws the illustration in, inside the 560×288 panel */
  w: number;
  h: number;
  /** its height inside the shorter 350×180 mobile panel */
  mh: number;
  /* Band 01's fill is a wider source that Figma both crops AND clips to an
     86.794px radius — the clip is what removes the stray "01" in the top-right
     corner and the red blob in the bottom-left. Bands 02/03 are plain cover
     fills whose source aspect already matches their frame. */
  inset?: { className: string; img: React.CSSProperties };
};

const BAND_01_INSET = {
  className: "rounded-[86.794px]",
  img: { left: "-7.08%", top: "-0.04%", width: "114.59%", height: "100.08%" },
} as const;

const BANDS: Band[] = [
  {
    number: "01",
    title: "New Installation",
    desc: "End-to-end installation of new elevators from our manufacturing facility. Site survey, civil verification, electrical coordination, commissioning, and handover.",
    points: [
      "Free site survey and proposal",
      "Civil drawing verification",
      "Commissioning and BIS handover",
      "3 months of free service",
    ],
    img: "/figma/svc-install.png",
    w: 374.5,
    h: 204.127,
    mh: 114,
    inset: BAND_01_INSET,
  },
  {
    number: "02",
    title: "Maintenance & Repair",
    desc: "Quick, efficient repair to restore elevator operation. Available for AMC customers and as standalone callouts.",
    points: [
      "Breakdown troubleshooting",
      "Genuine spare-parts replacement",
      "Rapid response by trained technicians",
      "Transparent labour and parts pricing",
    ],
    img: "/figma/svc-maintain.png",
    w: 270.35,
    h: 178.316,
    mh: 134,
  },
  {
    number: "03",
    title: "Modernisation & Upgrades",
    desc: "Upgrade ageing elevators with modern technology for better performance, safety and energy efficiency. Suitable for elevators 10+ years old.",
    points: [
      "Control panel and VVVF drive upgrades",
      "Cabin and interior refresh",
      "Safety system enhancement",
      "Manual-to-automatic conversion",
    ],
    img: "/figma/svc-modernise.png",
    w: 279.672,
    h: 181.97,
    mh: 122,
  },
];

export default function OurServices() {
  return (
    <section id="services" className="bg-white pb-12 pt-12 lg:pb-[64px] lg:pt-[53px]">
      <div className={WRAP}>
        <div className="flex flex-col gap-8 lg:gap-[52px]">
          <div className="flex max-w-[720px] flex-col items-start gap-4">
            <Eyebrow floor="FLOOR 3" label="OUR SERVICES" />
            <SectionTitle className="lg:w-[560px]">End-to-end elevator service solutions.</SectionTitle>
          </div>

          <div className="flex flex-col gap-7 lg:gap-[22px]">
            {BANDS.map((b) => (
              <div key={b.number} className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-[57px]">
                <div className="flex h-[180px] w-full shrink-0 items-center justify-center overflow-hidden rounded-[30px] border border-[rgba(0,0,0,0.09)] bg-[#fffcfc] lg:h-[288px] lg:w-[560px] lg:max-w-[560px]">
                  {/* sized by height so the illustration scales into the shorter
                      mobile panel without distorting; aspect comes from the frame */}
                  <span
                    style={
                      {
                        aspectRatio: `${b.w} / ${b.h}`,
                        "--mh": `${b.mh}px`,
                        "--dw": `${b.w}px`,
                      } as React.CSSProperties
                    }
                    className={cn(
                      "relative block h-[var(--mh)] w-auto max-w-full shrink-0 overflow-hidden lg:h-auto lg:w-[var(--dw)]",
                      b.inset?.className,
                    )}
                  >
                    {b.inset ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={b.img}
                        alt=""
                        style={b.inset.img}
                        className="pointer-events-none absolute max-w-none"
                      />
                    ) : (
                      <Image src={b.img} alt="" fill sizes="560px" className="object-cover" />
                    )}
                  </span>
                </div>

                <div className="flex w-full flex-col gap-4 lg:w-[560px] lg:gap-[34px]">
                  <div className="flex flex-col gap-1 lg:gap-px">
                    <div className="flex items-center gap-2 whitespace-nowrap leading-normal text-black lg:gap-4">
                      <span className="font-instrument text-[20px] font-normal lg:text-[32px]">
                        {b.number}
                      </span>
                      <h3 className="font-instrument text-[18px] font-bold lg:text-[24px]">
                        {b.title}
                      </h3>
                    </div>
                    <p className="font-sans text-[13px] font-normal leading-[1.6] text-[#727272] lg:text-[15px]">
                      {b.desc}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-2 lg:gap-[12px]">
                    {b.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 lg:gap-[12px]">
                        <CheckGlyph className="shrink-0" />
                        <span className="font-sans text-[13px] font-normal leading-normal text-[#595959] lg:text-[14px]">
                          {pt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
