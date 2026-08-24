
interface Milestone {
  readonly year: string;
  readonly title: string;
  readonly description: string;
  readonly isCurrent?: boolean;
}

interface IMilestonesSectionProps {
  readonly milestones?: Milestone[];
}

const DEFAULT_MILESTONES: Milestone[] = [
  {
    year: "Present",
    title: "Mastering System Architecture",
    description:
      "Deep diving into microservices, advanced caching strategies with Redis, and optimizing MongoDB performance for enterprise-scale applications.",
    isCurrent: true,
  },
  {
    year: "2021 - 2023",
    title: "Full MERN Mastery",
    description:
      "Solidified expertise across the entire stack. Led development on complex React SPAs and engineered robust RESTful and GraphQL APIs.",
  },
  {
    year: "2019 - 2021",
    title: "The Frontend Foundation",
    description:
      "Transitioned from design to code. Mastered advanced JavaScript, React fundamentals, and modern CSS architectures to build pixel-perfect interfaces.",
  },
];

export default function MilestonesSection({
  milestones = DEFAULT_MILESTONES,
}: Readonly<IMilestonesSectionProps>) {
  return (
    <section className="px-6 py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
          Learning Milestones
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-linear-to-b from-teal-400 to-teal-700 transform md:-translate-x-1/2" />

          {/* Milestones */}
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div key={index} className="relative">
                {/* Dot on timeline */}
                <div
                  className={`absolute left-0 md:left-1/2 top-0 w-6 h-6 rounded-full transform md:-translate-x-1/2 -translate-x-1/2 flex items-center justify-center border-4 ${
                    milestone.isCurrent
                      ? "bg-teal-700 border-teal-300"
                      : "bg-white border-teal-400"
                  }`}
                />

                {/* Content */}
                <div
                  className={`pl-16 md:pl-0 md:pr-1/2 ${
                    index % 2 === 0
                      ? "md:text-right md:pr-12"
                      : "md:text-left md:pl-12 md:ml-1/2"
                  }`}
                >
                  <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <p className="text-teal-700 font-semibold text-sm mb-2">
                      {milestone.year}
                    </p>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
