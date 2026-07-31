/* SL SERIES — every string and data row on /products/sl-series, transcribed from
   Figma frame "SL Series" (node 267:11596, page "prod ready", 1440×7749).

   The hero is built from the REVISED node 290:29, which supersedes the hero
   inside 267:11596 — different H1, full-bleed photo, hidden CTA. Sections [2]–[11]
   still come from 267:11596.

   Copy is verbatim from the frame with one correction: Figma spelled "Villlas"
   (three l's) in the Key Highlights paragraph — fixed to "Villas" here. The hero
   lead has since been corrected in Figma itself (290:29 reads "Villas"), so the
   two now agree.

   Two things are deliberately NOT fixed:
   · `hero.lead` ends mid-sentence ("…As a machine roomless") exactly as the
     frame does, trailing space included. It is a copy gap in the design, not a
     transcription slip — see the TODO below.
   · Several finishes in `designerSheets` repeat the same hex (the three silvers
     are all #d5d5d5, and Rose Gold Hairline / Rose Gold Sand Blast are both
     #d49e8c). Those are the real fills in the file. */

export const hero = {
  eyebrow: "Home Lifts",
  /** forced two-line H1 — Figma breaks it manually, so we do too */
  titleLines: ["SL Series for", "homes & villas"] as const,
  // TODO(copy): truncated in Figma at "As a machine roomless". Kept verbatim
  // pending final copy; the sentence continues in `keyHighlights.body`.
  lead:
    "The SL Series is built for Home / Villas and existing structures where space is limited. As a machine roomless ",
  /* Present but NOT rendered: the "cta-ghost-button" layer is hidden
     (`visible: false`) in 290:29, so the revised hero carries no button and the
     above-the-fold action is the nav's "Get a Quote". Kept here so re-enabling it
     is a one-line change in SlHero — see the note at its render site. */
  cta: { label: "Book a Free Consultation", href: "#cta" },
  image: {
    src: "/figma/sl/hero-home-lift.png",
    alt: "A gold-framed glass home lift installed beside a lit timber staircase in a villa entrance hall",
    width: 1648,
    height: 954,
  },
} as const;

/** The 5-up bar that overlaps the hero. `value` is Host Grotesk, `label` Inter. */
export const heroStats = [
  { value: "Up to 400 kg", label: "Rated load" },
  { value: "0.15 m/s", label: "Smooth travel speed" },
  { value: "Up to 6 stops", label: "Floors served" },
  { value: "~30% less", label: "Energy vs conventional" },
  { value: "5-yr", label: "Warranty" },
] as const;

export const keyHighlights = {
  eyebrow: "Key highlights",
  title: "Elegance meets comfort for modern living.",
  body:
    "The SL Series is built for Home / Villas and existing structures where space is limited. As a machine roomless (MRL) & Pitless lift, it installs without a separate machine room, with the motor housed inside the hoistway. It runs on single-phase power, uses around 30% less energy than conventional systems.",
  /** `icon` keys map to the Lucide glyphs the Figma layers were drawn from */
  cards: [
    {
      icon: "arrow-up-down",
      title: "Smooth & quiet ride",
      body: "Advanced traction technology ensures silent, jerk-free travel every time.",
    },
    {
      icon: "wrench",
      title: "Durable & low maintenance",
      body: "Engineered to reduce wear and tear, minimizing downtime and service needs.",
    },
    {
      icon: "dollar-sign",
      title: "Cost Effective Solutions",
      body: "An economical elevator choice offering long-term savings on operation and spares.",
    },
    {
      icon: "shield",
      title: "Safety Compliant",
      body: "Built with essential safety systems that meet industry standards for daily use.",
    },
  ],
} as const;

export const applications = {
  eyebrow: "SL Series applications",
  title: "Fits seamlessly into these spaces.",
  body:
    "Engineered to elevate modern architectural paradigms, the SL Series balances bespoke physical presence with quiet mechanical efficiency.",
  /** `active` = the brighter overlay + tighter text inset Figma gives Hospitals */
  cards: [
    {
      title: "Villas",
      caption: "Private luxury residential integration",
      image: "/figma/sl/app-villas.png",
      alt: "Lift shaft integrated into a double-height villa stairwell",
      active: false,
    },
    {
      title: "Duplexes",
      caption: "Multi-level modern apartments",
      image: "/figma/sl/app-duplexes.png",
      alt: "Home lift serving the upper floor of a duplex apartment",
      active: false,
    },
    {
      title: "Hospitals",
      caption: "High-capacity clinical and sterile transit",
      image: "/figma/sl/app-hospitals.png",
      alt: "Wide-car lift on a hospital corridor",
      active: true,
    },
  ],
} as const;

export const personalisation = {
  eyebrow: "Personalisation choices",
  /** "Personalised" is a separate span in Figma; same colour, so rendered plain */
  title: "Personalised interiors for elevated experiences.",
  cards: [
    {
      title: "Glass cabin",
      image: "/figma/sl/finish-glass-cabin.jpg",
      alt: "Glass-walled lift cabin interior",
    },
    {
      title: "Stainless steel",
      image: "/figma/sl/finish-stainless-steel.png",
      alt: "Brushed stainless steel lift cabin interior",
    },
    {
      title: "Designer rose gold",
      image: "/figma/sl/finish-rose-gold.png",
      alt: "Rose gold patterned lift cabin interior",
    },
  ],
} as const;

export const howItWorks = {
  eyebrow: "How it works",
  title: "Installed in days, ",
  titleAccent: "not weeks.",
  steps: [
    {
      n: "01",
      title: "Site survey",
      // Figma variant A uses a hyphen here and variant B an em dash; the em
      // dash is the correct mark for the break, so it wins.
      body:
        "We assess your space and recommend the right configuration — no separate machine room required.",
    },
    {
      n: "02",
      title: "Custom build",
      body: "Your cabin, doors and finishes are manufactured to spec while the shaft is prepared.",
    },
    {
      n: "03",
      title: "Installation",
      body: "Minimal civil work. The self-supporting structure installs directly into existing homes.",
    },
    {
      n: "04",
      title: "Handover",
      body: "Safety testing, a full walkthrough, and ongoing service backed by a 5-year warranty.",
    },
  ],
} as const;

/* The 4-column variant of the process section (267:11699). It USED to be a
   verbatim duplicate of `howItWorks`; the latest revision gave it its own eyebrow
   ("WE WORK FAST") so the two are now distinct sections and both ship — the
   timeline first, then this. Step copy is still shared, so it is reused rather
   than duplicated. */
export const weWorkFast = {
  eyebrow: "We work fast",
  title: "Installed in days, ",
  titleAccent: "not weeks.",
} as const;

export const doorOptions = {
  /** yes, the frame reuses the applications eyebrow here */
  eyebrow: "SL Series applications",
  title: "Elegance in every entry.",
  /** first two share a 50/50 row; the third is the full-width horizontal card */
  cards: [
    {
      title: "Plain Stainless Steel Door",
      body:
        "Engineered with raw structural grade steel, delivering an uncompromising minimalist aesthetic ",
      image: "/figma/sl/door-plain-stainless.jpg",
      alt: "Plain brushed stainless steel lift landing door",
    },
    {
      title: "Small Vision Door",
      body:
        "Blending clean geometry with safety optics. Featuring high-durability safety-glass integration ",
      image: "/figma/sl/door-small-vision.jpg",
      alt: "Stainless steel lift landing door with a narrow vision panel",
    },
  ],
  wideCard: {
    title: "Big Vision Glass Door",
    body:
      "The pinnacle of spatial openness. Designed with floor-to-ceiling vision glass panels that allow natural light",
    image: "/figma/sl/door-big-vision.jpg",
    alt: "Full-height glass lift landing door in a bright hallway",
  },
} as const;

export const designerSheets = {
  eyebrow: "Designer sheets",
  title: "Designed for every ",
  titleAccent: "space.",
  /** solid fills sampled from Figma 267:11760 — none of the twelve is a gradient */
  finishes: [
    { name: "Black Hairline", hex: "#29292b" },
    { name: "Black Mirror", hex: "#1a1a1c" },
    { name: "Bronze Hairline", hex: "#8c6b4d" },
    { name: "Bronze Mirror", hex: "#7a593d" },
    { name: "Champagne Hairline", hex: "#ded1b2" },
    { name: "Gold Hairline", hex: "#cca85c" },
    { name: "Gold Sand Blast", hex: "#c7a361" },
    { name: "Rose Gold Hairline", hex: "#d49e8c" },
    { name: "Rose Gold Sand Blast", hex: "#d49e8c" },
    { name: "Silver Hairline", hex: "#d5d5d5" },
    { name: "Silver Leather Finish", hex: "#d5d5d5" },
    { name: "Silver Linen", hex: "#e5e5e5" },
  ],
} as const;

export const smartControls = {
  eyebrow: "Smart control solutions",
  title: "Lop and ",
  titleAccent: "Cop",
  titleTail: ".",
  cards: [
    {
      label: "LOP",
      image: "/figma/sl/control-lop.png",
      alt: "Black landing operating panel with call button and floor display",
      /** label bar: near-black plate, white type */
      barClass: "bg-[#050708]",
      labelClass: "text-white",
    },
    {
      label: "COP",
      image: "/figma/sl/control-cop.png",
      alt: "White car operating panel with floor buttons and a blue display",
      /** label bar: pale blue-grey plate, ink type */
      barClass: "bg-[#c0cfd9]",
      labelClass: "text-[#17181a]",
    },
  ],
} as const;

export const technicalSpecs = {
  eyebrow: "Technical specifications",
  title: "Built to ",
  titleAccent: "exact standards.",
  /** two panels, rendered as one <dl> per panel */
  columns: [
    [
      { label: "Rated load", value: "240 – 400 kg" },
      { label: "Travel speed", value: "0.15 m/s" },
      { label: "Max travel height", value: "18 m" },
      { label: "Number of stops", value: "Up to 6" },
    ],
    [
      { label: "Drive system", value: "Machine-room-less (MRL)" },
      { label: "Power supply", value: "Single phase, 230 V" },
      { label: "Pit depth", value: "From 150 mm" },
      { label: "Headroom", value: "From 2500 mm" },
    ],
  ],
} as const;

/* Rebuilt from the redesigned 267:11849 ("SAFETY YOU CAN TRUST"). The previous
   version was a centred 2×2 of wide cards; this one is a 420px photo beside a
   left-aligned head and four compact 342×75 cards, with shortened copy, new
   icons, and a navy/#1c2740 type colour that appears nowhere else on the page. */
export const safety = {
  eyebrow: "Safety you can trust",
  title: "Protection at every level.",
  photo: {
    src: "/figma/sl/safety-family.png",
    alt: "A family stepping out of a home lift into a bright hallway",
  },
  cards: [
    {
      icon: "door-closed",
      title: "Sensor Based Doors",
      body: "Prevents door closure on obstruction.",
    },
    {
      icon: "ambulance",
      title: "Automatic Rescue Device",
      body: "Moves lift to nearest floor during power failure.",
    },
    {
      icon: "alert-triangle",
      title: "Emergency Alarm System",
      body: "Instant alert in case of emergency.",
    },
    {
      icon: "shield-alert",
      title: "Overload Protection",
      body: "Ensures safe operation at all times.",
    },
  ],
} as const;

/* The frame's own CTA panel (290:327), which replaced the centred FLOOR 7 ·
   ENQUIRE band this page previously borrowed from the home page. Now a horizontal
   split: calendar badge + title on the left, body + buttons on the right. */
export const cta = {
  titleAccent: "Let’s find the right lift ",
  title: "for your building.",
  body:
    "A 30-minute site survey gives you a costed proposal, a delivery timeline, and a clear picture of what your civil and electrical work needs to look like.",
  primary: { label: "Book a Site Survey", href: "#cta" },
  secondary: { label: "Call +91 91008 12345", href: "tel:+919100812345" },
} as const;
