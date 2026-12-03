/**
 * Single source of truth: colors, copy and content.
 * Edit this file to restyle or rewrite the whole site.
 */

export const theme = {
  bg: "#232F4B",
  surface: "#2C395A",
  cyan: "#22D3EE",
  violet: "#8B5CF6",
  emerald: "#34D399",
  muted: "#C2CDE0",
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
  { label: "Services", href: "#services" },
  { label: "Clients", href: "#clients" },
  { label: "Stack", href: "#stack" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Lagos · Nigeria · Worldwide",
  lines: ["We engineer software", "that moves business", "forward."],
  terminal: [
    "deploying fintech rails…",
    "opening StayView front desk…",
    "syncing Mart tills…",
    "shipping mobile and web releases…",
    "all systems operational ✓",
  ],
  primaryCta: { label: "Start a Project", href: "#contact" },
  secondaryCta: { label: "See Our Work", href: "#clients" },
};

export type ServiceIcon = "fintech" | "business" | "app";

export const services: {
  id: string;
  icon: ServiceIcon;
  title: string;
  blurb: string;
  details: string[];
  accent: string;
}[] = [
  {
    id: "fintech",
    icon: "fintech",
    title: "Fintech & Payments",
    blurb: "Financial products built around how people work and get paid.",
    details: ["GetPayBridge earned-income access", "Payroll-linked settlement", "Payment integrations"],
    accent: theme.cyan,
  },
  {
    id: "business",
    icon: "business",
    title: "Business Software",
    blurb: "Hotel, retail and restaurant systems that run your operation.",
    details: ["StayView PMS for hotels", "StayView Mart for retail", "StayView POS for restaurants & bars"],
    accent: theme.violet,
  },
  {
    id: "apps",
    icon: "app",
    title: "Mobile & Web Apps",
    blurb: "Custom builds, from MVP to on-demand platforms.",
    details: ["Taxi & delivery platforms", "Customer & vendor portals", "iOS, Android & web"],
    accent: theme.emerald,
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
    accent: theme.cyan,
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
    accent: theme.violet,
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
    accent: theme.emerald,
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
    accent: theme.cyan,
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

export const clients: { name: string; sector: string; work: string; url?: string }[] = [
  { name: "Invest-Trust Asset Management Ltd", sector: "Asset management", work: "Website and office automation built on ERPNext.", url: "https://www.investtrustasset.com/" },
  { name: "Commerce Alliance Holdings Limited", sector: "Holdings", work: "Corporate website.", url: "https://www.commerceallianceholdings.com/" },
  { name: "MC Kadan", sector: "Business systems", work: "Office ERP built on ERPNext." },
  { name: "Sigma Securities Limited", sector: "Securities", work: "Corporate website.", url: "https://sigmasecuritiesltd.com.ng/" },
  { name: "Airoyal Hotel & Suites", sector: "Hospitality", work: "eZee FrontDesk and eZee BurrP deployment, plus website.", url: "https://airoyalhotel.com/" },
  { name: "Proof Hotel & Lounge", sector: "Hospitality", work: "eZee FrontDesk and eZee BurrP deployment." },
  { name: "GetPayBridge", sector: "Fintech", work: "Fintech application.", url: "https://getpaybridge.com" },
  { name: "Zekured", sector: "Microfinance", work: "Website and microfinance application.", url: "https://zekured.com" },
];

export const partners: { name: string; url?: string }[] = [
  { name: "eZee PMS" },
  { name: "StayView", url: "https://stayview.com.ng" },
];

export const stats = [
  { label: "Projects delivered", value: 120, suffix: "+" },
  { label: "Uptime", value: 99.9, suffix: "%", decimals: 1 },
  { label: "Happy clients", value: 60, suffix: "+" },
  { label: "Years of experience", value: 8, suffix: "" },
];

export const code = {
  filename: "payments.ts",
  lines: [
    `import { Payments } from "@your-company/payments";`,
    ``,
    `const api = new Payments(process.env.PAYMENTS_SECRET);`,
    ``,
    `const charge = await api.charges.create({`,
    `  amount: 2500000,        // ₦25,000.00 in kobo`,
    `  currency: "NGN",`,
    `  customer: "cus_8f2a91",`,
    `  channel: ["card", "transfer"],`,
    `  callback_url: "https://shop.ng/paid",`,
    `});`,
    ``,
    `console.log(charge.status); // "success"`,
  ],
};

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

export const footerLinks = [
  { title: "Company", links: [{ label: "Services", href: "#services" }, { label: "Clients", href: "#clients" }, { label: "Process", href: "#process" }, { label: "Contact", href: "#contact" }] },
];

export const commands: Record<string, string> = {
  help: "Commands: help, services, clients, contact, status, whoami, clear, exit",
  services: "Fintech · Business software · Mobile & web apps",
  clients: "Invest-Trust · Commerce Alliance · MC Kadan · Sigma Securities · Airoyal · Proof Hotel · GetPayBridge · Zekured",
  contact: "info@techvalorng.com · hello@techvalorng.com · +234 90 1416 9405",
  status: "All systems operational ✓",
  whoami: "A curious visitor. Welcome to Techvalor.",
};
