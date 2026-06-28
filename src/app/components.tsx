import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, Phone, Send } from "lucide-react";
import { SiteContent } from "./lib/content";

export function Logo({ brand }: { brand: SiteContent["brand"] }) {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-3" aria-label={`${brand.name} home`}>
      {brand.logoImage ? (
        <div className="relative flex h-12 w-32 sm:h-14 sm:w-40 items-center justify-start shrink-0">
          <Image src={brand.logoImage} alt={`${brand.name} logo`} fill className="object-contain object-left" sizes="(max-width: 640px) 128px, 160px" priority />
        </div>
      ) : (
        <span className="grid h-12 w-12 place-items-center rounded-full border border-emerald-300/70 bg-white text-xl font-semibold italic text-emerald-700 shadow-sm shrink-0">
          {brand.logoText}
        </span>
      )}
      <span className="min-w-0 leading-tight">
        <span className="block truncate text-base font-semibold tracking-tight text-slate-950 sm:text-lg">
          {brand.name}
        </span>
        <span className="block truncate text-xs font-medium text-emerald-700">{brand.tagline}</span>
      </span>
    </Link>
  );
}

export function Header({ content }: { content: SiteContent }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="site-container flex items-center justify-between gap-4 py-4">
        <Logo brand={content.brand} />
        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-4 text-sm font-medium text-slate-700 xl:flex 2xl:gap-7">
          {content.nav.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap transition hover:text-violet-700">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-md bg-violet-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-700/20 transition hover:bg-violet-800 sm:flex"
          >
            Book Consultation <ArrowRight size={16} />
          </Link>
          <details className="relative xl:hidden">
            <summary className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-md border border-slate-200 text-slate-800 [&::-webkit-details-marker]:hidden">
              <span className="sr-only">Open navigation menu</span>
              <span className="block h-0.5 w-5 bg-current before:mt-[-6px] before:block before:h-0.5 before:w-5 before:bg-current after:mt-[10px] after:block after:h-0.5 after:w-5 after:bg-current" />
            </summary>
            <div className="absolute right-0 mt-3 grid w-[min(88vw,22rem)] gap-1 rounded-lg border border-slate-200 bg-white p-3 shadow-2xl">
              {content.nav.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-md px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ content }: { content: SiteContent }) {
  return (
    <footer className="bg-[#05152c] text-white">
      <div className="site-container grid gap-10 py-12 sm:py-16 lg:py-20 lg:gap-12 md:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
        <div>
          <Logo brand={content.brand} />
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
            {content.brand.footerDescription}
          </p>
        </div>
        <FooterColumn title="Quick Links" items={content.nav.slice(1)} />
        <FooterColumn
          title="Our Solutions"
          items={content.solutions.map((solution) => ({ href: "/solutions", label: solution.title }))}
        />
        <div>
          <h3 className="text-sm font-semibold">Contact Us</h3>
          <div className="mt-5 space-y-4 text-sm text-slate-300">
            <p className="flex items-center gap-3">
              <Phone size={16} /> {content.brand.phone}
            </p>
            <p className="flex items-center gap-3">
              <Mail size={16} /> {content.brand.email}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Start a Conversation <Send size={15} />
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-slate-400">
        © 2026 {content.brand.name}. All rights reserved.
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: { href: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-5 grid gap-3 text-sm text-slate-300">
        {items.map((item) => (
          <Link key={`${item.href}-${item.label}`} href={item.href} className="hover:text-white">
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function PageShell({ children, content }: { children: React.ReactNode; content: SiteContent }) {
  return (
    <>
      <Header content={content} />
      <main>{children}</main>
      <SiteFooter content={content} />
    </>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}>
      <p className="safe-copy text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 sm:text-sm sm:tracking-[0.22em]">{eyebrow}</p>
      <h2 className="balanced-heading mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? <p className="mt-5 text-base leading-7 sm:leading-8 text-slate-600">{description}</p> : null}
    </div>
  );
}

export function CTA({ content }: { content: SiteContent }) {
  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <div
        className="site-container overflow-hidden rounded-lg px-6 py-12 sm:px-10 sm:py-16 lg:p-16"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(5, 10, 28, 0.98), rgba(5, 10, 28, 0.82), rgba(5, 10, 28, 0.62)), url("${content.cta.backgroundImage}")`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-300">
            {content.cta.eyebrow}
          </p>
          <h2 className="balanced-heading mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {content.cta.title}
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-200">{content.cta.description}</p>
          <Link
            href={content.cta.buttonHref}
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-100"
          >
            {content.cta.buttonLabel} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <div className="grid gap-3">
      {items.map((item) => (
        <p key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
          <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={18} />
          {item}
        </p>
      ))}
    </div>
  );
}
