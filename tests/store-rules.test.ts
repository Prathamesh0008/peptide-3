import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { formatInr } from "../src/lib/money";
import { researchTopics } from "../src/content/site-content";
import { createIsolatedDb } from "../src/server/db";
import { createOrderAtomic, getAuthorizedOrderByNumber } from "../src/server/orders";
import { generateWatermarkedSamplePdf } from "../src/server/pdf";
import { seedDatabase } from "../src/server/seed-data";

const addr = {
  fullName: "Demo Reader", email: "reader@example.com", phone: "9876543210",
  line1: "12 FC Road Demo", city: "Pune", state: "Maharashtra", pinCode: "411004",
};

test("isolated exact order ₹3,250 & topic links resolve to seeded products", () => {
  const dbPath = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "mf-test-")), "t.sqlite");
  const db = createIsolatedDb(dbPath);
  seedDatabase(db);

  assert.equal(formatInr(325000), "₹3,250");
  // Verify every topic points to real seeded slugs
  const seededSlugs = new Set(
    (db.prepare("SELECT slug FROM products").all() as Array<{ slug: string }>).map((r) => r.slug)
  );
  for (const t of researchTopics) {
    for (const s of t.productSlugs) {
      assert.ok(seededSlugs.has(s), `Topic ${t.slug} references missing product ${s}`);
    }
  }

  const res = createOrderAtomic(db, {
    idempotencyKey: "mf-idem-3250",
    paymentMethod: "demo_online",
    address: addr,
    disableFeesAndDiscounts: true,
    lines: [
      { variantId: "var-mf-101-5mg", qty: 2 },
      { variantId: "var-mf-102-2mg", qty: 1 },
    ],
  });
  assert.equal(res.ok, true);
  if (!res.ok) return;
  assert.equal(res.order.totals.lines.length, 2);
  assert.equal(res.order.totals.unitCount, 3);
  assert.equal(res.order.totals.totalPaise, 325000);

  const dup = createOrderAtomic(db, {
    idempotencyKey: "mf-idem-3250",
    paymentMethod: "demo_online",
    address: addr,
    disableFeesAndDiscounts: true,
    lines: [
      { variantId: "var-mf-101-5mg", qty: 2 },
      { variantId: "var-mf-102-2mg", qty: 1 },
    ],
  });
  assert.equal(dup.ok, true);
  if (dup.ok) assert.equal(dup.order.duplicate, true);
  assert.ok(getAuthorizedOrderByNumber(db, res.order.orderNumber, { guestToken: res.order.guestTrackingToken }));
  db.close();
});

test("last-item guard and watermarked sample PDF", async () => {
  const dbPath = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "mf-race-")), "t.sqlite");
  const db = createIsolatedDb(dbPath);
  seedDatabase(db);
  const w = createOrderAtomic(db, { idempotencyKey: "mf-race-1", paymentMethod: "cod", address: addr, lines: [{ variantId: "var-mf-103-5mg", qty: 1 }] });
  const l = createOrderAtomic(db, { idempotencyKey: "mf-race-2", paymentMethod: "cod", address: addr, lines: [{ variantId: "var-mf-103-5mg", qty: 1 }] });
  assert.equal(w.ok, true);
  assert.equal(l.ok, false);
  const pdf = await generateWatermarkedSamplePdf({
    id: "d1", batchCode: "MFL-TEST-1", productName: "MF-101", shortCode: "MF-101",
    categoryName: "Linear Standards", status: "available", purityDemoValue: "99.1% (sample)",
    identityMethod: "Synthetic LC-MS", issuedDate: "2026-12-30", summary: "Demo test PDF",
  });
  assert.equal(Buffer.from(pdf.slice(0, 5)).toString("ascii"), "%PDF-");
  db.close();
});
