export const hero = {
  eyebrow: "Service and maintenance",
  title: "Your elevator is an investment.",
  titleAccent: "Our service keeps it moving.",
  body:
    "Installation, preventive maintenance and breakdown response — handled end to end by engineers we train and employ ourselves.",
  primaryCta: { label: "Request service", href: "#request" },
  secondaryCta: { label: "WhatsApp our team", href: "https://wa.me/919123456789" },
  badge: "Service desk live now",
};

// Headline stat bar under the hero. `value` renders in ink, `accent` (a symbol
// or unit) picks up the brand red. Order and copy mirror the approved design.
export const trustBar = [
  { value: "3,500", accent: "+", label: "Active AMC sites" },
  { value: "In-House", accent: "", label: "Engineering & service team" },
  { value: "4 hr", accent: "", label: "Hyderabad response time" },
  { value: "95", accent: "%", label: "Uptime target" },
  { value: "24", accent: "/7", label: "Emergency support" },
];

export const lifecycle = {
  eyebrow: "Beyond installation",
  title: "We stay with the lift for its whole life",
  body:
    "Buying the elevator is the short part. Everything below is what the next twenty years look like with us.",
  stages: [
    {
      icon: "package",
      title: "Installation",
      body: "Commissioned and load-tested by our own installation team, not a contractor.",
    },
    {
      icon: "clipboard",
      title: "Handover",
      body: "Operating walkthrough for your facility staff, plus the full document set.",
    },
    {
      icon: "wrench",
      title: "Preventive care",
      body: "Scheduled visits that catch wear before it becomes a stoppage.",
    },
    {
      icon: "siren",
      title: "Breakdown response",
      body: "Priority call-outs with an SLA, not a best-effort promise.",
    },
    {
      icon: "trending",
      title: "Modernisation",
      body: "Controller, door and cabin upgrades when a full replacement isn't worth it.",
    },
  ],
};

export const whyUs = {
  eyebrow: "Why building owners stay with us",
  title: "Service that is actually accountable",
  body: "Six things that decide whether a lift runs — and how we handle each one.",
  cards: [
    {
      icon: "users",
      title: "Our engineers, not agencies",
      body:
        "Every engineer is on our payroll and trained on our equipment. The person who services your lift this year is likely the same one who comes next year.",
      stat: "120+ engineers on staff",
    },
    {
      icon: "clock",
      title: "A response time on paper",
      body:
        "4 hours inside Hyderabad metro, same-day across our other service cities. Written into the contract, tracked per site.",
      stat: "94% of calls met in 2025",
    },
    {
      icon: "shield",
      title: "Safety-first inspections",
      body:
        "Brakes, ropes, governors, door interlocks and emergency systems checked against a fixed checklist at every visit.",
      stat: "22-point safety check",
    },
    {
      icon: "package",
      title: "Genuine parts, in stock",
      body:
        "We hold fast-moving spares in regional warehouses, so a common fault doesn't turn into a two-week wait for a part.",
      stat: "Parts held in 3 states",
    },
    {
      icon: "file",
      title: "A record of every visit",
      body:
        "You get a written service report after each visit — what was checked, what was replaced, what needs watching.",
      stat: "Shared by email and WhatsApp",
    },
    {
      icon: "handshake",
      title: "Honest upgrade advice",
      body:
        "When a repair stops making financial sense, we say so. When it doesn't need replacing, we say that too.",
      stat: "15+ years of relationships",
    },
  ],
};

export const amc = {
  eyebrow: "Annual maintenance contract",
  title: "Everything covered, in one contract",
  body:
    "Most breakdowns are preventable. An AMC means we are looking after the lift before you ever have to think about it.",
  included: [
    {
      title: "Preventive maintenance visits",
      body: "Monthly as standard. Fortnightly for hospitals, hotels and high-traffic buildings at no extra cost.",
    },
    {
      title: "Unlimited breakdown call-outs",
      body: "Priority dispatch with no per-visit charge, including nights, Sundays and public holidays.",
    },
    {
      title: "22-point safety inspection",
      body: "Brakes, ropes, governor, interlocks, alarm and emergency lighting verified against a fixed checklist.",
    },
    {
      title: "Genuine spare parts",
      body: "Original components fitted as standard. Consumables and wear parts included in comprehensive plans.",
    },
    {
      title: "Written service reports",
      body: "A record after every visit covering what was checked, replaced and flagged for the future.",
    },
    {
      title: "Emergency rescue support",
      body: "Passenger entrapment is our highest priority call class, with a dedicated escalation number.",
    },
  ],
  notIncluded: [
    "Damage from flooding, fire or civil work by others",
    "Full modernisation projects (quoted separately)",
    "Structural repairs to the shaft or machine room",
  ],
};

export const process = {
  eyebrow: "If something goes wrong",
  title: "From your call to a working lift",
  body: "No call centre, no ticket limbo. This is exactly what happens, and when.",
  steps: [
    {
      time: "0 min",
      title: "You call or WhatsApp",
      body: "One number, answered by our own service desk — day or night, no IVR maze.",
    },
    {
      time: "15 min",
      title: "Logged and assigned",
      body: "Your site is pulled up with its full history and routed to the nearest available engineer.",
    },
    {
      time: "≤ 4 hrs",
      title: "Engineer on site",
      body: "Diagnosis begins with the service history already in hand, not from scratch.",
    },
    {
      time: "Same visit",
      title: "Repaired and safety tested",
      body: "Genuine parts fitted, then a full safety test run before the lift goes back into service.",
    },
    {
      time: "Next day",
      title: "Follow-up call",
      body: "We confirm the lift is running as it should and log the fix against your site record.",
    },
  ],
  escalation: {
    title: "Passenger trapped inside?",
    body: "Entrapment calls skip the queue entirely and get the nearest engineer dispatched immediately.",
  },
};

export const coverage = {
  eyebrow: "Service coverage",
  title: "Engineers close to your building",
  body:
    "Response time should not depend on where you are. Our teams are based across three states with regional parts warehouses in each.",
  states: [
    {
      id: "telangana",
      name: "Telangana",
      sites: "1,900+ sites",
      cities: ["Hyderabad", "Secunderabad", "Warangal", "Nizamabad", "Karimnagar"],
    },
    {
      id: "andhra",
      name: "Andhra Pradesh",
      sites: "950+ sites",
      cities: ["Vijayawada", "Visakhapatnam", "Guntur", "Kakinada", "Tirupati"],
    },
    {
      id: "karnataka",
      name: "Karnataka",
      sites: "650+ sites",
      cities: ["Bengaluru", "Mysuru", "Hubballi", "Belagavi", "Mangaluru"],
    },
  ],
};

export const stats = [
  { value: 3500, suffix: "+", label: "Sites under AMC" },
  { value: 15, suffix: "+", label: "Years in service" },
  { value: 10000, suffix: "+", label: "Elevators supported" },
  { value: 95, suffix: "%", label: "Customer retention" },
  { value: 45, suffix: "+", label: "Cities covered" },
];

export const testimonials = [
  {
    quote:
      "The 4-hour response commitment is real. Whenever we raise an issue, their team is quick to respond and resolve it.",
    name: "Ramesh Babu",
    role: "Facility Manager, Corporate Park",
  },
  {
    quote:
      "We run three towers with eight lifts. In four years we have never had a breakdown go past a day, which was not true of our previous vendor.",
    name: "Sunitha Reddy",
    role: "Association President, Gachibowli",
  },
  {
    quote:
      "They told us two of our lifts did not need replacing yet and only quoted for the controller upgrade. That honesty is why we renewed.",
    name: "Imran Qureshi",
    role: "Projects Head, Hospitality Group",
  },
];

export const faqs = [
  {
    q: "How fast do you respond to a breakdown?",
    a: "AMC customers inside the Hyderabad metro area get an engineer on site within 4 hours. Outside the metro, we commit to same-day response in most locations and confirm a specific time when you call. Passenger entrapment is treated as an emergency and dispatched immediately, regardless of location.",
  },
  {
    q: "Do you service elevators you did not install?",
    a: "Yes. Our engineers are trained across all major makes. We start with a site inspection and give you a written condition assessment before proposing a contract, so you know what you are signing up for.",
  },
  {
    q: "What does an AMC actually include?",
    a: "Scheduled preventive visits, unlimited breakdown call-outs, the 22-point safety inspection, genuine spare parts and written service reports. Comprehensive plans also cover wear parts and consumables. Flood, fire and third-party damage sit outside the contract and are quoted separately.",
  },
  {
    q: "How often is preventive maintenance done?",
    a: "Monthly is standard. High-traffic sites such as hospitals, hotels and malls move to fortnightly visits at no additional charge, because usage rather than age is what drives wear.",
  },
  {
    q: "Do you use genuine spare parts?",
    a: "Always. We stock fast-moving spares in regional warehouses across all three states, so a common fault does not turn into a long wait for a part to arrive.",
  },
  {
    q: "Can you modernise an older elevator?",
    a: "In most cases, yes. Controllers, drives, doors and cabins can be upgraded without replacing the whole installation, which typically costs far less than a new lift. We will tell you honestly when full replacement is the better value.",
  },
];
