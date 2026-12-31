"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export function Accordion({ items, idPrefix = "mf-faq" }: { items: { q: string; a: string }[]; idPrefix?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-rule border-y border-rule">
      {items.map((item, idx) => {
        const isOpen = open === idx;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={`${idPrefix}-btn-${idx}`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-panel-${idx}`}
                onClick={() => setOpen(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left font-serif text-base text-porcelain hover:text-sage"
              >
                <span>{item.q}</span>
                {isOpen ? <Minus className="h-4 w-4 shrink-0 text-sage" /> : <Plus className="h-4 w-4 shrink-0 text-ink-muted" />}
              </button>
            </h3>
            <div id={`${idPrefix}-panel-${idx}`} role="region" aria-labelledby={`${idPrefix}-btn-${idx}`} hidden={!isOpen} className="pb-6 text-base leading-relaxed text-ink-muted">
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
