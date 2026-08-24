import { CheckCircle, User } from "lucide-react";
import { useProfile } from "../../lib/hook/useProfile";

const defaults = {
  description:
    "I am a passionate software engineer dedicated to building high-performance web applications. With over 5 years of experience in the MERN stack, I bridge the gap between complex backend logic and intuitive frontend interfaces.",
  highlights: ["5+ Years Experience", "B.S. Computer Science", "Agile & Scrum Methodologies"],
  image:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
};

export default function AboutMe() {
  const { profile } = useProfile();

  const description = profile?.aboutDescription || defaults.description;
  const highlights = profile?.aboutHighlights?.length
    ? profile.aboutHighlights
    : defaults.highlights;
  const image = profile?.aboutImage || defaults.image;
  const name = profile?.name || "Developer";

  return (
    <section aria-labelledby="about-heading" className="w-full bg-[#f4f7fb] py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-10 flex items-center gap-3 border-b border-[#dfe6ef] pb-3">
          <User className="h-7 w-7 text-[#1f6feb]" aria-hidden="true" />
          <h2 id="about-heading" className="text-3xl font-bold tracking-tighter text-[#1d2433] md:text-[2.3rem]">
            About Me
          </h2>
        </div>

        <div className="grid items-center gap-7 md:grid-cols-[0.95fr_1.35fr] md:gap-8">
          <article className="rounded-4xl border border-[#dfeaf6] bg-[#f9fbff] p-6 shadow-[0_10px_25px_rgba(15,23,42,0.02)] md:p-8">
            <p className="mb-8 text-base leading-relaxed text-[#5d6d7d] md:text-[1.08rem]">
              {description}
            </p>

            <ul className="space-y-4 text-[#2d3748]" aria-label="Professional highlights">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 shrink-0 text-[#1f6feb]" aria-hidden="true" />
                  <span className="text-base font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <figure className="overflow-hidden rounded-4xl border border-[#dfe5ee] bg-[#e7edf7] shadow-[0_20px_35px_rgba(15,23,42,0.08)]">
            <img
              src={image}
              crossOrigin="anonymous"
              alt={`${name} working at desk`}
              className="h-85 w-full object-cover md:h-105"
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}