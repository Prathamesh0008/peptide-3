export interface ResearchTopic {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  context: string;
  image: string;
  imageAlt: string;
  highlights: { label: string; value: string }[];
  productSlugs: string[];
  glossaryTerms: { term: string; definition: string }[];
  sources: { code: string; note: string }[];
}

export const researchTopics: ResearchTopic[] = [
  {
    slug: "linear-sequence-standards",
    index: "01",
    title: "Linear Sequence Standards",
    shortTitle: "Linear Standards",
    summary:
      "Fictional uncyclized reference vials organized for introductory indexing, lot-prefix tracing and variant price checks.",
    context:
      "Linear reference entries form the baseline shelf of Marin Folio. Each product page connects its overview, specs, glossary terms and sample PDF status cleanly without presenting invented clinical claims.",
    image: "/images/topic-linear.webp",
    imageAlt: "Porcelain and marine folio plate illustrating linear peptide standard vials",
    highlights: [
      { label: "Entries", value: "4 demo SKUs" },
      { label: "Record format", value: "Watermarked PDF" },
      { label: "Pack range", value: "2 mg – 20 mg" },
      { label: "Evidence note", value: "Synthetic demo" },
    ],
    productSlugs: [
      "mf-101-alpha-folio-ref",
      "mf-102-beta-control",
      "mf-103-gamma-fragment",
    ],
    glossaryTerms: [
      {
        term: "Reference Vial",
        definition: "A fictional catalogued container used to model variant pricing, stock and document attachment.",
      },
      {
        term: "Lot Prefix",
        definition: "The leading batch identifier (e.g., MFL-2601) tying a storefront SKU to its sample record.",
      },
    ],
    sources: [
      {
        code: "DEMO-REF-01",
        note: "Synthetic internal catalogue note (no external peer-reviewed claim asserted).",
      },
    ],
  },
  {
    slug: "assay-calibration-controls",
    index: "02",
    title: "Assay Calibration Controls",
    shortTitle: "Assay Controls",
    summary:
      "Demo controls modelling low-stock thresholds, multi-vial comparisons and honest pending-document states.",
    context:
      "Use this topic to follow how an index communicates unavailable certificates alongside active stock, ensuring readers never encounter fabricated placeholder lab findings.",
    image: "/images/topic-assay.webp",
    imageAlt: "Sage and marine folio diagram plate representing assay calibration controls",
    highlights: [
      { label: "Entries", value: "4 demo SKUs" },
      { label: "Missing doc case", value: "MF-204 included" },
      { label: "Low-stock alert", value: "Threshold tracked" },
      { label: "Format", value: "Single & twin" },
    ],
    productSlugs: [
      "mf-201-matrix-control",
      "mf-202-gradient-marker",
      "mf-204-pending-entry",
    ],
    glossaryTerms: [
      {
        term: "Pending Record",
        definition: "An explicit document state signalling no PDF is attached yet, paired with a working request link.",
      },
      {
        term: "Threshold Alert",
        definition: "Variant-level stock flag (configurable in Admin) indicating low remaining demo inventory.",
      },
    ],
    sources: [
      {
        code: "DEMO-REF-02",
        note: "Placeholder provenance record for Marin Folio UI verification.",
      },
    ],
  },
  {
    slug: "multi-vial-reference-sets",
    index: "03",
    title: "Multi-Vial Reference Sets",
    shortTitle: "Reference Sets",
    summary:
      "Bundled demo packs designed to exercise free-shipping boundaries, volume discounts and higher INR totals.",
    context:
      "Bundled cartons demonstrate Indian currency grouping (e.g., ₹10,800) and server-side checkout repricing with transparent GST breakdowns.",
    image: "/images/topic-sets.webp",
    imageAlt: "Monograph illustration plate of a multi-vial Marin Folio carton set",
    highlights: [
      { label: "Entries", value: "3 demo sets" },
      { label: "Threshold", value: "₹9,000 free ship" },
      { label: "Pack options", value: "3× / 4× / 6×" },
      { label: "Totals", value: "Integer paise" },
    ],
    productSlugs: [
      "mf-301-tri-volume-set",
      "mf-302-quartet-folio",
      "mf-303-bench-tray",
    ],
    glossaryTerms: [
      {
        term: "Volume Tier",
        definition: "Automatic line-level percentage discount recalculated on the server at 3, 5 and 10 units.",
      },
    ],
    sources: [
      {
        code: "DEMO-REF-03",
        note: "Internal demo pricing specification (replace before live deployment).",
      },
    ],
  },
  {
    slug: "batch-provenance-system",
    index: "04",
    title: "Batch Provenance & Records",
    shortTitle: "Batch Records",
    summary:
      "How every downloadable sample PDF is generated on demand and stamped clearly as synthetic demo data.",
    context:
      "Rather than linking static mock screenshots, Marin Folio streams real watermarked PDFs via pdf-lib and tracks missing records honestly inside the SQLite database.",
    image: "/images/topic-records.webp",
    imageAlt: "Illustrated Marin Folio document sheet with sage header bar and watermark",
    highlights: [
      { label: "PDF engine", value: "pdf-lib (server)" },
      { label: "Watermark", value: "Every page" },
      { label: "Archive state", value: "Explicitly tagged" },
      { label: "Request flow", value: "Saved to SQLite" },
    ],
    productSlugs: ["mf-101-alpha-folio-ref", "mf-203-archived-lot", "mf-204-pending-entry"],
    glossaryTerms: [
      {
        term: "Archived Lot",
        definition: "Historical fictional batch retained for audit clarity without being presented as active inventory.",
      },
    ],
    sources: [
      {
        code: "DEMO-REF-04",
        note: "Placeholder documentation integrity note for local preview builds.",
      },
    ],
  },
  {
    slug: "archive-bench-hardware",
    index: "05",
    title: "Archive & Bench Hardware",
    shortTitle: "Bench Hardware",
    summary:
      "Low-cost fictional storage cases, logbook tags and transit sleeves for multi-line cart testing.",
    context:
      "Accessory entries make it straightforward to combine low-value SKUs with peptide reference vials when checking cart persistence and checkout receipts.",
    image: "/images/topic-archive.webp",
    imageAlt: "Editorial illustration of Marin Folio protective archive sleeve and tags",
    highlights: [
      { label: "Entries", value: "3 demo SKUs" },
      { label: "Entry price", value: "From ₹420" },
      { label: "Stock", value: "Mixed tiers" },
      { label: "Use", value: "Cart & demo QA" },
    ],
    productSlugs: [
      "mf-401-linen-storage-case",
      "mf-402-folio-tag-cards",
      "mf-403-transit-sleeve",
    ],
    glossaryTerms: [
      {
        term: "Multi-Line Order",
        definition: "Checkout combining distinct SKUs where totals and unit counts are independently verified.",
      },
    ],
    sources: [
      {
        code: "DEMO-REF-05",
        note: "Synthetic hardware specification placeholder.",
      },
    ],
  },
];

export const qualityStandards = [
  {
    num: "I",
    title: "Explicit demo labelling",
    body: "Every catalogue item, batch code and generated PDF displays synthetic demo markers—never fabricated third-party lab endorsements.",
  },
  {
    num: "II",
    title: "Section-linkable documentation",
    body: "Product pages organize Overview, Specifications, Documents, Glossary, Sources and FAQs under direct hash anchors for clean reference.",
  },
  {
    num: "III",
    title: "Atomic local commerce rules",
    body: "Integer paise arithmetic, IMMEDIATE SQLite transactions and idempotent checkout submissions keep cart, receipt and stock in agreement.",
  },
  {
    num: "IV",
    title: "Honest evidence omission",
    body: "Where a record lacks supporting data or an active batch PDF, Marin Folio omits the claim and surfaces a direct request form instead.",
  },
];

export const journalArticles = [
  {
    slug: "designing-a-topic-first-catalogue",
    title: "Designing a topic-first research catalogue",
    category: "Editorial UX",
    publishedAt: "2026-11-18",
    readMinutes: 4,
    excerpt:
      "How bidirectional navigation between subject indices and product entries reduces guesswork in dense analytical catalogues.",
    body: [
      "Shoppers comparing reference materials often arrive with a topic or method question rather than an exact SKU. A compact subject index turns the homepage into a navigable table of contents.",
      "Passing the selected topic query parameter to product detail pages enables a calm 'Return to topic' link at the top of the reading column without trapping users in dead ends.",
    ],
  },
  {
    slug: "honest-missing-evidence-patterns",
    title: "Why omitting unavailable evidence builds better software",
    category: "Standards",
    publishedAt: "2026-12-01",
    readMinutes: 3,
    excerpt:
      "Handling pending documents, archived lots and zero-stock records openly instead of filling templates with dummy certificates.",
    body: [
      "In Marin Folio, MF-204 intentionally omits an available PDF while MF-203 retains an archived record. Reviewers can test both states end to end alongside working watermarked sample downloads.",
      "Every unconfigured external integration—live payments, SMTP email, WhatsApp—is likewise reported honestly inside the interface and README.",
    ],
  },
  {
    slug: "sticky-section-indices-on-mobile",
    title: "Balancing sticky desktop indices with accessible mobile menus",
    category: "Accessibility",
    publishedAt: "2026-12-14",
    readMinutes: 4,
    excerpt:
      "Replacing crowded horizontal tab bars with a sticky left margin index on desktop and a native contents disclosure on phones.",
    body: [
      "Six deep product sections overflow narrow mobile screens when forced into a single tab strip. A native <details> contents menu stays keyboard accessible, works before JavaScript loads and never hides product text.",
    ],
  },
];

export const faqGroups = [
  {
    id: "index",
    label: "Topic Index & Scope",
    items: [
      {
        q: "How do I return to the topic I started from?",
        a: "Click any product listed under a topic panel or topic detail page; the product link preserves ?topic=<slug> and renders a direct return link above the overview.",
      },
      {
        q: "Are citations and purity figures real?",
        a: "No. All citations, purity numbers, batch identifiers and PDFs are synthetic placeholders clearly labelled for local demonstration.",
      },
    ],
  },
  {
    id: "orders",
    label: "Demo Checkout & Requests",
    items: [
      {
        q: "How do I request an item outside the catalogue?",
        a: "Open /request-item and submit the item descriptor and email. The entry saves inside data/marin-folio.sqlite and appears in /admin.",
      },
      {
        q: "Can I run Marin Folio alongside the other three storefronts?",
        a: "Yes. Marin Folio uses port 3002, cookie prefix marin_folio, localStorage prefix marin_folio_v1 and its own independent SQLite database.",
      },
    ],
  },
];

export const policyDrafts = {
  about: {
    title: "About Marin Folio",
    subtitle: "Editable demo publication overview",
    sections: [
      {
        heading: "Research library & storefront pattern",
        body: "Marin Folio models a calm, porcelain-white editorial index connecting research topics directly to product monographs, standards, glossary definitions and local demo checkout.",
      },
    ],
  },
  shipping: {
    title: "Shipping Draft",
    subtitle: "Local demo placeholder — replace before live launch",
    sections: [
      {
        heading: "Demo shipping schedule",
        body: "Orders under ₹9,000 incur ₹150 demo shipping; ₹9,000 and above ship free in simulation. Test COD adds ₹60 unless disabled for isolated tests.",
      },
    ],
  },
  returns: {
    title: "Returns Draft",
    subtitle: "Local demo placeholder",
    sections: [
      {
        heading: "Issue reporting",
        body: "Publish your verified discrepancy and returns policy here before switching APP_MODE=live.",
      },
    ],
  },
  privacy: {
    title: "Privacy Draft",
    subtitle: "Local demo storage summary",
    sections: [
      {
        heading: "Isolated local data",
        body: "Accounts, orders and requests are stored solely in ./data/marin-folio.sqlite with email previews saved in ./storage/outbox/.",
      },
    ],
  },
  terms: {
    title: "Terms Draft",
    subtitle: "Demonstration terms placeholder",
    sections: [
      {
        heading: "No live sales",
        body: "This application operates purely as a local demo using fictional inventory and simulated payment events.",
      },
    ],
  },
  researchUse: {
    title: "Research-Use Notice",
    subtitle: "Laboratory scope statement",
    sections: [
      {
        heading: "Scope",
        body: "Every fictional record is presented solely for in-vitro catalogue demonstration. Personal dosing, preparation guides and treatment advice are excluded.",
      },
    ],
  },
};
