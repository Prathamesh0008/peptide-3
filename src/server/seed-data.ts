import type Database from "better-sqlite3";

export interface SeedCategory {
  id: string;
  slug: string;
  name: string;
  code: string;
  description: string;
  sortOrder: number;
}

export interface SeedVariant {
  id: string;
  sku: string;
  label: string;
  packSize: string;
  pricePaise: number;
  compareAtPaise: number | null;
  stockQty: number;
  lowStockThreshold: number;
}

export interface SeedProduct {
  id: string;
  slug: string;
  categorySlug: string;
  name: string;
  shortCode: string;
  shortDescription: string;
  description: string;
  specs: Record<string, string>;
  imageUrl: string;
  gallery: string[];
  batchCode: string | null;
  featured: boolean;
  sortOrder: number;
  variants: SeedVariant[];
  document?: {
    id: string;
    batchCode: string;
    status: "available" | "missing" | "archived";
    purityDemoValue: string;
    identityMethod: string;
    issuedDate: string;
    summary: string;
  };
}

export const seedCategories: SeedCategory[] = [
  {
    id: "mf-cat-linear",
    slug: "linear-standards",
    name: "Linear Standards",
    code: "01",
    description: "Numbered monograph reference vials with linked glossary entries and sample PDFs.",
    sortOrder: 1,
  },
  {
    id: "mf-cat-assay",
    slug: "assay-controls",
    name: "Assay Controls",
    code: "02",
    description: "Synthetic control vials modelling low-stock thresholds, pending PDFs and archives.",
    sortOrder: 2,
  },
  {
    id: "mf-cat-sets",
    slug: "reference-sets",
    name: "Reference Sets",
    code: "03",
    description: "Multi-vial demo folios illustrating Indian numbering and free-shipping tiers.",
    sortOrder: 3,
  },
  {
    id: "mf-cat-arch",
    slug: "archive-hardware",
    name: "Archive Hardware",
    code: "04",
    description: "Storage cases, folio index tags and transit sleeves for multi-line test orders.",
    sortOrder: 4,
  },
];

export const seedProducts: SeedProduct[] = [
  {
    id: "prod-mf-101",
    slug: "mf-101-alpha-folio-ref",
    categorySlug: "linear-standards",
    name: "MF-101 Alpha Folio Reference",
    shortCode: "MF-101",
    shortDescription: "Flagship fictional monograph vial (₹1,250 entry pack) with sample PDF.",
    description: "MF-101 serves as the primary linear standard demonstration record linking overview, specs, glossary terms, placeholder sources and watermarked PDF download.",
    specs: { "Folio Class": "Linear reference (demo)", "Demo Purity Field": "99.1% (synthetic)", "Format": "Sealed glass plate", "Label Series": "Porcelain / Marine" },
    imageUrl: "/images/prod-mf-101.webp",
    gallery: ["/images/prod-mf-101.webp", "/images/topic-linear.webp", "/images/topic-records.webp"],
    batchCode: "MFL-2601-A",
    featured: true,
    sortOrder: 1,
    variants: [
      { id: "var-mf-101-5mg", sku: "MF101-5MG", label: "5 mg folio", packSize: "5 mg", pricePaise: 125000, compareAtPaise: 145000, stockQty: 20, lowStockThreshold: 5 },
      { id: "var-mf-101-10mg", sku: "MF101-10MG", label: "10 mg folio", packSize: "10 mg", pricePaise: 235000, compareAtPaise: null, stockQty: 4, lowStockThreshold: 5 },
      { id: "var-mf-101-20mg", sku: "MF101-20MG", label: "20 mg folio", packSize: "20 mg", pricePaise: 410000, compareAtPaise: null, stockQty: 0, lowStockThreshold: 3 },
    ],
    document: { id: "doc-mfl-2601-a", batchCode: "MFL-2601-A", status: "available", purityDemoValue: "99.1% (sample)", identityMethod: "Synthetic LC-MS", issuedDate: "2026-10-12", summary: "Watermarked folio summary placeholder for MF-101." },
  },
  {
    id: "prod-mf-102",
    slug: "mf-102-beta-control",
    categorySlug: "linear-standards",
    name: "MF-102 Beta Control Entry",
    shortCode: "MF-102",
    shortDescription: "Compact ₹750 entry vial for verifying exact checkout arithmetic.",
    description: "Fictional reference control linked to Topic 01 with balanced stock and instant downloadable sample summary.",
    specs: { "Folio Class": "Control entry (demo)", "Demo Purity Field": "99.0% (synthetic)" },
    imageUrl: "/images/prod-mf-102.webp",
    gallery: ["/images/prod-mf-102.webp", "/images/topic-linear.webp"],
    batchCode: "MFL-2602-B",
    featured: true,
    sortOrder: 2,
    variants: [
      { id: "var-mf-102-2mg", sku: "MF102-2MG", label: "2 mg vial", packSize: "2 mg", pricePaise: 75000, compareAtPaise: null, stockQty: 22, lowStockThreshold: 5 },
      { id: "var-mf-102-5mg", sku: "MF102-5MG", label: "5 mg vial", packSize: "5 mg", pricePaise: 149000, compareAtPaise: 169000, stockQty: 12, lowStockThreshold: 4 },
    ],
    document: { id: "doc-mfl-2602-b", batchCode: "MFL-2602-B", status: "available", purityDemoValue: "99.0% (sample)", identityMethod: "Synthetic HPLC", issuedDate: "2026-10-19", summary: "Watermarked demo record for MF-102." },
  },
  {
    id: "prod-mf-103",
    slug: "mf-103-gamma-fragment",
    categorySlug: "linear-standards",
    name: "MF-103 Gamma Fragment",
    shortCode: "MF-103",
    shortDescription: "Single-unit low-stock demonstration item paired with twin pack.",
    description: "Illustrates last-item concurrency handling and clear topic-to-product backlinks.",
    specs: { "Folio Class": "Linear fragment (demo)", "Demo Purity Field": "98.9% (synthetic)" },
    imageUrl: "/images/prod-mf-103.webp",
    gallery: ["/images/prod-mf-103.webp"],
    batchCode: "MFL-2603-G",
    featured: true,
    sortOrder: 3,
    variants: [
      { id: "var-mf-103-5mg", sku: "MF103-5MG", label: "5 mg vial", packSize: "5 mg", pricePaise: 185000, compareAtPaise: null, stockQty: 1, lowStockThreshold: 3 },
      { id: "var-mf-103-10mg", sku: "MF103-10MG", label: "10 mg twin", packSize: "10 mg", pricePaise: 329000, compareAtPaise: 365000, stockQty: 7, lowStockThreshold: 3 },
    ],
    document: { id: "doc-mfl-2603-g", batchCode: "MFL-2603-G", status: "available", purityDemoValue: "98.9% (sample)", identityMethod: "Synthetic MS", issuedDate: "2026-10-28", summary: "Sample document placeholder for MF-103." },
  },
  {
    id: "prod-mf-104",
    slug: "mf-104-delta-sequence",
    categorySlug: "linear-standards",
    name: "MF-104 Delta Sequence",
    shortCode: "MF-104",
    shortDescription: "Mid-range monograph vial with standard stock and sample PDF.",
    description: "Fictional reference sequence completing the Linear Standards collection.",
    specs: { "Folio Class": "Linear reference (demo)" },
    imageUrl: "/images/prod-mf-104.webp",
    gallery: ["/images/prod-mf-104.webp"],
    batchCode: "MFL-2604-D",
    featured: false,
    sortOrder: 4,
    variants: [
      { id: "var-mf-104-5mg", sku: "MF104-5MG", label: "5 mg vial", packSize: "5 mg", pricePaise: 215000, compareAtPaise: null, stockQty: 14, lowStockThreshold: 4 },
      { id: "var-mf-104-15mg", sku: "MF104-15MG", label: "15 mg vial", packSize: "15 mg", pricePaise: 540000, compareAtPaise: null, stockQty: 5, lowStockThreshold: 2 },
    ],
    document: { id: "doc-mfl-2604-d", batchCode: "MFL-2604-D", status: "available", purityDemoValue: "99.3% (sample)", identityMethod: "Synthetic LC-UV", issuedDate: "2026-11-04", summary: "Sample document placeholder for MF-104." },
  },
  {
    id: "prod-mf-201",
    slug: "mf-201-matrix-control",
    categorySlug: "assay-controls",
    name: "MF-201 Matrix Control",
    shortCode: "MF-201",
    shortDescription: "Assay control vial linked to Topic 02 with full documentation sections.",
    description: "Demonstrates research-library style cross-links between controls and glossary entries.",
    specs: { "Folio Class": "Assay control (demo)", "Demo Purity Field": "99.4% (synthetic)" },
    imageUrl: "/images/prod-mf-201.webp",
    gallery: ["/images/prod-mf-201.webp", "/images/topic-assay.webp"],
    batchCode: "MFL-2605-M",
    featured: true,
    sortOrder: 5,
    variants: [
      { id: "var-mf-201-5mg", sku: "MF201-5MG", label: "5 mg control", packSize: "5 mg", pricePaise: 279000, compareAtPaise: 315000, stockQty: 11, lowStockThreshold: 4 },
      { id: "var-mf-201-10mg", sku: "MF201-10MG", label: "10 mg control", packSize: "10 mg", pricePaise: 489000, compareAtPaise: null, stockQty: 3, lowStockThreshold: 4 },
    ],
    document: { id: "doc-mfl-2605-m", batchCode: "MFL-2605-M", status: "available", purityDemoValue: "99.4% (sample)", identityMethod: "Synthetic LC-MS", issuedDate: "2026-11-11", summary: "Sample document placeholder for MF-201." },
  },
  {
    id: "prod-mf-202",
    slug: "mf-202-gradient-marker",
    categorySlug: "assay-controls",
    name: "MF-202 Gradient Marker",
    shortCode: "MF-202",
    shortDescription: "Demo chromatographic marker with single and multi-vial formats.",
    description: "Synthetic entry highlighting volume tier breaks directly on the monograph buy box.",
    specs: { "Folio Class": "Gradient marker (demo)" },
    imageUrl: "/images/prod-mf-202.webp",
    gallery: ["/images/prod-mf-202.webp"],
    batchCode: "MFL-2606-G",
    featured: true,
    sortOrder: 6,
    variants: [
      { id: "var-mf-202-10mg", sku: "MF202-10MG", label: "10 mg vial", packSize: "10 mg", pricePaise: 345000, compareAtPaise: null, stockQty: 16, lowStockThreshold: 4 },
      { id: "var-mf-202-30mg", sku: "MF202-30MG", label: "3 × 10 mg set", packSize: "30 mg", pricePaise: 915000, compareAtPaise: 1035000, stockQty: 6, lowStockThreshold: 2 },
    ],
    document: { id: "doc-mfl-2606-g", batchCode: "MFL-2606-G", status: "available", purityDemoValue: "99.2% (sample)", identityMethod: "Synthetic HPLC", issuedDate: "2026-11-19", summary: "Sample document placeholder for MF-202." },
  },
  {
    id: "prod-mf-203",
    slug: "mf-203-archived-lot",
    categorySlug: "assay-controls",
    name: "MF-203 Archived Control (OOS)",
    shortCode: "MF-203",
    shortDescription: "Zero-stock entry with archived document status for restock testing.",
    description: "Both variants sit at zero stock so readers can verify blocked purchases and restock alerts.",
    specs: { "Folio Class": "Archived control (demo)" },
    imageUrl: "/images/prod-mf-203.webp",
    gallery: ["/images/prod-mf-203.webp"],
    batchCode: "MFL-2607-R",
    featured: false,
    sortOrder: 7,
    variants: [
      { id: "var-mf-203-5mg", sku: "MF203-5MG", label: "5 mg vial", packSize: "5 mg", pricePaise: 199000, compareAtPaise: null, stockQty: 0, lowStockThreshold: 3 },
    ],
    document: { id: "doc-mfl-2607-r", batchCode: "MFL-2607-R", status: "archived", purityDemoValue: "Archived", identityMethod: "Historical placeholder", issuedDate: "2026-08-14", summary: "Archived synthetic record retained for transparency." },
  },
  {
    id: "prod-mf-204",
    slug: "mf-204-pending-entry",
    categorySlug: "assay-controls",
    name: "MF-204 Pending Evidence Entry",
    shortCode: "MF-204",
    shortDescription: "Intentionally omits an available PDF to test honest missing-evidence UX.",
    description: "Demonstrates how Marin Folio handles entries whose supporting batch document has not been attached yet.",
    specs: { "Folio Class": "Pending-doc case (demo)" },
    imageUrl: "/images/prod-mf-204.webp",
    gallery: ["/images/prod-mf-204.webp"],
    batchCode: "MFL-2608-P",
    featured: true,
    sortOrder: 8,
    variants: [
      { id: "var-mf-204-5mg", sku: "MF204-5MG", label: "5 mg vial", packSize: "5 mg", pricePaise: 169000, compareAtPaise: null, stockQty: 13, lowStockThreshold: 3 },
      { id: "var-mf-204-10mg", sku: "MF204-10MG", label: "10 mg vial", packSize: "10 mg", pricePaise: 299000, compareAtPaise: null, stockQty: 8, lowStockThreshold: 3 },
    ],
    document: { id: "doc-mfl-2608-p", batchCode: "MFL-2608-P", status: "missing", purityDemoValue: "Pending", identityMethod: "Unavailable (demo)", issuedDate: "2026-12-02", summary: "Deliberately missing document state for request testing." },
  },
  {
    id: "prod-mf-301",
    slug: "mf-301-tri-volume-set",
    categorySlug: "reference-sets",
    name: "MF-301 Tri-Volume Set",
    shortCode: "MF-301",
    shortDescription: "Three-vial boxed folio illustrating bundled INR pricing.",
    description: "Synthetic carton bundle linked directly to Topic 03 (Multi-Vial Reference Sets).",
    specs: { "Contents": "3 placeholder vials" },
    imageUrl: "/images/prod-mf-301.webp",
    gallery: ["/images/prod-mf-301.webp", "/images/topic-sets.webp"],
    batchCode: "MFL-2609-S",
    featured: false,
    sortOrder: 9,
    variants: [
      { id: "var-mf-301-3", sku: "MF301-3X", label: "3-vial folio", packSize: "3 × 5 mg", pricePaise: 525000, compareAtPaise: 580000, stockQty: 7, lowStockThreshold: 2 },
      { id: "var-mf-301-6", sku: "MF301-6X", label: "6-vial folio", packSize: "6 × 5 mg", pricePaise: 960000, compareAtPaise: 1090000, stockQty: 4, lowStockThreshold: 2 },
    ],
    document: { id: "doc-mfl-2609-s", batchCode: "MFL-2609-S", status: "available", purityDemoValue: "99.3% (sample)", identityMethod: "Composite placeholder", issuedDate: "2026-12-04", summary: "Sample folio bundle record." },
  },
  {
    id: "prod-mf-302",
    slug: "mf-302-quartet-folio",
    categorySlug: "reference-sets",
    name: "MF-302 Quartet Folio Box",
    shortCode: "MF-302",
    shortDescription: "Four-vial demo set exceeding the ₹9,000 free-shipping boundary.",
    description: "Formatted in Indian numbering (₹10,800) with server-verified totals.",
    specs: { "Contents": "4 placeholder vials" },
    imageUrl: "/images/prod-mf-302.webp",
    gallery: ["/images/prod-mf-302.webp"],
    batchCode: "MFL-2610-Q",
    featured: false,
    sortOrder: 10,
    variants: [
      { id: "var-mf-302-4", sku: "MF302-4X", label: "4-vial box", packSize: "4 × 10 mg", pricePaise: 1080000, compareAtPaise: 1180000, stockQty: 5, lowStockThreshold: 2 },
    ],
    document: { id: "doc-mfl-2610-q", batchCode: "MFL-2610-Q", status: "available", purityDemoValue: "99.1% (sample)", identityMethod: "Composite placeholder", issuedDate: "2026-12-08", summary: "Sample quartet folio record." },
  },
  {
    id: "prod-mf-303",
    slug: "mf-303-bench-tray",
    categorySlug: "reference-sets",
    name: "MF-303 Bench Archive Tray",
    shortCode: "MF-303",
    shortDescription: "Organiser tray without an attached document row.",
    description: "Exercises product pages cleanly when no batch PDF record exists.",
    specs: { "Material": "Anodized placeholder tray" },
    imageUrl: "/images/prod-mf-303.webp",
    gallery: ["/images/prod-mf-303.webp"],
    batchCode: null,
    featured: false,
    sortOrder: 11,
    variants: [
      { id: "var-mf-303-10", sku: "MF303-10", label: "10-slot tray", packSize: "1 unit", pricePaise: 155000, compareAtPaise: null, stockQty: 18, lowStockThreshold: 4 },
      { id: "var-mf-303-20", sku: "MF303-20", label: "20-slot tray", packSize: "1 unit", pricePaise: 265000, compareAtPaise: null, stockQty: 3, lowStockThreshold: 4 },
    ],
  },
  {
    id: "prod-mf-401",
    slug: "mf-401-linen-storage-case",
    categorySlug: "archive-hardware",
    name: "MF-401 Linen Storage Case",
    shortCode: "MF-401",
    shortDescription: "Hard-cover demo storage case for reference vials.",
    description: "Fictional accessory supporting multi-line cart tests.",
    specs: { "Capacity": "12 vials (demo)" },
    imageUrl: "/images/prod-mf-401.webp",
    gallery: ["/images/prod-mf-401.webp"],
    batchCode: "MFL-2611-H",
    featured: false,
    sortOrder: 12,
    variants: [
      { id: "var-mf-401-1", sku: "MF401-1", label: "Single case", packSize: "1 unit", pricePaise: 89000, compareAtPaise: null, stockQty: 26, lowStockThreshold: 5 },
    ],
    document: { id: "doc-mfl-2611-h", batchCode: "MFL-2611-H", status: "available", purityDemoValue: "Spec card (sample)", identityMethod: "Material sheet", issuedDate: "2026-12-11", summary: "Sample accessory sheet." },
  },
  {
    id: "prod-mf-402",
    slug: "mf-402-folio-tag-cards",
    categorySlug: "archive-hardware",
    name: "MF-402 Folio Index Cards",
    shortCode: "MF-402",
    shortDescription: "Printed demo archival index cards (100-pack).",
    description: "Low-cost synthetic accessory for cart quantity testing.",
    specs: { "Count": "100 blank cards" },
    imageUrl: "/images/prod-mf-402.webp",
    gallery: ["/images/prod-mf-402.webp"],
    batchCode: "MFL-2612-C",
    featured: false,
    sortOrder: 13,
    variants: [
      { id: "var-mf-402-100", sku: "MF402-100", label: "100-card pack", packSize: "100 cards", pricePaise: 42000, compareAtPaise: null, stockQty: 38, lowStockThreshold: 8 },
    ],
  },
  {
    id: "prod-mf-403",
    slug: "mf-403-transit-sleeve",
    categorySlug: "archive-hardware",
    name: "MF-403 Transit Sleeve Pack",
    shortCode: "MF-403",
    shortDescription: "Low-stock fictional sleeve pack for simulated orders.",
    description: "Completes the 14-item Marin Folio catalogue.",
    specs: { "Count": "5 protective sleeves" },
    imageUrl: "/images/prod-mf-403.webp",
    gallery: ["/images/prod-mf-403.webp"],
    batchCode: "MFL-2613-T",
    featured: false,
    sortOrder: 14,
    variants: [
      { id: "var-mf-403-5", sku: "MF403-5", label: "5-sleeve pack", packSize: "5 units", pricePaise: 62000, compareAtPaise: null, stockQty: 2, lowStockThreshold: 5 },
      { id: "var-mf-403-15", sku: "MF403-15", label: "15-sleeve pack", packSize: "15 units", pricePaise: 165000, compareAtPaise: null, stockQty: 10, lowStockThreshold: 3 },
    ],
  },
];

export function seedDatabase(db: Database.Database): void {
  const insertCat = db.prepare(`INSERT OR IGNORE INTO categories (id, slug, name, code, description, sort_order, active) VALUES (@id, @slug, @name, @code, @description, @sortOrder, 1)`);
  const findCat = db.prepare(`SELECT id FROM categories WHERE slug = ?`);
  const insertProd = db.prepare(`INSERT OR IGNORE INTO products (id, slug, category_id, name, short_code, short_description, description, specs_json, image_url, gallery_json, batch_code, featured, active, sort_order) VALUES (@id, @slug, @categoryId, @name, @shortCode, @shortDescription, @description, @specsJson, @imageUrl, @galleryJson, @batchCode, @featured, 1, @sortOrder)`);
  const insertVariant = db.prepare(`INSERT OR IGNORE INTO product_variants (id, product_id, sku, label, pack_size, price_paise, compare_at_paise, stock_qty, low_stock_threshold, image_url, sort_order, active) VALUES (@id, @productId, @sku, @label, @packSize, @pricePaise, @compareAtPaise, @stockQty, @lowStockThreshold, NULL, @sortOrder, 1)`);
  const insertDoc = db.prepare(`INSERT OR IGNORE INTO batch_documents (id, product_id, batch_code, status, purity_demo_value, identity_method, issued_date, summary) VALUES (@id, @productId, @batchCode, @status, @purityDemoValue, @identityMethod, @issuedDate, @summary)`);

  db.transaction(() => {
    for (const c of seedCategories) insertCat.run(c);
    for (const p of seedProducts) {
      const cat = findCat.get(p.categorySlug) as { id: string } | undefined;
      if (!cat) continue;
      insertProd.run({
        id: p.id, slug: p.slug, categoryId: cat.id, name: p.name, shortCode: p.shortCode,
        shortDescription: p.shortDescription, description: p.description, specsJson: JSON.stringify(p.specs),
        imageUrl: p.imageUrl, galleryJson: JSON.stringify(p.gallery), batchCode: p.batchCode,
        featured: p.featured ? 1 : 0, sortOrder: p.sortOrder,
      });
      p.variants.forEach((v, idx) => insertVariant.run({ ...v, productId: p.id, sortOrder: idx + 1 }));
      if (p.document) insertDoc.run({ ...p.document, productId: p.id });
    }
  })();
}
