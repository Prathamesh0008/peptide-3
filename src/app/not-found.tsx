import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-sage">
        404 · Not found
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink">
        That record does not exist
      </h1>
      <p className="mt-3 text-sm text-ink-muted">
        The pack, collection or batch document URL could not be found in Marin Folio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/shop"
          className="bg-marine px-5 py-2.5 text-sm font-medium text-porcelain transition-colors hover:bg-marine-soft"
        >
          Browse catalogue
        </Link>
        <Link
          href="/documents"
          className="border border-rule bg-white px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-marine"
        >
          Check lab results
        </Link>
      </div>
    </section>
  );
}
