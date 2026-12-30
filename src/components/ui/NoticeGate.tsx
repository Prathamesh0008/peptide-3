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
      className="fixed inset-0 z-[120] flex items-center justify-center bg-marine/75 p-4 backdrop-blur-xs"
      role="dialog" aria-modal="true" aria-labelledby="mf-gate-title"
      onKeyDown={(e) => { if (e.key === "Escape") setGate("declined"); }}
    >
      <div className="w-full max-w-lg border border-rule bg-porcelain p-8 shadow-2xl">
        {status === "declined" ? (
          <>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">{siteConfig.name}</p>
            <h2 id="mf-gate-title" className="mt-2 font-serif text-3xl text-marine">{siteConfig.noticeGate.declineHeading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{siteConfig.noticeGate.declineBody}</p>
            <div className="mt-5 flex gap-4 text-xs font-medium text-marine underline underline-offset-4">
              <Link href="/research-use" onClick={() => setGate("accepted")}>Research-use notice</Link>
              <Link href="/terms" onClick={() => setGate("accepted")}>Terms</Link>
              <Link href="/privacy" onClick={() => setGate("accepted")}>Privacy</Link>
            </div>
            <button type="button" onClick={() => setGate("open")} className="mt-6 w-full bg-marine px-4 py-3 text-sm font-medium text-porcelain hover:bg-marine-soft">
              Review acknowledgement
            </button>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-sage">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.noticeGate.eyebrow}</span>
            </div>
            <h2 id="mf-gate-title" className="mt-3 font-serif text-3xl leading-tight text-marine">
              {siteConfig.noticeGate.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{siteConfig.noticeGate.body}</p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button ref={ref} type="button" onClick={() => setGate("accepted")} className="flex-1 bg-marine px-5 py-3 text-sm font-medium text-porcelain hover:bg-marine-soft">
                {siteConfig.noticeGate.confirmLabel}
              </button>
              <button type="button" onClick={() => setGate("declined")} className="border border-rule bg-paper-sage px-5 py-3 text-sm font-medium text-marine hover:border-marine">
                {siteConfig.noticeGate.declineLabel}
              </button>
            </div>
            <p className="mt-5 border-t border-rule pt-4 text-[11px] text-ink-muted">
              Scoped strictly to {siteConfig.name} (port 3002). See <Link href="/terms" onClick={() => setGate("accepted")} className="underline">Terms</Link> and <Link href="/privacy" onClick={() => setGate("accepted")} className="underline">Privacy</Link>.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
