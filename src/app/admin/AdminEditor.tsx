"use client";

import { ChangeEvent, useState } from "react";
import Link from "next/link";
import {
  ImageUp,
  LayoutDashboard,
  ListPlus,
  Loader2,
  Minus,
  Plus,
  Save,
  Settings,
  SquarePen,
} from "lucide-react";
import type { SiteContent, IconName } from "../lib/content";

const tabs = [
  "Brand",
  "Home",
  "Pages",
  "Solutions",
  "Metrics",
  "Industries",
  "Programs",
  "Resources",
] as const;

const iconOptions: IconName[] = [
  "BadgeCheck",
  "Banknote",
  "BookOpenCheck",
  "BrainCircuit",
  "BriefcaseBusiness",
  "Building2",
  "Code2",
  "Factory",
  "GraduationCap",
  "HeartPulse",
  "LineChart",
  "MonitorCog",
  "Presentation",
  "ShoppingCart",
  "Sparkles",
  "Target",
  "UsersRound",
];

type Tab = (typeof tabs)[number];

export default function AdminEditor({ initialContent }: { initialContent: SiteContent }) {
  const [content, setContent] = useState(initialContent);
  const [activeTab, setActiveTab] = useState<Tab>("Brand");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  async function save() {
    setStatus("saving");
    const response = await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content),
    });
    setStatus(response.ok ? "saved" : "error");
  }

  function patch(path: string[], value: unknown) {
    setContent((current) => setAtPath(current, path, value));
    setStatus("idle");
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-[#061833] p-5 text-white xl:block">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-emerald-400 text-lg font-bold text-slate-950">
            {content.brand.logoText}
          </span>
          <div>
            <p className="font-semibold">{content.brand.name}</p>
            <p className="text-xs text-slate-300">Content Admin</p>
          </div>
        </div>
        <nav className="mt-10 grid gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-3 rounded-md px-4 py-3 text-left text-sm font-semibold transition ${
                activeTab === tab ? "bg-white text-slate-950" : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <LayoutDashboard size={17} /> {tab}
            </button>
          ))}
        </nav>
      </aside>

      <main className="xl:pl-72">
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur sm:px-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="min-w-0">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Admin Panel</p>
              <h1 className="mt-1 text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
                Manage website content
              </h1>
            </div>
            <div className="grid gap-3 sm:flex sm:flex-wrap sm:items-center lg:justify-end">
              <select
                value={activeTab}
                onChange={(event) => setActiveTab(event.target.value as Tab)}
                className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold sm:w-auto xl:hidden"
              >
                {tabs.map((tab) => (
                  <option key={tab}>{tab}</option>
                ))}
              </select>
              <Link
                href="/"
                className="rounded-md border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700"
              >
                View Site
              </Link>
              <button
                onClick={save}
                disabled={status === "saving"}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-violet-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-800 disabled:opacity-70"
              >
                {status === "saving" ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                {status === "saving" ? "Saving" : "Save Changes"}
              </button>
              <span className="text-sm font-medium text-slate-500">
                {status === "saved" ? "Saved" : status === "error" ? "Save failed" : "Unsaved changes stay local"}
              </span>
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-5 lg:p-8">
          {activeTab === "Brand" ? <BrandPanel content={content} patch={patch} /> : null}
          {activeTab === "Home" ? <HomePanel content={content} patch={patch} /> : null}
          {activeTab === "Pages" ? <PagesPanel content={content} patch={patch} /> : null}
          {activeTab === "Solutions" ? (
            <ContentListPanel
              title="Solutions"
              path={["solutions"]}
              items={content.solutions}
              patch={patch}
              emptyItem={{ title: "New Solution", description: "Describe this solution.", icon: "Target" }}
            />
          ) : null}
          {activeTab === "Metrics" ? <MetricsPanel content={content} patch={patch} /> : null}
          {activeTab === "Industries" ? (
            <ContentListPanel
              title="Industries"
              path={["industries"]}
              items={content.industries}
              patch={patch}
              emptyItem={{ title: "New Industry", description: "Describe this industry.", icon: "Building2" }}
            />
          ) : null}
          {activeTab === "Programs" ? <ProgramsPanel content={content} patch={patch} /> : null}
          {activeTab === "Resources" ? <ResourcesPanel content={content} patch={patch} /> : null}
        </div>
      </main>
    </div>
  );
}

function BrandPanel({ content, patch }: PanelProps) {
  return (
    <Panel title="Brand, Contact & Navigation" icon={<Settings size={20} />}>
      <div className="grid gap-5 lg:grid-cols-2">
        <Input label="Company Name" value={content.brand.name} onChange={(value) => patch(["brand", "name"], value)} />
        <Input label="Tagline" value={content.brand.tagline} onChange={(value) => patch(["brand", "tagline"], value)} />
        <Input label="Logo Text" value={content.brand.logoText} onChange={(value) => patch(["brand", "logoText"], value)} />
        <ImageField label="Logo Image" value={content.brand.logoImage} onChange={(value) => patch(["brand", "logoImage"], value)} />
        <Input label="Phone" value={content.brand.phone} onChange={(value) => patch(["brand", "phone"], value)} />
        <Input label="Email" value={content.brand.email} onChange={(value) => patch(["brand", "email"], value)} />
      </div>
      <Textarea label="Address" value={content.brand.address} onChange={(value) => patch(["brand", "address"], value)} />
      <Textarea
        label="Footer Description"
        value={content.brand.footerDescription}
        onChange={(value) => patch(["brand", "footerDescription"], value)}
      />
      <RepeatableStrings
        title="Navigation Labels"
        values={content.nav.map((item) => `${item.label}|${item.href}`)}
        help="Use Label|URL format. Example: About Us|/about"
        onChange={(values) =>
          patch(
            ["nav"],
            values.map((value) => {
              const [label, href = "/"] = value.split("|");
              return { label: label.trim(), href: href.trim() };
            }),
          )
        }
      />
    </Panel>
  );
}

function HomePanel({ content, patch }: PanelProps) {
  return (
    <Panel title="Homepage" icon={<SquarePen size={20} />}>
      <div className="grid gap-5 lg:grid-cols-2">
        <Input label="Hero Eyebrow" value={content.home.heroEyebrow} onChange={(value) => patch(["home", "heroEyebrow"], value)} />
        <ImageField label="Hero Background" value={content.home.heroImage} onChange={(value) => patch(["home", "heroImage"], value)} />
        <Input label="Title Prefix" value={content.home.heroTitlePrefix} onChange={(value) => patch(["home", "heroTitlePrefix"], value)} />
        <Input label="Accent Word 1" value={content.home.heroTitleAccentOne} onChange={(value) => patch(["home", "heroTitleAccentOne"], value)} />
        <Input label="Title Middle" value={content.home.heroTitleMiddle} onChange={(value) => patch(["home", "heroTitleMiddle"], value)} />
        <Input label="Accent Word 2" value={content.home.heroTitleAccentTwo} onChange={(value) => patch(["home", "heroTitleAccentTwo"], value)} />
        <Input label="Primary CTA" value={content.home.heroPrimaryCta} onChange={(value) => patch(["home", "heroPrimaryCta"], value)} />
        <Input label="Primary CTA URL" value={content.home.heroPrimaryHref} onChange={(value) => patch(["home", "heroPrimaryHref"], value)} />
        <Input label="Secondary CTA" value={content.home.heroSecondaryCta} onChange={(value) => patch(["home", "heroSecondaryCta"], value)} />
        <Input label="Secondary CTA URL" value={content.home.heroSecondaryHref} onChange={(value) => patch(["home", "heroSecondaryHref"], value)} />
      </div>
      <Textarea label="Hero Description" value={content.home.heroDescription} onChange={(value) => patch(["home", "heroDescription"], value)} />
      <RepeatableStrings title="Trusted Logos" values={content.home.logos} onChange={(values) => patch(["home", "logos"], values)} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Input label="Solutions Eyebrow" value={content.home.solutionsEyebrow} onChange={(value) => patch(["home", "solutionsEyebrow"], value)} />
        <Input label="Solutions Title" value={content.home.solutionsTitle} onChange={(value) => patch(["home", "solutionsTitle"], value)} />
        <Input label="Why Eyebrow" value={content.home.whyEyebrow} onChange={(value) => patch(["home", "whyEyebrow"], value)} />
        <Input label="Why Title" value={content.home.whyTitle} onChange={(value) => patch(["home", "whyTitle"], value)} />
        <Input label="Industries Eyebrow" value={content.home.industriesEyebrow} onChange={(value) => patch(["home", "industriesEyebrow"], value)} />
        <Input label="Industries Title" value={content.home.industriesTitle} onChange={(value) => patch(["home", "industriesTitle"], value)} />
        <Input label="Resources Eyebrow" value={content.home.resourcesEyebrow} onChange={(value) => patch(["home", "resourcesEyebrow"], value)} />
        <Input label="Resources Title" value={content.home.resourcesTitle} onChange={(value) => patch(["home", "resourcesTitle"], value)} />
      </div>
      <Textarea label="Solutions Description" value={content.home.solutionsDescription} onChange={(value) => patch(["home", "solutionsDescription"], value)} />
      <Textarea label="Why Description" value={content.home.whyDescription} onChange={(value) => patch(["home", "whyDescription"], value)} />
      <Textarea label="Testimonial Quote" value={content.home.testimonialQuote} onChange={(value) => patch(["home", "testimonialQuote"], value)} />
      <Input label="Testimonial Author" value={content.home.testimonialAuthor} onChange={(value) => patch(["home", "testimonialAuthor"], value)} />
      <div className="grid gap-5 md:grid-cols-2">
        <Input label="CTA Eyebrow" value={content.cta.eyebrow} onChange={(value) => patch(["cta", "eyebrow"], value)} />
        <ImageField label="CTA Background" value={content.cta.backgroundImage} onChange={(value) => patch(["cta", "backgroundImage"], value)} />
      </div>
      <Textarea label="CTA Title" value={content.cta.title} onChange={(value) => patch(["cta", "title"], value)} />
      <Textarea label="CTA Description" value={content.cta.description} onChange={(value) => patch(["cta", "description"], value)} />
    </Panel>
  );
}

function PagesPanel({ content, patch }: PanelProps) {
  return (
    <Panel title="Page Headings" icon={<LayoutDashboard size={20} />}>
      <PageFields title="About Page" path="about" page={content.about} patch={patch} />
      <PageFields title="Industries Page" path="industriesPage" page={content.industriesPage} patch={patch} />
      <PageFields title="Resources Page" path="resourcesPage" page={content.resourcesPage} patch={patch} />
      <PageFields title="Contact Page" path="contactPage" page={content.contactPage} patch={patch} />
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
        <h3 className="text-lg font-semibold text-slate-950">Programs Page</h3>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <Input label="Eyebrow" value={content.programsPage.eyebrow} onChange={(value) => patch(["programsPage", "eyebrow"], value)} />
          <ImageField label="Background Image" value={content.programsPage.backgroundImage} onChange={(value) => patch(["programsPage", "backgroundImage"], value)} />
        </div>
        <Textarea label="Title" value={content.programsPage.title} onChange={(value) => patch(["programsPage", "title"], value)} />
        <Textarea label="Description" value={content.programsPage.description} onChange={(value) => patch(["programsPage", "description"], value)} />
        <Input label="Delivery Section Title" value={content.programsPage.deliveryTitle} onChange={(value) => patch(["programsPage", "deliveryTitle"], value)} />
        <RepeatableStrings title="Delivery Checklist" values={content.programsPage.checklist} onChange={(values) => patch(["programsPage", "checklist"], values)} />
      </div>
    </Panel>
  );
}

function MetricsPanel({ content, patch }: PanelProps) {
  return (
    <Panel title="Metrics" icon={<ListPlus size={20} />}>
      {content.metrics.map((item, index) => (
        <div key={index} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
          <div className="grid gap-5 lg:grid-cols-3">
            <Input label="Value" value={item.value} onChange={(value) => patch(["metrics", String(index), "value"], value)} />
            <Input label="Label" value={item.label} onChange={(value) => patch(["metrics", String(index), "label"], value)} />
            <IconSelect value={item.icon} onChange={(value) => patch(["metrics", String(index), "icon"], value)} />
          </div>
          <RemoveButton onClick={() => patch(["metrics"], content.metrics.filter((_, itemIndex) => itemIndex !== index))} />
        </div>
      ))}
      <AddButton
        label="Add Metric"
        onClick={() => patch(["metrics"], [...content.metrics, { value: "0+", label: "New Metric", icon: "LineChart" }])}
      />
    </Panel>
  );
}

function ContentListPanel({
  title,
  path,
  items,
  patch,
  emptyItem,
}: {
  title: string;
  path: string[];
  items: { title: string; description: string; icon: IconName }[];
  patch: PatchFn;
  emptyItem: { title: string; description: string; icon: IconName };
}) {
  return (
    <Panel title={title} icon={<ListPlus size={20} />}>
      {items.map((item, index) => (
        <div key={index} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
          <div className="grid gap-5 lg:grid-cols-2">
            <Input label="Title" value={item.title} onChange={(value) => patch([...path, String(index), "title"], value)} />
            <IconSelect value={item.icon} onChange={(value) => patch([...path, String(index), "icon"], value)} />
          </div>
          <Textarea label="Description" value={item.description} onChange={(value) => patch([...path, String(index), "description"], value)} />
          <RemoveButton onClick={() => patch(path, items.filter((_, itemIndex) => itemIndex !== index))} />
        </div>
      ))}
      <AddButton label={`Add ${title.slice(0, -1)}`} onClick={() => patch(path, [...items, emptyItem])} />
    </Panel>
  );
}

function ProgramsPanel({ content, patch }: PanelProps) {
  return (
    <Panel title="Programs" icon={<ListPlus size={20} />}>
      <RepeatableStrings title="Program Tracks" values={content.programs} onChange={(values) => patch(["programs"], values)} />
    </Panel>
  );
}

function ResourcesPanel({ content, patch }: PanelProps) {
  return (
    <Panel title="Resources" icon={<ListPlus size={20} />}>
      {content.resources.map((resource, index) => (
        <div key={index} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
          <div className="grid gap-5 lg:grid-cols-2">
            <Input label="Title" value={resource.title} onChange={(value) => patch(["resources", String(index), "title"], value)} />
            <Input label="Type" value={resource.type} onChange={(value) => patch(["resources", String(index), "type"], value)} />
          </div>
          <Textarea label="Description" value={resource.description} onChange={(value) => patch(["resources", String(index), "description"], value)} />
          <RemoveButton onClick={() => patch(["resources"], content.resources.filter((_, itemIndex) => itemIndex !== index))} />
        </div>
      ))}
      <AddButton
        label="Add Resource"
        onClick={() =>
          patch(["resources"], [
            ...content.resources,
            { title: "New Resource", type: "Guide", description: "Describe this resource." },
          ])
        }
      />
    </Panel>
  );
}

function PageFields({
  title,
  path,
  page,
  patch,
}: {
  title: string;
  path: string;
  page: { eyebrow: string; title: string; description: string };
  patch: PatchFn;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
      <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
      <Input label="Eyebrow" value={page.eyebrow} onChange={(value) => patch([path, "eyebrow"], value)} />
      <Textarea label="Title" value={page.title} onChange={(value) => patch([path, "title"], value)} />
      <Textarea label="Description" value={page.description} onChange={(value) => patch([path, "description"], value)} />
    </div>
  );
}

function Panel({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm lg:p-8">
      <div className="mb-7 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-md bg-emerald-50 text-emerald-700">{icon}</span>
        <h2 className="safe-copy text-xl font-semibold tracking-tight text-slate-950">{title}</h2>
      </div>
      <div className="grid gap-5">{children}</div>
    </section>
  );
}

function Input({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm font-semibold text-slate-800">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-12 w-full rounded-md border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-violet-500"
      />
    </label>
  );
}

function Textarea({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm font-semibold text-slate-800">
      {label}
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-28 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm leading-6 outline-none transition focus:border-violet-500"
      />
    </label>
  );
}

function IconSelect({ value, onChange }: { value: IconName; onChange: (value: IconName) => void }) {
  return (
    <label className="block text-sm font-semibold text-slate-800">
      Icon
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as IconName)}
        className="mt-2 h-12 w-full rounded-md border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-violet-500"
      >
        {iconOptions.map((icon) => (
          <option key={icon} value={icon}>
            {icon}
          </option>
        ))}
      </select>
    </label>
  );
}

function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const [uploading, setUploading] = useState(false);

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const body = new FormData();
    body.append("file", file);
    const response = await fetch("/api/upload", { method: "POST", body });
    const result = (await response.json()) as { url?: string };
    if (result.url) onChange(result.url);
    setUploading(false);
  }

  return (
    <div>
      <Input label={label} value={value} onChange={onChange} />
      <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
        {uploading ? <Loader2 className="animate-spin" size={16} /> : <ImageUp size={16} />}
        {uploading ? "Uploading" : "Upload Image"}
        <input type="file" accept="image/*" onChange={upload} className="sr-only" />
      </label>
      {value ? (
        <div className="mt-3 h-28 overflow-hidden rounded-md border border-slate-200 bg-slate-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" className="h-full w-full object-cover" />
        </div>
      ) : null}
    </div>
  );
}

function RepeatableStrings({
  title,
  values,
  onChange,
  help,
}: {
  title: string;
  values: string[];
  onChange: (values: string[]) => void;
  help?: string;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-base font-semibold text-slate-950">{title}</h3>
          {help ? <p className="mt-1 text-xs text-slate-500">{help}</p> : null}
        </div>
        <button onClick={() => onChange([...values, ""])} className="grid h-10 w-10 place-items-center rounded-md bg-violet-700 text-white" aria-label={`Add ${title}`}>
          <Plus size={18} />
        </button>
      </div>
      <div className="mt-4 grid gap-3">
        {values.map((value, index) => (
          <div key={index} className="flex gap-2">
            <input
              value={value}
              onChange={(event) => onChange(values.map((item, itemIndex) => (itemIndex === index ? event.target.value : item)))}
              className="h-11 flex-1 rounded-md border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-violet-500"
            />
            <button
              onClick={() => onChange(values.filter((_, itemIndex) => itemIndex !== index))}
              className="grid h-11 w-11 place-items-center rounded-md border border-slate-200 bg-white text-slate-600"
              aria-label={`Remove ${value}`}
            >
              <Minus size={17} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex w-fit items-center gap-2 rounded-md bg-emerald-600 px-4 py-3 text-sm font-semibold text-white"
    >
      <Plus size={16} /> {label}
    </button>
  );
}

function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="mt-4 inline-flex items-center gap-2 rounded-md border border-red-200 bg-white px-3 py-2 text-sm font-semibold text-red-700"
    >
      <Minus size={15} /> Remove
    </button>
  );
}

type PatchFn = (path: string[], value: unknown) => void;
type PanelProps = { content: SiteContent; patch: PatchFn };

function setAtPath<T>(source: T, path: string[], value: unknown): T {
  if (path.length === 0) return value as T;

  const [key, ...rest] = path;
  const clone: Record<string, unknown> | unknown[] = Array.isArray(source)
    ? [...source]
    : { ...(source as Record<string, unknown>) };
  const indexOrKey = Number.isNaN(Number(key)) ? key : Number(key);

  if (rest.length === 0) {
    if (Array.isArray(clone) && typeof indexOrKey === "number") {
      clone[indexOrKey] = value;
    } else if (!Array.isArray(clone) && typeof indexOrKey === "string") {
      clone[indexOrKey] = value;
    }
  } else {
    if (Array.isArray(clone) && typeof indexOrKey === "number") {
      clone[indexOrKey] = setAtPath(clone[indexOrKey], rest, value);
    } else if (!Array.isArray(clone) && typeof indexOrKey === "string") {
      clone[indexOrKey] = setAtPath(clone[indexOrKey], rest, value);
    }
  }

  return clone as T;
}
