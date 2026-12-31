import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LabResultsClient } from "@/features/documents/LabResultsClient";
import { getAllBatchDocuments } from "@/server/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sample Documents" };

export default async function DocumentsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const reqCode = typeof sp.request === "string" ? sp.request : "";
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Documents" }]} />
      <h1 className="font-serif text-5xl text-porcelain">Sample documents & requests</h1>
      <p className="mt-2 mb-8 max-w-2xl text-base text-ink-muted">
        All PDFs are watermarked synthetic summaries generated via pdf-lib. Missing records can be requested directly below.
      </p>
      <LabResultsClient documents={getAllBatchDocuments()} initialRequestCode={reqCode} />
    </section>
  );
}
