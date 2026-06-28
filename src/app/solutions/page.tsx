import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTA, PageShell, SectionIntro } from "../components";
import { getContent, iconMap } from "../lib/content";

export const dynamic = "force-dynamic";

export default async function SolutionsPage() {
  const content = await getContent();

  return (
    <PageShell content={content}>
      <section className="bg-slate-50 py-12 sm:py-16 lg:py-24">
        <SectionIntro
          eyebrow={content.home.solutionsEyebrow}
          title={content.home.solutionsTitle}
          description={content.home.solutionsDescription}
        />
      </section>
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="site-container grid gap-6 md:grid-cols-2 2xl:grid-cols-4 lg:gap-8">
          {content.solutions.map((solution) => {
            const Icon = iconMap[solution.icon];
            return (
              <article key={solution.title} className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                <Icon className="text-violet-700" size={34} />
                <h2 className="mt-6 text-2xl font-semibold text-slate-950">{solution.title}</h2>
                <p className="mt-4 text-base leading-8 text-slate-600">{solution.description}</p>
                <Link href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
                  Discuss this solution <ArrowRight size={16} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
      <CTA content={content} />
    </PageShell>
  );
}
