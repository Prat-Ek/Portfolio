import {
  CloudCog,
  Code2,
  Database,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import apiConfig from "../../lib/sevices/apiConfig";
import type { ISkill } from "../../lib/types/SkillType";

type SkillItem = {
  label: string;
  level: string;
  percentage: number;
};

type SkillCategory = {
  title: string;
  icon: LucideIcon;
  items: SkillItem[];
};

const categoryIcons: Record<string, LucideIcon> = {
  Frontend: Code2,
  Backend: Database,
  "Tools & DevOps": CloudCog,
};

const fallbackCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: Code2,
    items: [
      { label: "React & Next.js", level: "Expert", percentage: 92 },
      { label: "Next.js", level: "Expert", percentage: 90 },
      { label: "TypeScript", level: "Advanced", percentage: 82 },
      { label: "Tailwind CSS", level: "Expert", percentage: 88 },
    ],
  },
  {
    title: "Backend",
    icon: Database,
    items: [
      { label: "Node.js", level: "Expert", percentage: 90 },
      { label: "Express.js", level: "Expert", percentage: 88 },
      { label: "MongoDB", level: "Advanced", percentage: 84 },
      { label: "PostgreSQL / Redis", level: "Proficient", percentage: 78 },
    ],
  },
  {
    title: "Tools & DevOps",
    icon: CloudCog,
    items: [
      { label: "Git & GitHub Actions", level: "Expert", percentage: 92 },
      { label: "Docker", level: "Expert", percentage: 88 },
      { label: "AWS (EC2, S3, RDS)", level: "Advanced", percentage: 82 },
      { label: "Vercel", level: "Proficient", percentage: 76 },
    ],
  },
];

function SkillCard({ category }: { category: SkillCategory }) {
  const Icon = category.icon;

  return (
    <article className="rounded-3xl border border-[#dfeaf6] bg-[#f8fbff] p-4 shadow-[0_10px_22px_rgba(15,23,42,0.02)] md:p-5">
      <header className="mb-5 flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#1f6feb] shadow-sm" aria-hidden="true">
          <Icon className="h-4 w-4" />
        </div>
        <h3 className="text-2xl font-bold tracking-tighter text-[#1d2433]">
          {category.title}
        </h3>
      </header>

      <div className="space-y-4">
        {category.items.map((item) => (
          <div key={item.label}>
            <div className="mb-1.5 flex items-center justify-between gap-3 text-sm text-[#455165]">
              <span>{item.label}</span>
              <span className="text-[#64748b]">{item.level}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#e9eef5]" role="progressbar" aria-valuenow={item.percentage} aria-valuemin={0} aria-valuemax={100} aria-label={`${item.label}: ${item.percentage}%`}>
              <div
                className="h-full rounded-full bg-[#1f6feb]"
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export default function TechinalSkills() {
  const [categories, setCategories] = useState<SkillCategory[]>(fallbackCategories);

  useEffect(() => {
    apiConfig
      .get("/skill/fe")
      .then((response) => {
        const skills = (response as unknown as { data: ISkill[] }).data;
        if (!skills.length) return;

        const grouped = skills.reduce<Record<string, ISkill[]>>((acc, skill) => {
          acc[skill.category] = acc[skill.category] || [];
          acc[skill.category].push(skill);
          return acc;
        }, {});

        const next: SkillCategory[] = Object.entries(grouped).map(
          ([title, items]) => ({
            title,
            icon: categoryIcons[title] ?? Wrench,
            items,
          }),
        );
        setCategories(next);
      })
      .catch(() => {
        // fall back to default data
      });
  }, []);

  return (
    <section aria-labelledby="skills-heading" className="w-full bg-[#f4f7fb] py-12 md:py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <header className="mb-8">
          <h1 id="skills-heading" className="text-5xl font-extrabold tracking-[-0.06em] text-[#1d2433] md:text-[4rem]">
            Technical Expertise
          </h1>
          <p className="mt-4 max-w-4xl text-xl leading-relaxed text-[#5d6d7d] md:text-[1.1rem]">
            Specializing in the MERN stack with a focus on building scalable,
            high-performance web applications. Bringing 8+ years of experience
            transforming complex requirements into elegant, maintainable code.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((category) => (
            <SkillCard key={category.title} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}