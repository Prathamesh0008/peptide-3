import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function PolicyView({ crumb, title, subtitle, sections }: { crumb: string; title: string; subtitle: string; sections: { heading: string; body: string }[] }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: crumb }]} />
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sage">Draft Policy Document</p>
      <h1 className="mt-2 font-serif text-4xl text-marine">{title}</h1>
      <p className="mt-2 text-sm text-ink-muted">{subtitle}</p>
      <div className="mt-8 space-y-6 border-t border-rule pt-8">
        {sections.map((s) => (
          <section key={s.heading} className="border-b border-rule pb-6">
            <h2 className="font-serif text-2xl text-marine">{s.heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
