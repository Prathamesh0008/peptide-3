"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { BookOpen } from "lucide-react";
import { siteConfig } from "@/config/site";

type GateState = "checking" | "open" | "accepted" | "declined";
const EVT = `${siteConfig.storagePrefix}_notice_evt`;
function sub(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVT, cb);
  return () => { window.removeEventListener("storage", cb); window.removeEventListener(EVT, cb); };
}
function snap(): GateState {
  try {
    const v = window.localStorage.getItem(siteConfig.noticeGate.storageKey);
    return v === "accepted" ? "accepted" : v === "declined" ? "declined" : "open";
  } catch { return "open"; }
}

export function NoticeGate() {
  const status = useSyncExternalStore<GateState>(sub, snap, () => "checking");
  const ref = useRef<HTMLButtonElement | null>(null);
  useEffect(() => { if (status === "open") ref.current?.focus(); }, [status]);
  if (status === "checking" || status === "accepted") return null;

  const setGate = (n: "accepted" | "declined" | "open") => {
    try {
      if (n === "open") window.localStorage.removeItem(siteConfig.noticeGate.storageKey);
      else window.localStorage.setItem(siteConfig.noticeGate.storageKey, n);
      if (n === "accepted") document.cookie = `${siteConfig.noticeGate.cookieName}=accepted; path=/; max-age=2592000; SameSite=Lax`;
      window.dispatchEvent(new Event(EVT));
    } catch { /* ignore */ }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-marine/85 p-4 backdrop-blur-md"
      role="dialog" aria-modal="true" aria-labelledby="mf-gate-title"
      onKeyDown={(e) => { if (e.key === "Escape") setGate("declined"); }}
    >
      <div className="glass-surface w-full max-w-lg rounded-2xl p-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-marine-soft/10 px-4 py-2 font-mono text-xs uppercase tracking-widest text-sage">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>{siteConfig.noticeGate.eyebrow}</span>
        </div>
        <h2 id="mf-gate-title" className="mt-4 font-serif text-2xl text-porcelain">
          {status === "declined" ? siteConfig.noticeGate.declineHeading : siteConfig.noticeGate.title}
        </h2>
        <p className="mt-4 text-base text-ink-muted">
          {status === "declined" ? siteConfig.noticeGate.declineBody : siteConfig.noticeGate.body}
        </p>
        {status === "declined" ? (
          <button type="button" onClick={() => setGate("open")} className="mt-6 w-full rounded-full bg-porcelain px-6 py-4 text-base font-semibold text-marine">
            Review acknowledgement
          </button>
        ) : (
          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <button ref={ref} type="button" onClick={() => setGate("accepted")} className="flex-1 rounded-full bg-porcelain px-6 py-4 text-base font-semibold text-marine hover:bg-sage">
              {siteConfig.noticeGate.confirmLabel}
            </button>
            <button type="button" onClick={() => setGate("declined")} className="glass-pill rounded-full px-6 py-4 text-base font-medium text-porcelain hover:border-sage">
              {siteConfig.noticeGate.declineLabel}
            </button>
          </div>
        )}
        <p className="mt-6 text-xs text-ink-muted">
          <Link href="/terms" onClick={() => setGate("accepted")} className="underline">Terms</Link> · <Link href="/privacy" onClick={() => setGate("accepted")} className="underline">Privacy</Link>
        </p>
      </div>
    </div>
  );
}
