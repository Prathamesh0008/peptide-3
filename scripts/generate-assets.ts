import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const BRAND_DIR = path.join(ROOT, "public", "brand");
const IMG_DIR = path.join(ROOT, "public", "images");
fs.mkdirSync(BRAND_DIR, { recursive: true });
fs.mkdirSync(IMG_DIR, { recursive: true });

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none">
  <rect width="64" height="64" rx="12" fill="#0E3454"/>
  <rect x="10" y="10" width="44" height="44" stroke="#EBF0EC" stroke-opacity="0.35" stroke-width="2"/>
  <text x="32" y="42" text-anchor="middle" fill="#FAFBFA" font-family="Georgia, serif" font-size="30" font-weight="700">M</text>
  <circle cx="48" cy="18" r="3.5" fill="#7FA087"/>
</svg>`;
const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 40" width="180" height="40" fill="none">
  <rect x="2" y="5" width="30" height="30" fill="#0E3454"/>
  <text x="17" y="27" text-anchor="middle" fill="#FAFBFA" font-family="Georgia, serif" font-size="20">M</text>
  <text x="42" y="26" fill="#0E3454" font-family="Georgia, serif" font-size="18" font-weight="600">Marin Folio</text>
</svg>`;
fs.writeFileSync(path.join(BRAND_DIR, "favicon.svg"), faviconSvg, "utf8");
fs.writeFileSync(path.join(BRAND_DIR, "marin-mark.svg"), markSvg, "utf8");

function buildFolioPlate(opts: { code: string; label: string; plate: string; accent?: string; bg?: string; isSet?: boolean }): string {
  const accent = opts.accent ?? "#5A7662";
  const bg = opts.bg ?? "#F3F6F4";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
    <rect width="800" height="800" fill="${bg}"/>
    <rect x="44" y="44" width="712" height="712" fill="#FAFBFA" stroke="#C8D3CD" stroke-width="1.5"/>
    <rect x="64" y="64" width="672" height="672" fill="none" stroke="${accent}" stroke-opacity="0.28" stroke-width="1"/>
    <text x="86" y="106" fill="#0E3454" font-family="monospace" font-size="13" letter-spacing="2.2">PLATE ${opts.plate}</text>
    <text x="714" y="106" text-anchor="end" fill="${accent}" font-family="monospace" font-size="12" letter-spacing="2">MARIN FOLIO · DEMO</text>
    <line x1="86" y1="126" x2="714" y2="126" stroke="#DCE3DE" stroke-width="1"/>
    <!-- Botanical / geometric monograph rule circle -->
    <circle cx="400" cy="390" r="190" fill="${bg}" stroke="${accent}" stroke-opacity="0.22" stroke-width="1"/>
    <circle cx="400" cy="390" r="145" fill="none" stroke="#0E3454" stroke-opacity="0.1" stroke-dasharray="4 6"/>
    ${
      opts.isSet
        ? `<g transform="translate(0,10)">
             <rect x="235" y="290" width="90" height="205" rx="14" fill="#E3EAE5" stroke="#0E3454" stroke-width="2"/>
             <rect x="250" y="254" width="60" height="36" fill="${accent}"/>
             <rect x="355" y="265" width="94" height="230" rx="14" fill="#FFFFFF" stroke="#0E3454" stroke-width="2.2"/>
             <rect x="370" y="228" width="64" height="37" fill="#0E3454"/>
             <rect x="355" y="340" width="94" height="96" fill="#0E3454"/>
             <text x="402" y="395" text-anchor="middle" fill="#FAFBFA" font-family="Georgia, serif" font-size="22">${opts.code}</text>
             <rect x="476" y="290" width="90" height="205" rx="14" fill="#E3EAE5" stroke="#0E3454" stroke-width="2"/>
             <rect x="491" y="254" width="60" height="36" fill="${accent}"/>
           </g>`
        : `<g>
             <ellipse cx="400" cy="568" rx="95" ry="13" fill="#0E3454" opacity="0.1"/>
             <rect x="348" y="198" width="104" height="36" rx="4" fill="#0E3454"/>
             <rect x="340" y="234" width="120" height="26" fill="${accent}"/>
             <path d="M352 260 H448 V288 C448 308 482 320 482 346 V542 C482 558 470 568 452 568 H348 C330 568 318 558 318 542 V346 C318 320 352 308 352 288 Z" fill="#FFFFFF" stroke="#0E3454" stroke-width="2.2"/>
             <rect x="318" y="362" width="164" height="148" fill="#F2F6F3" stroke="#0E3454" stroke-width="1"/>
             <rect x="318" y="362" width="164" height="10" fill="#0E3454"/>
             <text x="400" y="405" text-anchor="middle" fill="${accent}" font-family="monospace" font-size="11" letter-spacing="2">INDEX ENTRY</text>
             <text x="400" y="448" text-anchor="middle" fill="#0E3454" font-family="Georgia, serif" font-size="34" font-weight="700">${opts.code}</text>
             <text x="400" y="476" text-anchor="middle" fill="#465A68" font-family="system-ui, sans-serif" font-size="13">${opts.label}</text>
             <rect x="336" y="328" width="10" height="205" rx="5" fill="#0E3454" opacity="0.06"/>
           </g>`
    }
    <line x1="86" y1="646" x2="714" y2="646" stroke="#DCE3DE" stroke-width="1"/>
    <text x="86" y="684" fill="#0E3454" font-family="Georgia, serif" font-size="22">${opts.code} — ${opts.label}</text>
    <text x="86" y="708" fill="#5A7662" font-family="monospace" font-size="11" letter-spacing="1.6">ORIGINAL EDITORIAL ILLUSTRATION · FICTIONAL DEMO ITEM</text>
  </svg>`;
}

const files: Array<{ file: string; svg: string }> = [
  { file: "folio-cover.webp", svg: buildFolioPlate({ code: "MF-01", label: "Research Monograph Cover", plate: "I", isSet: true, bg: "#EBF0EC" }) },
  { file: "topic-linear.webp", svg: buildFolioPlate({ code: "MF-101", label: "Linear Sequence Standards", plate: "01", bg: "#EEF3F1" }) },
  { file: "topic-assay.webp", svg: buildFolioPlate({ code: "MF-201", label: "Assay Calibration Controls", plate: "02", accent: "#0E3454", bg: "#F2F5F7" }) },
  { file: "topic-sets.webp", svg: buildFolioPlate({ code: "MF-301", label: "Multi-Vial Reference Sets", plate: "03", isSet: true, bg: "#EBF0EC" }) },
  { file: "topic-records.webp", svg: buildFolioPlate({ code: "DOC-04", label: "Batch Provenance Summary", plate: "04", accent: "#5A7662", bg: "#F4F6F4" }) },
  { file: "topic-archive.webp", svg: buildFolioPlate({ code: "MF-401", label: "Archive &amp; Bench Hardware", plate: "05", isSet: true, accent: "#0E3454", bg: "#F1F3F5" }) },
  { file: "prod-mf-101.webp", svg: buildFolioPlate({ code: "MF-101", label: "Alpha Folio Reference", plate: "1.1" }) },
  { file: "prod-mf-102.webp", svg: buildFolioPlate({ code: "MF-102", label: "Beta Control Entry", plate: "1.2", bg: "#EFF4F5" }) },
  { file: "prod-mf-103.webp", svg: buildFolioPlate({ code: "MF-103", label: "Gamma Fragment", plate: "1.3" }) },
  { file: "prod-mf-104.webp", svg: buildFolioPlate({ code: "MF-104", label: "Delta Sequence", plate: "1.4", bg: "#F4F6F2" }) },
  { file: "prod-mf-201.webp", svg: buildFolioPlate({ code: "MF-201", label: "Matrix Control", plate: "2.1", accent: "#0E3454" }) },
  { file: "prod-mf-202.webp", svg: buildFolioPlate({ code: "MF-202", label: "Gradient Marker", plate: "2.2", bg: "#EEF3F6" }) },
  { file: "prod-mf-203.webp", svg: buildFolioPlate({ code: "MF-203", label: "Archived Control (OOS)", plate: "2.3", accent: "#92400E", bg: "#F6F3EE" }) },
  { file: "prod-mf-204.webp", svg: buildFolioPlate({ code: "MF-204", label: "Pending Evidence Entry", plate: "2.4", accent: "#64748B", bg: "#F3F4F6" }) },
  { file: "prod-mf-301.webp", svg: buildFolioPlate({ code: "MF-301", label: "Tri-Volume Set", plate: "3.1", isSet: true }) },
  { file: "prod-mf-302.webp", svg: buildFolioPlate({ code: "MF-302", label: "Quartet Folio Box", plate: "3.2", isSet: true, accent: "#0E3454" }) },
  { file: "prod-mf-303.webp", svg: buildFolioPlate({ code: "MF-303", label: "Bench Archive Tray", plate: "3.3", isSet: true, bg: "#F2F4F2" }) },
  { file: "prod-mf-401.webp", svg: buildFolioPlate({ code: "MF-401", label: "Linen Storage Case", plate: "4.1", isSet: true }) },
  { file: "prod-mf-402.webp", svg: buildFolioPlate({ code: "MF-402", label: "Folio Index Cards", plate: "4.2", bg: "#F6F5F0" }) },
  { file: "prod-mf-403.webp", svg: buildFolioPlate({ code: "MF-403", label: "Transit Sleeve Pack", plate: "4.3", isSet: true, bg: "#EEF1F0" }) },
];

async function main() {
  for (const f of files) {
    await sharp(Buffer.from(f.svg)).resize(800, 800).webp({ quality: 88 }).toFile(path.join(IMG_DIR, f.file));
  }
  console.log(`Generated ${files.length} Marin Folio WebP plates.`);
}

main().catch((err) => { console.error(err); process.exit(1); });
