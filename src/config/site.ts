export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: NavItem[];
}

export interface VolumeTier {
  minQty: number;
  discountPercent: number;
  label: string;
}

export const siteConfig = {
  slug: "marin-folio",
  cookiePrefix: process.env.COOKIE_PREFIX || "marin_folio",
  storagePrefix: "marin_folio_v1",
  name: "Marin Folio",
  wordmark: "Marin Folio",
  legalLabel: "Marin Folio Research Index (Fictional Demo Storefront)",
  tagline: "Research topic index paired with traceable demo reference volumes.",
  description:
    "Marin Folio is a standalone fictional research-library and peptide storefront demonstration for India in INR.",
  port: 3002,
  baseUrl: process.env.SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://127.0.0.1:3002"),
  locale: "en-IN",
  currency: "INR" as const,
  demoBadge: "DEMO INDEX · FICTIONAL CATALOGUE",
  demoDisclaimer:
    "Publication-style demonstration storefront only. All items, topics, citations, sample PDFs, payments and orders are fictional placeholders. Not for human or veterinary use.",
  noticeGate: {
    enabled: process.env.ENABLE_AGE_GATE !== "false",
    storageKey: "marin_folio_notice_v1",
    cookieName: "marin_folio_notice_v1",
    eyebrow: "21+ & RESEARCH-USE ACKNOWLEDGEMENT",
    title: "Confirm age (21+) and laboratory scope",
    body: "Marin Folio is a local demo index containing fictional in-vitro research entries. Confirm you are 21 or older and viewing this demonstration strictly as a laboratory reference interface. No real orders or clinical products are offered.",
    confirmLabel: "Acknowledge & enter folio",
    declineLabel: "Decline",
    declineHeading: "Entry paused",
    declineBody:
      "You declined the 21+ and research-use acknowledgement for Marin Folio. Policy drafts remain readable below.",
    requireAge21: true,
  },
  features: {
    demoPayment:
      process.env.APP_MODE !== "live" &&
      process.env.ENABLE_DEMO_PAYMENT !== "false",
    cod: process.env.APP_MODE !== "live" && process.env.ENABLE_COD !== "false",
    showWhatsApp: Boolean(process.env.WHATSAPP_URL),
    showInstagram: Boolean(process.env.INSTAGRAM_URL),
    savedItems: true,
    livePaymentConfigured: Boolean(
      process.env.PAYMENT_KEY_ID && process.env.PAYMENT_KEY_SECRET
    ),
    mailProvider: "outbox" as const,
    deliveryProvider: "local_timeline" as const,
  },
  contact: {
    emailLabel: "Demo Editorial Desk (Local Outbox)",
    emailValue: "editorial@marin-folio.example",
    phoneLabel: "Unconfigured in local demo",
    hours: "Mon–Fri, 09:30–17:30 IST (simulated)",
    city: "Pune, Maharashtra (demo address)",
    whatsappUrl: process.env.WHATSAPP_URL || undefined,
    instagramUrl: process.env.INSTAGRAM_URL || undefined,
  },
  pricing: {
    gstRatePercent: 18,
    gstInclusive: true,
    freeShippingThresholdPaise: 900000, // ₹9,000
    standardShippingPaise: 15000, // ₹150
    codFeePaise: 6000, // ₹60
    volumeTiers: [
      { minQty: 1, discountPercent: 0, label: "Single entry" },
      { minQty: 3, discountPercent: 5, label: "3+ units (-5%)" },
      { minQty: 5, discountPercent: 10, label: "5+ units (-10%)" },
      { minQty: 10, discountPercent: 15, label: "10+ units (-15%)" },
    ] satisfies VolumeTier[],
  },
  brandPaths: {
    logo: "/brand/marin-mark.svg",
    favicon: "/brand/favicon.svg",
    ogImage: "/images/folio-cover.webp",
  },
  nav: [
    { label: "Topics", href: "/topics" },
    { label: "Catalogue", href: "/shop" },
    { label: "Standards", href: "/quality" },
    { label: "Journal", href: "/journal" },
    { label: "Documents", href: "/documents" },
    { label: "Request Item", href: "/request-item" },
  ] satisfies NavItem[],
  footerColumns: [
    {
      heading: "Index",
      links: [
        { label: "Research topics", href: "/topics" },
        { label: "Full catalogue", href: "/shop" },
        { label: "Collections", href: "/collections" },
        { label: "Quality standards", href: "/quality" },
        { label: "Sample documents", href: "/documents" },
      ],
    },
    {
      heading: "Reader Help",
      links: [
        { label: "Request off-catalogue item", href: "/request-item" },
        { label: "Track order", href: "/track-order" },
        { label: "FAQ", href: "/faq" },
        { label: "Shipping & returns", href: "/shipping" },
        { label: "Contact desk", href: "/contact" },
      ],
    },
    {
      heading: "Governance Drafts",
      links: [
        { label: "About Marin Folio", href: "/about" },
        { label: "Journal essays", href: "/journal" },
        { label: "Research-use notice", href: "/research-use" },
        { label: "Privacy draft", href: "/privacy" },
        { label: "Terms draft", href: "/terms" },
      ],
    },
  ] satisfies FooterColumn[],
};
