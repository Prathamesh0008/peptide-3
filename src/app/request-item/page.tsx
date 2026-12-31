import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RequestItemForm } from "@/features/forms/RequestItemForm";

export const metadata: Metadata = { title: "Request an Item" };

export default function RequestItemPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Request item" }]} />
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-sage">Off-Catalogue Queue</p>
      <h1 className="mt-2 font-serif text-5xl text-porcelain">Request an item outside the catalogue</h1>
      <p className="mt-2 mb-8 text-base text-ink-muted">
        Requests are saved inside <code className="font-mono">data/marin-folio.sqlite</code> and surfaced inside the admin desk.
      </p>
      <RequestItemForm />
    </section>
  );
}
