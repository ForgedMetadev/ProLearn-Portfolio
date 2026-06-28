import { CTA, CheckList, PageShell, SectionIntro } from "../components";
import { getContent } from "../lib/content";

export const dynamic = "force-dynamic";

export default async function ProgramsPage() {
  const content = await getContent();

  return (
    <PageShell content={content}>
      <section
        className="py-16 sm:py-24 lg:py-32"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(5, 10, 28, 0.98), rgba(5, 10, 28, 0.82), rgba(5, 10, 28, 0.62)), url("${content.programsPage.backgroundImage}")`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="site-container">
          <p className="safe-copy text-xs font-bold uppercase tracking-[0.18em] text-emerald-300 sm:text-sm sm:tracking-[0.22em]">{content.programsPage.eyebrow}</p>
          <h1 className="balanced-heading mt-4 max-w-5xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl 2xl:text-7xl">
            {content.programsPage.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            {content.programsPage.description}
          </p>
        </div>
      </section>
      <section className="py-12 sm:py-16 lg:py-24">
        <SectionIntro eyebrow="Featured curriculum" title="High-demand learning tracks" />
        <div className="site-container mt-10 grid gap-6 sm:mt-12 md:grid-cols-2 xl:grid-cols-3 lg:gap-8">
          {content.programs.map((program, index) => (
            <div key={program} className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <p className="text-sm font-semibold text-violet-700">Track {String(index + 1).padStart(2, "0")}</p>
              <h2 className="mt-3 text-xl font-semibold text-slate-950">{program}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Modular, workshop-ready curriculum with exercises, assessment moments,
                and manager-friendly reinforcement.
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-slate-50 py-12 sm:py-16 lg:py-24">
        <div className="site-container grid gap-10 lg:grid-cols-2 lg:gap-12">
          <SectionIntro align="left" eyebrow="Delivery model" title={content.programsPage.deliveryTitle} />
          <CheckList items={content.programsPage.checklist} />
        </div>
      </section>
      <CTA content={content} />
    </PageShell>
  );
}
