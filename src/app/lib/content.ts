import fs from "fs/promises";
import path from "path";
import {
  BadgeCheck,
  Banknote,
  BookOpenCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  Code2,
  Factory,
  GraduationCap,
  HeartPulse,
  LineChart,
  LucideIcon,
  MonitorCog,
  Presentation,
  ShoppingCart,
  Sparkles,
  Target,
  UsersRound,
} from "lucide-react";

export type IconName =
  | "BadgeCheck"
  | "Banknote"
  | "BookOpenCheck"
  | "BrainCircuit"
  | "BriefcaseBusiness"
  | "Building2"
  | "Code2"
  | "Factory"
  | "GraduationCap"
  | "HeartPulse"
  | "LineChart"
  | "MonitorCog"
  | "Presentation"
  | "ShoppingCart"
  | "Sparkles"
  | "Target"
  | "UsersRound";

export type ContentItem = {
  title: string;
  description: string;
  icon: IconName;
};

export type MetricItem = {
  value: string;
  label: string;
  icon: IconName;
};

export type ResourceItem = {
  title: string;
  type: string;
  description: string;
};

export type SiteContent = {
  brand: {
    name: string;
    tagline: string;
    logoText: string;
    logoImage: string;
    phone: string;
    email: string;
    address: string;
    footerDescription: string;
  };
  nav: { href: string; label: string }[];
  home: {
    heroEyebrow: string;
    heroTitlePrefix: string;
    heroTitleAccentOne: string;
    heroTitleMiddle: string;
    heroTitleAccentTwo: string;
    heroDescription: string;
    heroPrimaryCta: string;
    heroPrimaryHref: string;
    heroSecondaryCta: string;
    heroSecondaryHref: string;
    heroImage: string;
    trustedEyebrow: string;
    logos: string[];
    solutionsEyebrow: string;
    solutionsTitle: string;
    solutionsDescription: string;
    whyEyebrow: string;
    whyTitle: string;
    whyDescription: string;
    industriesEyebrow: string;
    industriesTitle: string;
    testimonialQuote: string;
    testimonialAuthor: string;
    resourcesEyebrow: string;
    resourcesTitle: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    buttonLabel: string;
    buttonHref: string;
    backgroundImage: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    panelTitle: string;
    checklist: string[];
  };
  programsPage: {
    eyebrow: string;
    title: string;
    description: string;
    backgroundImage: string;
    deliveryTitle: string;
    checklist: string[];
  };
  industriesPage: {
    eyebrow: string;
    title: string;
    description: string;
  };
  resourcesPage: {
    eyebrow: string;
    title: string;
    description: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    description: string;
  };
  solutions: ContentItem[];
  differentiators: ContentItem[];
  industries: ContentItem[];
  metrics: MetricItem[];
  programs: string[];
  resources: ResourceItem[];
};

export const iconMap: Record<IconName, LucideIcon> = {
  BadgeCheck,
  Banknote,
  BookOpenCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  Code2,
  Factory,
  GraduationCap,
  HeartPulse,
  LineChart,
  MonitorCog,
  Presentation,
  ShoppingCart,
  Sparkles,
  Target,
  UsersRound,
};

export const iconOptions = Object.keys(iconMap) as IconName[];

export const defaultContent: SiteContent = {
  brand: {
    name: "ProLearn Edu",
    tagline: "Skills that change story",
    logoText: "PL",
    logoImage: "",
    phone: "+91 12345 67890",
    email: "info@prolearnedu.com",
    address: "India-based learning and development partner serving enterprise and institutional teams.",
    footerDescription:
      "ProLearn Edu partners with organizations and institutions to design learning experiences that build confidence, capability, and measurable performance.",
  },
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/solutions", label: "Solutions" },
    { href: "/programs", label: "Programs" },
    { href: "/industries", label: "Industries" },
    { href: "/resources", label: "Resources" },
    { href: "/contact", label: "Contact Us" },
  ],
  home: {
    heroEyebrow: "Training solutions for modern enterprises",
    heroTitlePrefix: "Empowering organizations through strategic",
    heroTitleAccentOne: "learning",
    heroTitleMiddle: "and",
    heroTitleAccentTwo: "development",
    heroDescription:
      "ProLearn Edu helps companies, campuses, and teams build job-ready capabilities with expert-led programs, practical learning journeys, and measurable business impact.",
    heroPrimaryCta: "Explore Solutions",
    heroPrimaryHref: "/solutions",
    heroSecondaryCta: "View Programs",
    heroSecondaryHref: "/programs",
    heroImage:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=85",
    trustedEyebrow: "Trusted by leading organizations",
    logos: ["Axis Group", "NovaTech", "MedicaOne", "BuildCore", "EduBridge", "RetailHub"],
    solutionsEyebrow: "Our solutions",
    solutionsTitle: "Comprehensive training solutions that drive real impact",
    solutionsDescription:
      "From frontline capability to leadership behavior change, every solution is built around learner needs and business priorities.",
    whyEyebrow: "Why ProLearn Edu",
    whyTitle: "Learning architecture for serious workforce goals",
    whyDescription:
      "Our programs are structured, practical, and built to help people apply skills at work quickly.",
    industriesEyebrow: "Industries we serve",
    industriesTitle: "Built for diverse teams and business contexts",
    testimonialQuote:
      "ProLearn Edu brings the rare mix of training structure, facilitator depth, and implementation focus that enterprise learning teams need.",
    testimonialAuthor: "Priya Nair, Head of People Enablement",
    resourcesEyebrow: "Resources",
    resourcesTitle: "Ideas for building stronger capability programs",
  },
  cta: {
    eyebrow: "Workforce transformation",
    title: "Ready to build a learning ecosystem that actually moves performance?",
    description:
      "Share your goals with ProLearn Edu and we will map the right training path, delivery model, and success metrics.",
    buttonLabel: "Get Started",
    buttonHref: "/contact",
    backgroundImage:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=85",
  },
  about: {
    eyebrow: "About ProLearn Edu",
    title: "A learning partner for organizations that want capability, not just content",
    description:
      "ProLearn Edu designs and delivers practical learning experiences for companies, campuses, and professionals navigating modern workplace change.",
    panelTitle: "What guides our work",
    checklist: [
      "Training plans anchored to business outcomes and role expectations.",
      "Facilitators who combine industry experience with learner empathy.",
      "Programs that blend practice, feedback, coaching, and measurable progress.",
      "Flexible delivery for enterprise, institutional, and hybrid teams.",
    ],
  },
  programsPage: {
    eyebrow: "Programs",
    title: "Practical programs for measurable skill growth",
    description:
      "Each ProLearn Edu program is designed with pre-work, live application, facilitator feedback, and workplace transfer activities.",
    backgroundImage:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=85",
    deliveryTitle: "Designed for adoption after the session",
    checklist: [
      "Pre-training diagnostics and role context gathering.",
      "Live facilitation with practice, reflection, and peer learning.",
      "Post-program reinforcement toolkits and manager prompts.",
      "Impact reporting aligned to participation, confidence, and behavior change.",
    ],
  },
  industriesPage: {
    eyebrow: "Industries",
    title: "Training tailored to the realities of your sector",
    description:
      "Every industry brings different pressure points, learner contexts, and compliance expectations. ProLearn Edu adapts content and facilitation accordingly.",
  },
  resourcesPage: {
    eyebrow: "Resources",
    title: "Insights for learning leaders and talent teams",
    description:
      "Explore practical thinking around capability building, employee development, and learning strategy.",
  },
  contactPage: {
    eyebrow: "Contact",
    title: "Let's design the right learning path for your people",
    description:
      "Tell us about your audience, business goals, and training priorities. The ProLearn Edu team will help shape the next step.",
  },
  solutions: [
    {
      title: "Corporate Training",
      description:
        "Role-aligned learning journeys that strengthen communication, sales, service, productivity, and workplace readiness.",
      icon: "UsersRound",
    },
    {
      title: "Leadership Development",
      description:
        "Manager capability programs for decision-making, coaching, ownership, and high-trust team performance.",
      icon: "Presentation",
    },
    {
      title: "Technical Upskilling",
      description:
        "Hands-on programs in digital tools, analytics, AI adoption, cloud fundamentals, and modern technical practices.",
      icon: "Code2",
    },
    {
      title: "Campus to Corporate",
      description:
        "Employability programs that help students transition into confident, workplace-ready professionals.",
      icon: "GraduationCap",
    },
  ],
  differentiators: [
    {
      title: "Outcome-led Design",
      description:
        "Every engagement begins with capability mapping, learner context, and measurable business outcomes.",
      icon: "Target",
    },
    {
      title: "Expert Trainer Network",
      description:
        "Experienced facilitators bring corporate insight, domain depth, and practical classroom energy.",
      icon: "Sparkles",
    },
    {
      title: "Blended Delivery",
      description:
        "Instructor-led, virtual, workshop, coaching, and self-paced formats are blended to fit real schedules.",
      icon: "BrainCircuit",
    },
  ],
  industries: [
    { title: "Banking & Financial Services", description: "Sector-ready learning for high-trust customer and compliance environments.", icon: "Banknote" },
    { title: "IT & ITES", description: "Technical, communication, and leadership programs for fast-scaling digital teams.", icon: "MonitorCog" },
    { title: "Healthcare & Pharmaceuticals", description: "Capability building for quality, care, compliance, and collaboration.", icon: "HeartPulse" },
    { title: "Manufacturing", description: "Training for operational excellence, supervision, safety, and productivity.", icon: "Factory" },
    { title: "Retail & E-commerce", description: "Customer experience, sales, service, and frontline leadership training.", icon: "ShoppingCart" },
    { title: "Education & EdTech", description: "Faculty, student, employability, and learning operations enablement.", icon: "Building2" },
  ],
  metrics: [
    { value: "500+", label: "Corporate Clients", icon: "BriefcaseBusiness" },
    { value: "1200+", label: "Training Programs", icon: "BookOpenCheck" },
    { value: "98%", label: "Client Satisfaction", icon: "BadgeCheck" },
    { value: "10+", label: "Years of Excellence", icon: "LineChart" },
  ],
  programs: [
    "Emerging Leaders Accelerator",
    "Customer Excellence Lab",
    "Business Communication Mastery",
    "AI Productivity for Teams",
    "Campus Employability Bootcamp",
    "Train-the-Trainer Certification",
  ],
  resources: [
    {
      title: "Building a Skills-First Learning Roadmap",
      type: "Guide",
      description:
        "A practical framework for aligning L&D investment with business growth and workforce readiness.",
    },
    {
      title: "How Manager Capability Improves Retention",
      type: "Insight",
      description:
        "Why frontline leadership development is one of the highest-leverage moves for people teams.",
    },
    {
      title: "Campus to Corporate Readiness Checklist",
      type: "Checklist",
      description: "A compact readiness model for universities and early-career hiring teams.",
    },
  ],
};

const contentPath = path.join(process.cwd(), "data", "content.json");

export async function getContent(): Promise<SiteContent> {
  try {
    const raw = await fs.readFile(contentPath, "utf-8");
    return mergeContent(defaultContent, JSON.parse(raw));
  } catch {
    return defaultContent;
  }
}

export async function saveContent(content: SiteContent) {
  await fs.mkdir(path.dirname(contentPath), { recursive: true });
  await fs.writeFile(contentPath, JSON.stringify(content, null, 2));
}

function mergeContent<T>(fallback: T, value: unknown): T {
  if (Array.isArray(fallback)) {
    return (Array.isArray(value) ? value : fallback) as T;
  }

  if (fallback && typeof fallback === "object") {
    const source = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
    const output: Record<string, unknown> = {};

    for (const [key, fallbackValue] of Object.entries(fallback as Record<string, unknown>)) {
      output[key] = mergeContent(fallbackValue, source[key]);
    }

    return output as T;
  }

  return (typeof value === typeof fallback ? value : fallback) as T;
}
