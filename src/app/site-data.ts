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
  MonitorCog,
  Presentation,
  ShoppingCart,
  Sparkles,
  Target,
  UsersRound,
} from "lucide-react";

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/solutions", label: "Solutions" },
  { href: "/programs", label: "Programs" },
  { href: "/industries", label: "Industries" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact Us" },
];

export const solutions = [
  {
    title: "Corporate Training",
    description:
      "Role-aligned learning journeys that strengthen communication, sales, service, productivity, and workplace readiness.",
    icon: UsersRound,
  },
  {
    title: "Leadership Development",
    description:
      "Manager capability programs for decision-making, coaching, ownership, and high-trust team performance.",
    icon: Presentation,
  },
  {
    title: "Technical Upskilling",
    description:
      "Hands-on programs in digital tools, analytics, AI adoption, cloud fundamentals, and modern technical practices.",
    icon: Code2,
  },
  {
    title: "Campus to Corporate",
    description:
      "Employability programs that help students transition into confident, workplace-ready professionals.",
    icon: GraduationCap,
  },
];

export const industries = [
  { title: "Banking & Financial Services", icon: Banknote },
  { title: "IT & ITES", icon: MonitorCog },
  { title: "Healthcare & Pharmaceuticals", icon: HeartPulse },
  { title: "Manufacturing", icon: Factory },
  { title: "Retail & E-commerce", icon: ShoppingCart },
  { title: "Education & EdTech", icon: Building2 },
];

export const programs = [
  "Emerging Leaders Accelerator",
  "Customer Excellence Lab",
  "Business Communication Mastery",
  "AI Productivity for Teams",
  "Campus Employability Bootcamp",
  "Train-the-Trainer Certification",
];

export const metrics = [
  { value: "500+", label: "Corporate Clients", icon: BriefcaseBusiness },
  { value: "1200+", label: "Training Programs", icon: BookOpenCheck },
  { value: "98%", label: "Client Satisfaction", icon: BadgeCheck },
  { value: "10+", label: "Years of Excellence", icon: LineChart },
];

export const differentiators = [
  {
    title: "Outcome-led Design",
    description:
      "Every engagement begins with capability mapping, learner context, and measurable business outcomes.",
    icon: Target,
  },
  {
    title: "Expert Trainer Network",
    description:
      "Experienced facilitators bring corporate insight, domain depth, and practical classroom energy.",
    icon: Sparkles,
  },
  {
    title: "Blended Delivery",
    description:
      "Instructor-led, virtual, workshop, coaching, and self-paced formats are blended to fit real schedules.",
    icon: BrainCircuit,
  },
];

export const resources = [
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
    description:
      "A compact readiness model for universities and early-career hiring teams.",
  },
];
