import { CTA, PageShell, SectionIntro } from "../components";
import { getContent, iconMap } from "../lib/content";

export const dynamic = "force-dynamic";

export default async function IndustriesPage() {
  const content = await getContent();

  return (
    <PageShell content={content}>
      <section className="bg-slate-50 py-12 sm:py-16 lg:py-24">
        <SectionIntro
          eyebrow={content.industriesPage.eyebrow}
          title={content.industriesPage.title}
          description={content.industriesPage.description}
        />
      </section>
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="site-container grid gap-6 md:grid-cols-2 xl:grid-cols-3 lg:gap-8">
          {content.industries.map((industry) => {
            const Icon = iconMap[industry.icon];
            return (
              <div key={industry.title} className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
                <Icon className="text-emerald-700" size={34} />
                <h2 className="mt-6 text-2xl font-semibold text-slate-950">{industry.title}</h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {industry.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
      <CTA content={content} />
    </PageShell>
  );
}
