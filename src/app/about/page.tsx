import { CTA, CheckList, PageShell, SectionIntro } from "../components";
import { getContent, iconMap } from "../lib/content";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const content = await getContent();

  return (
    <PageShell content={content}>
      <section className="bg-slate-50 py-12 sm:py-16 lg:py-24">
        <div className="site-container grid gap-10 xl:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <SectionIntro
            align="left"
            eyebrow={content.about.eyebrow}
            title={content.about.title}
            description={content.about.description}
          />
          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-950">{content.about.panelTitle}</h2>
            <div className="mt-6">
              <CheckList items={content.about.checklist} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24">
        <div className="site-container grid gap-6 sm:grid-cols-2 xl:grid-cols-4 lg:gap-8">
          {content.metrics.map((metric) => (
            <div key={metric.label} className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <p className="text-4xl font-semibold text-violet-700">{metric.value}</p>
              <p className="mt-2 text-sm font-medium text-slate-600">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#061833] py-12 sm:py-16 lg:py-24 text-white">
        <div className="site-container grid gap-6 md:grid-cols-3 lg:gap-8">
          {content.differentiators.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div key={item.title} className="rounded-lg border border-white/10 p-6 sm:p-8 lg:p-10">
                <Icon className="text-emerald-300" size={30} />
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>
      <CTA content={content} />
    </PageShell>
  );
}
