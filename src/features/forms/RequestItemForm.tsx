"use client";

import { useState } from "react";

export function RequestItemForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [itemRef, setItemRef] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ kind: "idle" | "busy" | "ok" | "err"; msg: string }>({ kind: "idle", msg: "" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus({ kind: "busy", msg: "" });
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "batch_request",
        name,
        email,
        batchCode: itemRef,
        subject: `Outside-catalogue request: ${itemRef}`,
        message,
      }),
    });
    const d = await res.json();
    if (!res.ok) {
      setStatus({ kind: "err", msg: d.error || "Could not submit request." });
      return;
    }
    setStatus({ kind: "ok", msg: d.message });
    setItemRef("");
    setMessage("");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 border border-rule bg-white p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ri-name" className="block text-xs font-semibold text-marine">Your name</label>
          <input id="ri-name" required value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full border border-rule bg-porcelain px-3 py-2.5 text-sm" />
        </div>
        <div>
          <label htmlFor="ri-email" className="block text-xs font-semibold text-marine">Email</label>
          <input id="ri-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 w-full border border-rule bg-porcelain px-3 py-2.5 text-sm" />
        </div>
      </div>
      <div>
        <label htmlFor="ri-item" className="block text-xs font-semibold text-marine">Item code or reference name</label>
        <input id="ri-item" required value={itemRef} onChange={(e) => setItemRef(e.target.value)} placeholder="Example: Custom demo sequence ref" className="mt-1.5 w-full border border-rule bg-porcelain px-3 py-2.5 text-sm" />
      </div>
      <div>
        <label htmlFor="ri-msg" className="block text-xs font-semibold text-marine">Notes / pack size interest</label>
        <textarea id="ri-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="mt-1.5 w-full border border-rule bg-porcelain px-3 py-2.5 text-sm" />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status.kind === "busy"} className="bg-marine px-6 py-2.5 text-sm font-medium text-porcelain hover:bg-marine-soft">
          {status.kind === "busy" ? "Saving…" : "Submit catalogue request"}
        </button>
        {status.msg ? <p role="status" className={`text-sm ${status.kind === "err" ? "text-red-700" : "text-sage"}`}>{status.msg}</p> : null}
      </div>
    </form>
  );
}
