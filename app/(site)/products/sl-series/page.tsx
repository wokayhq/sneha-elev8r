import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { SlHero } from "@/components/sl-series/SlHero";
import { KeyHighlights } from "@/components/sl-series/KeyHighlights";
import { Applications } from "@/components/sl-series/Applications";
import { Personalisation } from "@/components/sl-series/Personalisation";
import { HowItWorks } from "@/components/sl-series/HowItWorks";
import { WeWorkFast } from "@/components/sl-series/WeWorkFast";
import { SlSeriesCta } from "@/components/sl-series/SlSeriesCta";
import { DoorOptions } from "@/components/sl-series/DoorOptions";
import { DesignerSheets } from "@/components/sl-series/DesignerSheets";
import { SmartControls } from "@/components/sl-series/SmartControls";
import { TechnicalSpecs } from "@/components/sl-series/TechnicalSpecs";
import { Safety } from "@/components/sl-series/Safety";
import { technicalSpecs } from "@/lib/sl-series-content";

/* /products/sl-series — Figma frame "SL Series" (267:11596), page "prod ready".
   Sections [1]–[11] live in components/sl-series; the frame's header, CTA panel
   and footer are the site's existing shared chrome (<Nav> and <Footer> come from
   app/(site)/layout, the FLOOR 7 · ENQUIRE panel is <EnquireCta>), so they are
   reused rather than forked. */

export const metadata: Metadata = {
  title: "SL Series home lift — machine-room-less, pitless | Sneha Elev8r",
  description:
    "The SL Series is a machine-room-less, pitless home lift for villas, duplexes and existing structures. 240–400 kg, up to 6 stops, single-phase power and around 30% less energy than conventional systems.",
  alternates: { canonical: "/products/sl-series" },
  openGraph: {
    type: "website",
    url: "/products/sl-series",
    siteName: "Sneha Elev8r",
    title: "SL Series home lift — machine-room-less, pitless | Sneha Elev8r",
    description:
      "A machine-room-less, pitless home lift for villas, duplexes and existing structures. Installed in days, not weeks — backed by a 5-year warranty.",
    images: [{ url: "/figma/sl/hero-home-lift.png", width: 1648, height: 954 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SL Series home lift | Sneha Elev8r",
    description:
      "Machine-room-less, pitless home lift for villas and duplexes. 240–400 kg, up to 6 stops, 5-year warranty.",
    images: ["/figma/sl/hero-home-lift.png"],
  },
};

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Kondapur",
  addressLocality: "Hyderabad",
  addressRegion: "Telangana",
  postalCode: "500084",
  addressCountry: "IN",
} as const;

/* Organization + Product + LocalBusiness in one @graph so the three nodes can
   reference each other instead of repeating the brand. Product properties are
   generated from the same spec table the page renders, so they cannot drift. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://snehaelev8r.com/#organization",
      name: "Sneha Elev8r",
      legalName: "Sneha Elevators LLP",
      url: "https://snehaelev8r.com",
      email: "sales@snehaelev8r.com",
      telephone: "+91-91008-12345",
      address: ADDRESS,
      areaServed: "South India",
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://snehaelev8r.com/#localbusiness",
      name: "Sneha Elev8r",
      parentOrganization: { "@id": "https://snehaelev8r.com/#organization" },
      url: "https://snehaelev8r.com",
      telephone: "+91-91008-12345",
      email: "sales@snehaelev8r.com",
      address: ADDRESS,
    },
    {
      "@type": "Product",
      "@id": "https://snehaelev8r.com/products/sl-series#product",
      name: "SL Series",
      category: "Home elevator",
      description:
        "Machine-room-less (MRL) and pitless home lift for villas, duplexes and existing structures. Runs on single-phase power with the motor housed inside the hoistway.",
      brand: { "@id": "https://snehaelev8r.com/#organization" },
      manufacturer: { "@id": "https://snehaelev8r.com/#organization" },
      image: "https://snehaelev8r.com/figma/sl/hero-home-lift.png",
      additionalProperty: technicalSpecs.columns.flat().map((row) => ({
        "@type": "PropertyValue",
        name: row.label,
        value: row.value,
      })),
    },
  ],
};

export default function SlSeriesPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* the hero is the LCP element, so it renders without a reveal wrapper */}
      <SlHero />

      <Reveal>
        <KeyHighlights />
      </Reveal>
      <Reveal>
        <Applications />
      </Reveal>
      <Reveal>
        <Personalisation />
      </Reveal>
      <Reveal>
        <HowItWorks />
      </Reveal>
      <Reveal>
        <WeWorkFast />
      </Reveal>
      <Reveal>
        <DoorOptions />
      </Reveal>
      <Reveal>
        <DesignerSheets />
      </Reveal>
      <Reveal>
        <SmartControls />
      </Reveal>
      <Reveal>
        <TechnicalSpecs />
      </Reveal>
      <Reveal>
        <Safety />
      </Reveal>

      {/* [12] CTA — the frame's own redesigned panel (290:327). Supersedes the
          shared FLOOR 7 · ENQUIRE band, which the home page still uses. */}
      <Reveal>
        <SlSeriesCta />
      </Reveal>
    </main>
  );
}
