import { useEffect, useState } from "react";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import TechinalSkills from "../components/features/TechinalSkills";
import {
  ArrowUpRight,
  CloudCog,
  Code2,
  Database,
  Gauge,
  Layers3,
  LayoutPanelTop,
  Settings,
  Zap,
  type LucideIcon,
} from "lucide-react";
import apiConfig from "../lib/sevices/apiConfig";
import type {
  CompetencyIconName,
  ICompetency,
} from "../lib/types/CompetencyType";
import { useSEO, generatePageTitle } from "../lib/utils/seo";

const iconMap: Record<CompetencyIconName, LucideIcon> = {
  layers3: Layers3,
  gauge: Gauge,
  "layout-panel-top": LayoutPanelTop,
  zap: Zap,
  code2: Code2,
  database: Database,
  "cloud-cog": CloudCog,
  settings: Settings,
};

type Competency = {
  title: string;
  description: string;
  icon: LucideIcon;
  highlight?: boolean;
};

const fallbackCompetencies: Competency[] = [
  {
    title: "System Architecture",
    description:
      "Designing scalable, highly available microservices and monolithic architectures. Proficient in database modeling, API design (REST & GraphQL), and implementing robust security practices.",
    icon: Layers3,
    highlight: true,
  },
  {
    title: "Performance Optimization",
    description:
      "Identifying and resolving bottlenecks across the stack, expert in lazy loading, memoization, and efficient database querying.",
    icon: Gauge,
  },
  {
    title: "UI/UX Implementation",
    description:
      "Translating high-fidelity designs into pixel-perfect, responsive interfaces with smooth interactions and accessibility in mind.",
    icon: LayoutPanelTop,
  },
  {
    title: "Technical Leadership",
    description:
      "Mentoring junior developers, establishing coding standards, managing agile workflows, and bridging the gap between product requirements and technical execution.",
    icon: Zap,
  },
];

function CompetencyCard({ item }: { item: Competency }) {
  const Icon = item.icon;

  return (
    <article
      className={`rounded-3xl border border-[#dfeaf6] p-5 shadow-[0_10px_22px_rgba(15,23,42,0.02)] ${
        item.highlight
          ? "bg-linear-to-r from-[#1f6feb] to-[#3f82ff] text-white"
          : "bg-[#f8fbff] text-[#1d2433]"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
            item.highlight
              ? "bg-white/15 text-white"
              : "bg-[#edf4ff] text-[#1f6feb]"
          }`}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </div>

        <div className="flex-1">
          <h3
            className={`text-[1.05rem] font-bold tracking-[-0.04em] md:text-[1.4rem] ${
              item.highlight ? "text-white" : "text-[#1d2433]"
            }`}
          >
            {item.title}
          </h3>
          <p
            className={`mt-2 text-sm leading-relaxed md:text-[0.98rem] ${
              item.highlight ? "text-white/90" : "text-[#5d6d7d]"
            }`}
          >
            {item.description}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Skills() {
  const [competencies, setCompetencies] =
    useState<Competency[]>(fallbackCompetencies);

  useEffect(() => {
    apiConfig
      .get("/competency/fe")
      .then((response) => {
        const data = (response as unknown as { data: ICompetency[] }).data;
        if (!data.length) return;
        setCompetencies(
          data.map((item) => ({
            title: item.title,
            description: item.description,
            icon: iconMap[item.iconName] ?? Zap,
            highlight: item.highlight,
          })),
        );
      })
      .catch(() => {
        // fall back to default data
      });
  }, []);

  useSEO({
    title: generatePageTitle("Skills"),
    description: "Explore my technical expertise across frontend, backend, and DevOps. Specializing in MERN stack, system architecture, and performance optimization.",
  });

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-[#0f172a]">
      <Header />
      <main className="w-full">
        <TechinalSkills />
        <section className="mt-10 p-20" aria-labelledby="competencies-heading">
          <h2 id="competencies-heading" className="mb-5 text-[1.2rem] font-bold tracking-[-0.04em] text-[#1d2433]">
            Core Competencies
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            {competencies.map((item) => (
              <CompetencyCard key={item.title} item={item} />
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-[1.8rem] border border-[#dfeaf6] bg-[#eef4ff] px-6 py-8 text-center shadow-[0_10px_25px_rgba(15,23,42,0.02)]" aria-labelledby="cta-heading">
          <h3 id="cta-heading" className="text-[1.2rem] font-medium text-[#1d2433]">
            Ready to build something exceptional?
          </h3>
          <p className="mt-2 text-base text-[#5d6d7d]">
            I&apos;m currently available for freelance projects and open to
            discussing full-time opportunities with innovative teams.
          </p>

          <a
            href="/contact"
            className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#1f6feb] px-5 py-3 text-base font-semibold text-white shadow-[0_12px_24px_rgba(31,111,235,0.25)] transition-transform hover:-translate-y-0.5"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
