/**
 * Single source of truth: colors, copy and content.
 * Edit this file to restyle or rewrite the whole site.
 */

export const theme = {
  paper: "#F7F6F2",
  ink: "#141A26",
  soft: "#4C5568",
  line: "#D9D6CC",
  brand: "#2956A0", // from the logo
};

export const site = {
  name: "Techvalor Ent",
  short: "Techvalor",
  url: "https://techvalorng.com",
  tagline: "We engineer software that moves business forward.",
  description:
    "Techvalor Ent is a Lagos-based software company building fintech, hotel, retail and restaurant software, plus mobile and web apps.",
  email: "info@techvalorng.com", // primary: all form submissions go here
  emailAlt: "hello@techvalorng.com",
  phone: "+234 90 1416 9405",
  whatsapp: "2349014169405", // international format, no +
  address: "Lagos, Nigeria",
  coords: { lat: 6.5244, lng: 3.3792 },
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=3.30%2C6.45%2C3.46%2C6.60&layer=mapnik&marker=6.5244%2C3.3792",
  socials: [
    { label: "X / Twitter", href: "https://x.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "GitHub", href: "https://github.com/" },
    { label: "Instagram", href: "https://instagram.com/" },
  ],
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  title: "Software for finance, hotels and growing businesses.",
  text: "Techvalor is a software company in Lagos. We build websites, business systems and financial applications, and we deploy the hotel software our clients run every day.",
  primaryCta: { label: "Start a project", href: "#contact" },
  secondaryCta: { label: "See our work", href: "#work" },
};

export const services: { title: string; blurb: string; details: string[] }[] = [
  {
    title: "Fintech and payments",
    blurb: "Financial products built around how people work and get paid.",
    details: ["GetPayBridge earned-income access", "Microfinance applications", "Payment integrations"],
  },
  {
    title: "Business software",
    blurb: "Systems that run the office, the front desk and the till.",
    details: ["Office automation on ERPNext", "eZee FrontDesk and BurrP deployment", "StayView PMS, Mart and POS"],
  },
  {
    title: "Websites, web and mobile apps",
    blurb: "Company websites and custom builds, from first version onwards.",
    details: ["Corporate websites", "Customer and vendor portals", "iOS, Android and web apps"],
  },
];

// Copy summarised from getpaybridge.com and stayview.com.ng. KPI and chart numbers are illustrative.
export const products = [
  {
    id: "getpaybridge",
    name: "GetPayBridge",
    tag: "Fintech",
    url: "https://getpaybridge.com",
    pitch: "Employer-enabled access to part of verified earned income, with the cost and payday impact shown before you confirm.",
    accent: theme.brand,
    kpis: [
      { label: "Monthly income", value: 450, prefix: "₦", suffix: "K" },
      { label: "Can bridge", value: 100, prefix: "₦", suffix: "K" },
      { label: "At payday", value: 350, prefix: "₦", suffix: "K" },
    ],
    bars: [38, 52, 44, 68, 59, 81, 73, 92, 84, 96],
    features: ["Earned-income access", "Works around your payroll", "Clear cost before you confirm"],
  },
  {
    id: "stayview-pms",
    name: "StayView PMS",
    tag: "Hotels",
    url: "https://stayview.com.ng",
    pitch: "Property management for Nigerian hotels: front desk, reservations, housekeeping, folios and night audit in one place.",
    accent: theme.brand,
    kpis: [
      { label: "Occupancy", value: 87, suffix: "%" },
      { label: "Check-ins", value: 42, suffix: "" },
      { label: "RevPAR", value: 38500, prefix: "₦", suffix: "" },
    ],
    bars: [50, 58, 64, 60, 72, 80, 78, 88, 92, 87],
    features: ["Live room board & reservations", "Guest folios & city ledger", "Night audit & reports"],
  },
  {
    id: "stayview-mart",
    name: "StayView Mart",
    tag: "Retail",
    url: "https://stayview.com.ng",
    pitch: "Counter POS for supermarkets and hotel shops: scan, take payment, and stock updates as the sale completes.",
    accent: theme.brand,
    kpis: [
      { label: "Sales today", value: 3.8, prefix: "₦", suffix: "M", decimals: 1 },
      { label: "Avg. basket", value: 12400, prefix: "₦", suffix: "" },
      { label: "Tills open", value: 4, suffix: "" },
    ],
    bars: [20, 35, 48, 40, 66, 72, 60, 78, 88, 82],
    features: ["Barcode scanning & search", "Cash, card & transfer", "Live stock, loyalty & VAT"],
  },
  {
    id: "stayview-pos",
    name: "StayView POS",
    tag: "Restaurant & Bar",
    url: "https://stayview.com.ng",
    pitch: "Outlet, StayView's restaurant and bar POS, for dine-in, takeaway and room service orders.",
    accent: theme.brand,
    kpis: [
      { label: "Open tables", value: 18, suffix: "" },
      { label: "Orders today", value: 164, suffix: "" },
      { label: "Sales today", value: 1.2, prefix: "₦", suffix: "M", decimals: 1 },
    ],
    bars: [30, 42, 40, 55, 62, 58, 74, 70, 86, 90],
    features: ["Kitchen tickets & tables", "Post charges to guest folios", "Shift reports & manager PIN"],
  },
];

export const stack = [
  "Next.js", "React", "TypeScript", "Node.js", "Python", "Laravel", "PostgreSQL", "MySQL",
  "Redis", "Docker", "Kubernetes", "AWS", "Linux", "Nginx", "Flutter", "React Native",
  "Cloudflare",
];

export const process = [
  { step: "01", title: "Discover", text: "We map your goals, users and constraints, then scope what matters most." },
  { step: "02", title: "Design", text: "Architecture, UX and a clickable prototype you can react to early." },
  { step: "03", title: "Build", text: "Iterative sprints with weekly demos, tests and clean, documented code." },
  { step: "04", title: "Deploy", text: "Automated releases, monitoring and a calm, rehearsed go-live." },
  { step: "05", title: "Support", text: "SLAs, upgrades and a team that picks up the phone." },
];

// `image` is a screenshot in public/clients (1200x750). Clients without one are listed as text.
export const clients: { name: string; sector: string; work: string; url?: string; image?: string }[] = [
  { name: "Invest-Trust Asset Management Ltd", sector: "Asset management", work: "Website and office automation built on ERPNext.", url: "https://www.investtrustasset.com/", image: "/clients/invest-trust.jpg" },
  { name: "GetPayBridge", sector: "Fintech", work: "Fintech application.", url: "https://getpaybridge.com", image: "/clients/getpaybridge.jpg" },
  { name: "Commerce Alliance Holdings Limited", sector: "Holdings", work: "Corporate website.", url: "https://www.commerceallianceholdings.com/", image: "/clients/commerce-alliance.jpg" },
  { name: "Zekured", sector: "Microfinance", work: "Website and microfinance application.", url: "https://zekured.com", image: "/clients/zekured.jpg" },
  { name: "Sigma Securities Limited", sector: "Securities", work: "Corporate website.", url: "https://sigmasecuritiesltd.com.ng/", image: "/clients/sigma.jpg" },
  { name: "Airoyal Hotel & Suites", sector: "Hospitality", work: "eZee FrontDesk and eZee BurrP deployment, plus website.", url: "https://airoyalhotel.com/", image: "/clients/airoyal.jpg" },
  { name: "MC Kadan", sector: "Business systems", work: "Office ERP built on ERPNext." },
  { name: "Proof Hotel & Lounge", sector: "Hospitality", work: "eZee FrontDesk and eZee BurrP deployment." },
];

export const partners: { name: string; url?: string }[] = [
  { name: "eZee PMS" },
  { name: "StayView", url: "https://stayview.com.ng" },
];

// Hidden until there are real quotes: the entries below are invented placeholders.
// Replace them, then set this to true.
export const showTestimonials = false;

export const testimonials = [
  {
    quote: "StayView transformed how our front desk and restaurant work together. Zero downtime since go-live.",
    name: "Tunde Bakare",
    role: "GM, Placeholder Hotels",
  },
  {
    quote: "The payments integration went live in two weeks and settlement finally reconciles by itself.",
    name: "Ibrahim Musa",
    role: "CTO, Placeholder Fintech",
  },
  {
    quote: "Fast, precise and honest. They shipped our ride-hailing MVP on schedule.",
    name: "Chiamaka Obi",
    role: "Founder, Placeholder Rides",
  },
];
