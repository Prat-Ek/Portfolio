import { Code2, Layers, UserCheck, type LucideIcon } from "lucide-react";

interface IPhilosophySectionProps {
  readonly items?: PhilosophyItem[];
}

type PhilosophyItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const DEFAULT_PHILOSOPHY: PhilosophyItem[] = [
  {
    icon: Code2,
    title: "Clean Code First",
    description:
      "Code is read far more often than it is written. Prioritizing readability, maintainability, and strict typing ensures long-term project health and team velocity.",
  },
  {
    icon: Layers,
    title: "Scalability by Design",
    description:
      "Building with tomorrow in mind. Utilizing robust architectural patterns in Node.js and MongoDB ensure systems can handle growth gracefully.",
  },
  {
    icon: UserCheck,
    title: "User-Centric Focus",
    description:
      "The backend serves the frontend, and the frontend serves the user. Every technical decision is weighed against its impact on the final user experience.",
  },
];

export default function PhilosophySection({
  items = DEFAULT_PHILOSOPHY,
}: Readonly<IPhilosophySectionProps>) {
  return (
    <section aria-labelledby="philosophy-heading" className="w-full bg-[#f4f7fb] py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-10 flex items-center gap-3 border-b border-[#dfe6ef] pb-3">
          <h2 id="philosophy-heading" className="text-3xl font-bold tracking-tighter text-[#1d2433] md:text-[2.3rem]">
            Engineering Philosophy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={index}
                className="rounded-3xl border border-[#dfeaf6] bg-[#f8fbff] p-6 shadow-[0_10px_22px_rgba(15,23,42,0.02)]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4ff]" aria-hidden="true">
                  <Icon className="h-5 w-5 text-[#1f6feb]" />
                </div>
                <h3 className="text-xl font-bold text-[#1d2433] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5d6d7d]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
