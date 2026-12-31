import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { journalArticles } from "@/content/site-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = journalArticles.find((a) => a.slug === slug);
  return { title: article?.title ?? "Article" };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = journalArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Journal", href: "/journal" },
          { label: article.category },
        ]}
      />
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-sage">
        {article.category} · {article.publishedAt} · {article.readMinutes} min read
      </p>
      <h1 className="mt-4 font-serif text-2xl font-semibold leading-tight text-ink sm:text-5xl">
        {article.title}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-ink-muted">
        {article.excerpt}
      </p>
      <div className="mt-8 space-y-6 border-t border-rule pt-8 text-base leading-relaxed text-ink">
        {article.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      <div className="mt-10 border-t border-rule pt-6">
        <Link href="/journal" className="text-base font-semibold text-sage underline underline-offset-4">
          Back to all journal notes
        </Link>
      </div>
    </article>
  );
}
