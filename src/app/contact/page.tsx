import { Mail, MapPin, Phone } from "lucide-react";
import { PageShell, SectionIntro } from "../components";
import { getContent } from "../lib/content";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const content = await getContent();

  return (
    <PageShell content={content}>
      <section className="bg-slate-50 py-12 sm:py-16 lg:py-24">
        <SectionIntro
          eyebrow={content.contactPage.eyebrow}
          title={content.contactPage.title}
          description={content.contactPage.description}
        />
      </section>
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="site-container grid gap-8 lg:gap-10 lg:grid-cols-2 xl:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-lg bg-[#061833] p-6 sm:p-8 lg:p-10 text-white">
            <h2 className="text-2xl font-semibold">Contact details</h2>
            <div className="mt-8 grid gap-5 text-sm text-slate-200">
              <p className="flex items-center gap-3"><Phone size={18} className="text-emerald-300" /> {content.brand.phone}</p>
              <p className="flex items-center gap-3"><Mail size={18} className="text-emerald-300" /> {content.brand.email}</p>
              <p className="flex items-start gap-3"><MapPin size={18} className="mt-1 text-emerald-300" /> {content.brand.address}</p>
            </div>
          </div>
          <form className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
              <Field label="Name" placeholder="Your name" />
              <Field label="Work Email" placeholder="name@company.com" />
              <Field label="Organization" placeholder="Company or institution" />
              <Field label="Phone" placeholder="+91" />
            </div>
            <label className="mt-5 block text-sm font-semibold text-slate-800">
              Training Requirement
              <textarea
                className="mt-2 min-h-36 w-full rounded-md border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500"
                placeholder="Share audience size, training goals, timeline, and preferred format."
              />
            </label>
            <button className="mt-6 rounded-md bg-violet-700 px-6 py-4 text-sm font-semibold text-white transition hover:bg-violet-800">
              Submit Enquiry
            </button>
          </form>
        </div>
      </section>
    </PageShell>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block text-sm font-semibold text-slate-800">
      {label}
      <input
        className="mt-2 h-12 w-full rounded-md border border-slate-200 px-4 text-sm outline-none transition focus:border-violet-500"
        placeholder={placeholder}
      />
    </label>
  );
}
