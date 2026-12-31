"use client";

import Link from "next/link";
import { useState } from "react";
import { Download, FileText, Search } from "lucide-react";
import type { BatchDocRecord } from "@/server/queries";

export function LabResultsClient({
  documents,
  initialRequestCode = "",
}: {
  documents: BatchDocRecord[];
  initialRequestCode?: string;
}) {
  const [query, setQuery] = useState("");
  const [reqName, setReqName] = useState("");
  const [reqEmail, setReqEmail] = useState("");
  const [reqBatch, setReqBatch] = useState(initialRequestCode);
  const [reqNote, setReqNote] = useState("");
  const [reqState, setReqState] = useState<{ kind: "idle" | "busy" | "ok" | "err"; msg: string }>({
    kind: "idle",
    msg: "",
  });

  const q = query.trim().toLowerCase();
  const filtered = q
    ? documents.filter(
        (d) =>
          d.batchCode.toLowerCase().includes(q) ||
          d.productName.toLowerCase().includes(q) ||
          d.shortCode.toLowerCase().includes(q)
      )
    : documents;

  async function submitBatchRequest(e: React.FormEvent) {
    e.preventDefault();
    setReqState({ kind: "busy", msg: "" });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "batch_request",
          name: reqName,
          email: reqEmail,
          batchCode: reqBatch,
          subject: `Batch document request: ${reqBatch}`,
          message: reqNote,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setReqState({ kind: "err", msg: data.error || "Could not submit request." });
        return;
      }
      setReqState({ kind: "ok", msg: data.message });
      setReqNote("");
    } catch {
      setReqState({ kind: "err", msg: "Network error. Please retry." });
    }
  }

  return (
    <div className="space-y-14">
      <div>
        <div className="flex flex-col gap-4 border border-rule bg-marine-soft p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="doc-search" className="sr-only">
              Filter by batch ID or product name
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="doc-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by lot code (e.g. MFL-2601-A) or item…"
              className="w-full border border-rule bg-marine py-2 pl-9 pr-4 text-base text-ink"
            />
          </div>
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            {filtered.length} record(s) · Synthetic demo files
          </p>
        </div>

        <div className="mt-6 overflow-x-auto border border-rule bg-marine-soft">
          <table className="min-w-full divide-y divide-rule text-left text-base">
            <thead className="bg-marine-soft/80 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              <tr>
                <th className="px-4 py-4">Batch Code</th>
                <th className="px-4 py-4">Product</th>
                <th className="px-4 py-4">Sample Field</th>
                <th className="px-4 py-4">Issued</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-ink-muted">
                    No matching batch record found. Use the form below to request a missing batch PDF.
                  </td>
                </tr>
              ) : (
                filtered.map((doc) => (
                  <tr key={doc.id} className="hover:bg-marine/60">
                    <td className="whitespace-nowrap px-4 py-4 font-mono text-xs font-semibold text-ink">
                      {doc.batchCode}
                    </td>
                    <td className="px-4 py-4">
                      <Link
                        href={`/products/${doc.productSlug}`}
                        className="font-medium text-ink hover:text-sage hover:underline underline-offset-4"
                      >
                        {doc.productName}
                      </Link>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-xs text-ink-muted">
                      {doc.purityDemoValue}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 font-mono text-xs text-ink-muted tabular-nums">
                      {doc.issuedDate}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <span
                        className={`inline-block px-2 py-0.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] ${
                          doc.status === "available"
                            ? "bg-marine-soft/80 text-sage"
                            : doc.status === "missing"
                              ? "border border-amber-400/40 bg-amber-950/90 text-amber-300"
                              : "bg-marine-soft/80 text-ink-muted"
                        }`}
                      >
                        {doc.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-right">
                      {doc.status === "available" ? (
                        <div className="inline-flex items-center gap-4">
                          <a
                            href={`/api/documents/${doc.id}/pdf?inline=1`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-sage"
                          >
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                            Preview
                          </a>
                          <a
                            href={`/api/documents/${doc.id}/pdf`}
                            className="inline-flex items-center gap-1 bg-sage px-2 py-2 text-xs font-semibold text-marine hover:bg-porcelain"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            PDF
                          </a>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setReqBatch(doc.batchCode);
                            document.getElementById("request")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="text-xs font-semibold text-amber-300 underline underline-offset-4 hover:text-porcelain"
                        >
                          Request copy
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Batch document request form */}
      <section
        id="request"
        className="border border-rule bg-marine-soft p-6 sm:p-8 scroll-mt-24"
      >
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-sage">
          Missing Record Queue
        </p>
        <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
          Request a batch document
        </h2>
        <p className="mt-2 text-base text-ink-muted">
          Submit a product code or batch identifier (e.g. <span className="font-mono">MFL-2608-P</span>). Saved to SQLite and logged to the local outbox.
        </p>

        <form onSubmit={submitBatchRequest} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="req-name" className="block text-xs font-semibold text-ink">
              Your name
            </label>
            <input
              id="req-name"
              required
              value={reqName}
              onChange={(e) => setReqName(e.target.value)}
              className="mt-2 w-full border border-rule bg-marine px-4 py-2 text-base text-ink"
            />
          </div>
          <div>
            <label htmlFor="req-email" className="block text-xs font-semibold text-ink">
              Email
            </label>
            <input
              id="req-email"
              type="email"
              required
              value={reqEmail}
              onChange={(e) => setReqEmail(e.target.value)}
              className="mt-2 w-full border border-rule bg-marine px-4 py-2 text-base text-ink"
            />
          </div>
          <div>
            <label htmlFor="req-batch" className="block text-xs font-semibold text-ink">
              Batch code or product code
            </label>
            <input
              id="req-batch"
              required
              value={reqBatch}
              onChange={(e) => setReqBatch(e.target.value)}
              placeholder="MFL-2608-P"
              className="mt-2 w-full border border-rule bg-marine px-4 py-2 font-mono text-base text-ink"
            />
          </div>
          <div>
            <label htmlFor="req-note" className="block text-xs font-semibold text-ink">
              Notes (optional)
            </label>
            <input
              id="req-note"
              value={reqNote}
              onChange={(e) => setReqNote(e.target.value)}
              placeholder="Any context for the admin desk"
              className="mt-2 w-full border border-rule bg-marine px-4 py-2 text-base text-ink"
            />
          </div>
          <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={reqState.kind === "busy"}
              className="bg-sage px-6 py-2 text-base font-semibold text-marine hover:bg-porcelain disabled:opacity-60"
            >
              {reqState.kind === "busy" ? "Submitting…" : "Submit batch request"}
            </button>
            {reqState.msg ? (
              <p
                role="status"
                className={`text-base ${
                  reqState.kind === "err" ? "text-red-300" : "text-sage"
                }`}
              >
                {reqState.msg}
              </p>
            ) : null}
          </div>
        </form>
      </section>
    </div>
  );
}
