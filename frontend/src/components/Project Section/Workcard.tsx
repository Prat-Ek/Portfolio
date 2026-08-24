import type { IWorkExperience } from "../../types/ExperienceType";

export type WorkItem = {
  role: string;
  company: string;
  period: string;
  description: string;
  tech: string[];
  highlight?: boolean;
};

export function WorkCard({ item }: { item: IWorkExperience }) {
  return (
    <article
      className={`rounded-3xl border border-[#dfeaf6] p-6 shadow-[0_10px_22px_rgba(15,23,42,0.02)] md:p-7 ${
        item.highlight
          ? "bg-linear-to-r from-[#1f6feb] to-[#3f82ff] text-white"
          : "bg-[#f8fbff]"
      }`}
    >
      <header className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <p
            className={`text-sm font-semibold ${
              item.highlight ? "text-white/90" : "text-[#1f6feb]"
            }`}
          >
            {item.period}
          </p>
          <h3
            className={`mt-1 text-[1.15rem] font-bold tracking-[-0.02em] md:text-[1.4rem] ${
              item.highlight ? "text-white" : "text-[#1d2433]"
            }`}
          >
            {item.role}
          </h3>
          <p
            className={`text-sm font-medium ${
              item.highlight ? "text-white/80" : "text-[#5d6d7d]"
            }`}
          >
            {item.company}
          </p>
        </div>
      </header>

      <p
        className={`text-sm leading-relaxed md:text-[0.98rem] ${
          item.highlight ? "text-white/90" : "text-[#5d6d7d]"
        }`}
      >
        {item.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
        {(item.tech ?? []).map((tech) => (
          <span
            key={tech}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              item.highlight
                ? "bg-white/15 text-white"
                : "bg-[#edf4ff] text-[#1f6feb]"
            }`}
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}
