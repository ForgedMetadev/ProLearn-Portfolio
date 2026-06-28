import { CTA, PageShell, SectionIntro } from "../components";
import { getContent } from "../lib/content";

export const dynamic = "force-dynamic";

export default async function ResourcesPage() {
  const content = await getContent();

  return (
    <PageShell content={content}>
      <section className="bg-slate-50 py-12 sm:py-16 lg:py-24">
        <SectionIntro
          eyebrow={content.resourcesPage.eyebrow}
          title={content.resourcesPage.title}
          description={content.resourcesPage.description}
        />
      </section>
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="site-container grid gap-6 md:grid-cols-2 xl:grid-cols-3 lg:gap-8">
          {content.resources.map((resource) => (
            <article key={resource.title} className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">{resource.type}</p>
              <h2 className="mt-4 text-2xl font-semibold text-slate-950">{resource.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{resource.description}</p>
            </article>
          ))}
        </div>
      </section>
      <CTA content={content} />
    </PageShell>
  );
}
