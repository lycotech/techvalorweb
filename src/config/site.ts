/**
 * Single source of truth: colors, copy and content.
 * Edit this file to restyle or rewrite the whole site.
 */

export const theme = {
  bg: "#0A0E1A",
  surface: "#0F1526",
  cyan: "#22D3EE",
  violet: "#8B5CF6",
  emerald: "#34D399",
  muted: "#94A3B8",
};

export const site = {
  name: "Techvalor Ent",
  short: "Techvalor",
  url: "https://techvalorng.com",
  tagline: "We engineer software that moves business forward.",
  description:
    "Techvalor Ent is a Lagos-based software company building fintech, ERP, POS, hospitality, mobile and network infrastructure for businesses.",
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
  { label: "Products", href: "#products" },
  { label: "Stack", href: "#stack" },
  { label: "Process", href: "#process" },
  { label: "Network", href: "#network" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Lagos · Nigeria · Worldwide",
  lines: ["We engineer software", "that moves business", "forward."],
  terminal: [
    "deploying fintech rails…",
    "provisioning ERP workspace…",
    "syncing POS terminals…",
    "routing traffic over Starlink…",
    "all systems operational ✓",
  ],
  primaryCta: { label: "Start a Project", href: "#contact" },
  secondaryCta: { label: "See Our Work", href: "#products" },
};

export type ServiceIcon = "fintech" | "business" | "app" | "network";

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
    blurb: "Payment rails built for speed, safety and scale.",
    details: ["GetPayBridge gateway", "Wallets & virtual accounts", "Reconciliation & settlement"],
    accent: theme.cyan,
  },
  {
    id: "business",
    icon: "business",
    title: "Business Software",
    blurb: "ERP, POS and hospitality systems that run your operation.",
    details: ["ERP & inventory", "POS for retail & food", "StayView hotel PMS/POS"],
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
  {
    id: "network",
    icon: "network",
    title: "Network & IT Infrastructure",
    blurb: "Reliable connectivity, from the router to the rack.",
    details: ["MikroTik & Starlink", "Hotspot & billing systems", "Server administration"],
    accent: theme.cyan,
  },
];

export const products = [
  {
    id: "getpaybridge",
    name: "GetPayBridge",
    tag: "Fintech",
    pitch: "One API to accept, route and settle payments across cards, transfers and wallets.",
    accent: theme.cyan,
    kpis: [
      { label: "Volume today", value: 48.2, prefix: "₦", suffix: "M", decimals: 1 },
      { label: "Success rate", value: 99.4, suffix: "%", decimals: 1 },
      { label: "Transactions", value: 12840, suffix: "" },
    ],
    bars: [38, 52, 44, 68, 59, 81, 73, 92, 84, 96],
    features: ["Unified payments API", "Instant webhooks", "Auto reconciliation"],
  },
  {
    id: "erp",
    name: "Techvalor ERP",
    tag: "Business",
    pitch: "Finance, inventory, HR and procurement in one modular workspace.",
    accent: theme.violet,
    kpis: [
      { label: "Open orders", value: 326, suffix: "" },
      { label: "Stock accuracy", value: 98.7, suffix: "%", decimals: 1 },
      { label: "Monthly revenue", value: 126.4, prefix: "₦", suffix: "M", decimals: 1 },
    ],
    bars: [30, 42, 40, 55, 62, 58, 74, 70, 86, 90],
    features: ["Multi-branch inventory", "Payroll & HR", "Live financial reports"],
  },
  {
    id: "pos",
    name: "Techvalor POS",
    tag: "Retail",
    pitch: "Fast, offline-capable point of sale for shops, restaurants and pharmacies.",
    accent: theme.emerald,
    kpis: [
      { label: "Sales today", value: 3.8, prefix: "₦", suffix: "M", decimals: 1 },
      { label: "Avg. basket", value: 12400, prefix: "₦", suffix: "" },
      { label: "Terminals online", value: 24, suffix: "" },
    ],
    bars: [20, 35, 48, 40, 66, 72, 60, 78, 88, 82],
    features: ["Works offline", "Barcode & receipts", "Multi-store sync"],
  },
  {
    id: "stayview",
    name: "StayView",
    tag: "Hospitality",
    pitch: "Hotel PMS and POS: reservations, housekeeping, billing and bar & restaurant.",
    accent: theme.violet,
    kpis: [
      { label: "Occupancy", value: 87, suffix: "%" },
      { label: "Check-ins", value: 42, suffix: "" },
      { label: "RevPAR", value: 38500, prefix: "₦", suffix: "" },
    ],
    bars: [50, 58, 64, 60, 72, 80, 78, 88, 92, 87],
    features: ["Room & rate manager", "Folio & night audit", "Integrated bar/restaurant POS"],
  },
];

export const stack = [
  "Next.js", "React", "TypeScript", "Node.js", "Python", "Laravel", "PostgreSQL", "MySQL",
  "Redis", "Docker", "Kubernetes", "AWS", "Linux", "Nginx", "Flutter", "React Native",
  "MikroTik", "Starlink", "RouterOS", "Cloudflare",
];

export const process = [
  { step: "01", title: "Discover", text: "We map your goals, users and constraints, then scope what matters most." },
  { step: "02", title: "Design", text: "Architecture, UX and a clickable prototype you can react to early." },
  { step: "03", title: "Build", text: "Iterative sprints with weekly demos, tests and clean, documented code." },
  { step: "04", title: "Deploy", text: "Automated releases, monitoring and a calm, rehearsed go-live." },
  { step: "05", title: "Support", text: "SLAs, upgrades and a team that picks up the phone." },
];

export const network = {
  title: "Infrastructure that stays up.",
  text: "From fibre and Starlink uplinks to MikroTik gateways, hotspot billing and hardened servers, we design networks that keep working when it matters.",
  bullets: ["Dual-WAN failover", "Captive portal & voucher billing", "Monitoring & alerting"],
};

export const stats = [
  { label: "Projects delivered", value: 120, suffix: "+" },
  { label: "Uptime", value: 99.9, suffix: "%", decimals: 1 },
  { label: "Happy clients", value: 60, suffix: "+" },
  { label: "Years of experience", value: 8, suffix: "" },
];

export const code = {
  filename: "payments.ts",
  lines: [
    `import { GetPayBridge } from "@getpaybridge/sdk";`,
    ``,
    `const gpb = new GetPayBridge(process.env.GPB_SECRET);`,
    ``,
    `const charge = await gpb.payments.create({`,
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
    quote: "Techvalor rebuilt our POS and ERP in one quarter. Month-end now takes hours, not days.",
    name: "Adaeze Okafor",
    role: "COO, Placeholder Retail Ltd",
  },
  {
    quote: "StayView transformed how our front desk and restaurant work together. Zero downtime since go-live.",
    name: "Tunde Bakare",
    role: "GM, Placeholder Hotels",
  },
  {
    quote: "Our hotspot network used to drop daily. Their MikroTik and Starlink setup has been rock solid.",
    name: "Ngozi Eze",
    role: "Director, Placeholder Estates",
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
  { title: "Company", links: [{ label: "Services", href: "#services" }, { label: "Process", href: "#process" }, { label: "Contact", href: "#contact" }] },
  { title: "Products", links: [{ label: "GetPayBridge", href: "#products" }, { label: "ERP", href: "#products" }, { label: "POS", href: "#products" }, { label: "StayView", href: "#products" }] },
];

export const commands: Record<string, string> = {
  help: "Commands: help, services, products, contact, status, whoami, clear, exit",
  services: "Fintech · Business software · Mobile & web apps · Network & IT",
  products: "GetPayBridge · ERP · POS · StayView",
  contact: "info@techvalorng.com · hello@techvalorng.com · +234 90 1416 9405",
  status: "All systems operational ✓",
  whoami: "A curious visitor. Welcome to Techvalor.",
};
