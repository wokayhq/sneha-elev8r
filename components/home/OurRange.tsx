import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow, SectionTitle, WRAP } from "./primitives";
import { BestForIcon, CapacityIcon, DriveIcon, HomeChipIcon } from "./icons";

/* FLOOR 1 · OUR RANGE — Figma 193:10 (1440×932).
   Three 384×630 product cards. The card is a fixed-height canvas: the photo
   bleeds off the top edge, the navy chip straddles the photo's bottom edge, the
   copy block is pinned at 247px and the CTA is pinned to the card's foot, so
   all three cards line up row-for-row regardless of how their copy wraps. */

type Spec = { label: string; value: string; icon: ReactNode };
type Product = {
  series: string;
  title: string;
  kicker: string;
  blurb: string;
  blurbWidth: string;
  img: string;
  specs: Spec[];
  cta: string;
  featured?: boolean;
};

const PRODUCTS: Product[] = [
  {
    series: "[ SERIES 01 ]",
    title: "SL Series",
    kicker: "HOME & VILLA ELEVATOR",
    blurb: "Elegant lifts for villas and existing homes",
    blurbWidth: "lg:max-w-[232px]",
    img: "/figma/prod-sl.jpg",
    specs: [
      { label: "DRIVE", value: "Compact MRL", icon: <DriveIcon /> },
      { label: "CAPACITY", value: "Up to 272 kg", icon: <CapacityIcon /> },
      { label: "BEST FOR", value: "Villas & duplexes", icon: <BestForIcon /> },
    ],
    cta: "Explore SL Series",
  },
  {
    series: "[ SERIES 02 ]",
    title: "VL Series",
    kicker: "RESIDENTIAL ELEVATOR",
    blurb: "Smart, space-efficient elevators",
    blurbWidth: "lg:max-w-[195px]",
    img: "/figma/prod-vl.jpg",
    specs: [
      { label: "DRIVE", value: "Machine-Room-Less", icon: <DriveIcon /> },
      { label: "CAPACITY", value: "4–30 persons", icon: <CapacityIcon /> },
      { label: "BEST FOR", value: "Apartments & offices", icon: <BestForIcon /> },
    ],
    cta: "Explore VL Series",
  },
  {
    series: "[ SERIES 03 ]",
    title: "RMG Series",
    kicker: "HIGHRISE ELEVATOR",
    blurb: "Performance and economy for mid-to-high-rise",
    blurbWidth: "lg:max-w-[241px]",
    img: "/figma/prod-rmg.jpg",
    specs: [
      { label: "DRIVE", value: "Gearless traction", icon: <DriveIcon /> },
      { label: "CAPACITY", value: "4–30 persons", icon: <CapacityIcon /> },
      { label: "BEST FOR", value: "Mid to high-rise", icon: <BestForIcon /> },
    ],
    cta: "Explore RMG Series",
    featured: true,
  },
];

export default function OurRange() {
  return (
    /* mobile 36/48 padding; desktop 55 + 815 (content) + 62 = Figma's 932 */
    <section id="products" className="bg-white pb-12 pt-9 lg:pb-[62px] lg:pt-[55px]">
      <div className={WRAP}>
        <div className="flex flex-col gap-8 lg:gap-[50px]">
          {/* header — stacked on mobile; headline left / copy bottom-right on desktop */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="flex max-w-[700px] flex-col items-start gap-4">
              <Eyebrow floor="FLOOR 1" label="OUR RANGE" />
              <SectionTitle>Built for villas, apartments, offices &amp; hospitals.</SectionTitle>
            </div>
            <p className="font-sans text-[14px] font-normal leading-[1.6] text-[#5c5b57] lg:w-[497px] lg:shrink-0 lg:text-[15px] lg:leading-[1.7]">
              Three product series cover residential through high-rise commercial. Every
              installation is custom-engineered to the building’s civil layout, usage pattern and
              power conditions.
            </p>
          </div>

          {/* cards */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-[23px] lg:grid-cols-3">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.title} product={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product: p }: { product: Product }) {
  return (
    /* Mobile stacks in normal flow so a blurb that wraps on a narrow phone just
       makes the card taller. From lg the card becomes the fixed 630px canvas
       Figma draws, with the copy pinned at 247px and the CTA at the foot, so all
       three cards line up row-for-row. */
    <article className="relative flex flex-col overflow-hidden rounded-[17px] border border-[#e9e9e9] bg-white lg:block lg:h-[630px]">
      {/* photo — 180px on mobile, 205px of a taller crop on desktop */}
      <div className="relative h-[180px] w-full shrink-0 overflow-hidden lg:absolute lg:inset-x-0 lg:top-0 lg:h-[205px]">
        <Image
          src={p.img}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px"
          className="object-cover object-center"
        />
      </div>

      {/* navy chip — inside the photo on mobile, straddling its lower edge on desktop */}
      <div className="absolute left-3 top-[124px] flex size-9 items-center justify-center rounded-[12px] bg-[#1c2740] lg:left-[17px] lg:top-[187.5px] lg:size-[44px] [&_svg]:size-[18px] lg:[&_svg]:size-[21px]">
        <HomeChipIcon />
      </div>

      {/* copy block */}
      <div className="flex flex-col gap-4 px-4 pt-4 lg:absolute lg:left-[17px] lg:right-[31px] lg:top-[247px] lg:gap-[22px] lg:px-0 lg:pt-0">
        <div className="flex flex-col gap-2 lg:gap-4">
          <div className="flex flex-col gap-[4px] whitespace-nowrap leading-normal">
            <p className="font-instrument text-[11px] font-medium tracking-[0.66px] text-[#ee3035]">
              {p.series}
            </p>
            <p className="font-instrument text-[22px] font-bold text-[#1a1a1a] lg:text-[24px]">
              {p.title}
            </p>
            <p className="font-instrument text-[10px] font-bold tracking-[1.4px] text-[#5c5b57]">
              {p.kicker}
            </p>
          </div>
          {/* full-width single line on mobile; wraps to Figma's desktop width at lg */}
          <p
            className={cn(
              "font-instrument text-[14px] font-semibold leading-[1.31] text-black",
              p.blurbWidth,
            )}
          >
            {p.blurb}
          </p>
        </div>

        <ul className="flex flex-col gap-[10px] lg:gap-[14px]">
          {p.specs.map((s) => (
            <li key={s.label} className="flex items-center gap-[12px]">
              <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] border border-[rgba(98,98,98,0.16)] bg-white">
                {s.icon}
              </span>
              <span className="flex min-w-0 flex-col gap-[2px] whitespace-nowrap leading-normal">
                <span className="font-sans text-[10px] font-normal text-[#8e8d88]">{s.label}</span>
                <span className="font-spec text-[13px] font-semibold text-[#1a1a1a]">{s.value}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA — last in flow on mobile, pinned to the card foot from lg */}
      <Link
        href="#cta"
        className={cn(
          "m-4 mt-5 flex h-[44px] items-center justify-center rounded-[13px] font-sans text-[14px] font-bold transition-colors duration-200 lg:absolute lg:bottom-[15px] lg:left-[17px] lg:right-[17px] lg:m-0 lg:h-[49px]",
          p.featured
            ? "bg-[#ee3035] text-white hover:bg-[#d62a2f]"
            : "border border-[rgba(0,0,0,0.06)] bg-[#fafafa] text-[#1a1a1a] hover:bg-[#f2f2f2]",
        )}
      >
        {p.cta}
      </Link>
    </article>
  );
}
