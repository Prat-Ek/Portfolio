export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  description: string;
};

export function EducationCard({ item }: { item: EducationItem }) {
  return (
    <article className="rounded-3xl border border-[#dfeaf6] bg-[#f8fbff] p-6 shadow-[0_10px_22px_rgba(15,23,42,0.02)]">
      <header>
        <p className="text-sm font-semibold text-[#1f6feb]">{item.period}</p>
        <h3 className="mt-1 text-xl font-bold text-[#1d2433]">{item.degree}</h3>
        <p className="mt-1 text-sm font-medium text-[#5d6d7d]">
          {item.institution}
        </p>
      </header>
      <p className="mt-3 text-sm leading-relaxed text-[#5d6d7d]">
        {item.description}
      </p>
    </article>
  );
}