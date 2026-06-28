import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { CTA, PageShell, SectionIntro } from "./components";
import { getContent, iconMap } from "./lib/content";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getContent();
  const { home } = content;

  return (
    <PageShell content={content}>
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(251, 252, 255, 0.98), rgba(251, 252, 255, 0.84) 36%, rgba(251, 252, 255, 0.1) 68%), url("${home.heroImage}")`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="site-container grid min-h-[620px] items-center gap-8 lg:gap-12 py-14 sm:min-h-[680px] sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.95fr)]">
          <div>
            <p className="safe-copy text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 sm:text-sm sm:tracking-[0.24em]">
              {home.heroEyebrow}
            </p>
            <h1 className="balanced-heading mt-5 max-w-5xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl 2xl:text-7xl">
              {home.heroTitlePrefix}{" "}
              <span className="text-violet-700">{home.heroTitleAccentOne}</span>{" "}
              {home.heroTitleMiddle}{" "}
              <span className="text-emerald-700">{home.heroTitleAccentTwo}</span>
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-7 sm:leading-8 text-slate-700 sm:text-lg">
              {home.heroDescription}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href={home.heroPrimaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-violet-700 px-6 py-4 text-sm font-semibold text-white shadow-xl shadow-violet-700/20 transition hover:bg-violet-800"
              >
                {home.heroPrimaryCta} <ArrowRight size={17} />
              </Link>
              <Link
                href={home.heroSecondaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-violet-300 bg-white/80 px-6 py-4 text-sm font-semibold text-violet-800 backdrop-blur transition hover:border-violet-700"
              >
                {home.heroSecondaryCta} <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <div className="hidden lg:block" />
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-9">
        <p className="text-center text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
          {home.trustedEyebrow}
        </p>
        <div className="site-container mt-7 grid grid-cols-2 gap-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 sm:text-sm md:grid-cols-3 xl:grid-cols-6 xl:gap-4 xl:tracking-[0.18em]">
          {home.logos.map((logo) => (
            <div key={logo} className="border-r border-slate-200 px-4 last:border-r-0">
              {logo}
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24">
        <SectionIntro
          eyebrow={home.solutionsEyebrow}
          title={home.solutionsTitle}
          description={home.solutionsDescription}
        />
        <div className="site-container mt-10 grid gap-6 sm:mt-12 lg:gap-8 md:grid-cols-2 xl:grid-cols-4">
          {content.solutions.map((solution) => {
            const Icon = iconMap[solution.icon];
            return (
              <Link
                href="/solutions"
                key={solution.title}
                className="group rounded-lg border border-slate-200 bg-white p-6 sm:p-8 shadow-sm transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-100"
              >
                <span className="grid h-14 w-14 place-items-center rounded-md bg-emerald-50 text-emerald-700 group-hover:bg-violet-700 group-hover:text-white">
                  <Icon size={25} />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-slate-950">{solution.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{solution.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-[#061833] py-12 lg:py-16 text-white">
        <div className="site-container grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {content.metrics.map((metric) => {
            const Icon = iconMap[metric.icon];
            return (
              <div key={metric.label} className="flex items-center gap-5 border-white/10 xl:border-r xl:last:border-r-0">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-violet-400/50 text-emerald-300">
                  <Icon size={23} />
                </span>
                <div>
                  <p className="text-3xl font-semibold text-white">{metric.value}</p>
                  <p className="mt-1 text-sm text-slate-300">{metric.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="soft-grid bg-slate-50 py-12 sm:py-16 lg:py-24">
        <div className="site-container grid gap-10 xl:grid-cols-[0.75fr_1.25fr] lg:gap-12">
          <SectionIntro
            align="left"
            eyebrow={home.whyEyebrow}
            title={home.whyTitle}
            description={home.whyDescription}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {content.differentiators.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
                  <Icon className="text-violet-700" size={28} />
                  <h3 className="mt-5 text-lg font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24">
        <SectionIntro eyebrow={home.industriesEyebrow} title={home.industriesTitle} />
        <div className="site-container mt-10 grid gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 lg:gap-8">
          {content.industries.map((industry) => {
            const Icon = iconMap[industry.icon];
            return (
              <Link
                href="/industries"
                key={industry.title}
                className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 text-center transition hover:border-emerald-300 hover:shadow-lg"
              >
                <Icon className="mx-auto text-violet-700" size={30} />
                <p className="mt-4 text-sm font-semibold leading-6 text-slate-900">{industry.title}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-50 py-12 sm:py-16 lg:py-24">
        <div className="site-container grid gap-10 xl:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div className="rounded-lg bg-[#061833] p-8 sm:p-10 text-white">
            <Quote className="text-emerald-300" size={34} />
            <p className="mt-8 text-xl font-medium leading-9 sm:text-2xl sm:leading-10">
              {home.testimonialQuote}
            </p>
            <p className="mt-7 text-sm font-semibold text-emerald-200">
              {home.testimonialAuthor}
            </p>
          </div>
          <div>
            <SectionIntro
              align="left"
              eyebrow={home.resourcesEyebrow}
              title={home.resourcesTitle}
            />
            <div className="mt-8 grid gap-6">
              {content.resources.map((resource) => (
                <Link
                  href="/resources"
                  key={resource.title}
                  className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 transition hover:border-violet-300"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
                    {resource.type}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-950">{resource.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{resource.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA content={content} />
    </PageShell>
  );
}
