import { BriefcaseBusiness, Download, GitBranch } from "lucide-react";
import { NavLink } from "react-router";
import { useProfile } from "../../lib/hook/useProfile";
import { useAuth } from "../../lib/hook/useAuth";

const defaults = {
  name: "John Doe",
  title: "MERN Stack Developer",
  tagline:
    "Crafting robust, scalable web applications with a focus on clean code and exceptional user experiences. Specializing in MongoDB, Express, React, and Node.js.",
  resumeUrl: "",
  heroImage:
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
  github: "",
  linkedin: "",
};

const Hero = () => {
  const { profile } = useProfile();
  const { isAvailable } = useAuth();

  const statusColor = isAvailable === false ? "bg-[#9aa7b8]" : "bg-[#26c281]";
  const name = profile?.name || defaults.name;
  const title = profile?.title || defaults.title;
  const tagline = profile?.tagline || defaults.tagline;
  const resumeUrl = profile?.resumeUrl || defaults.resumeUrl;
  const heroImage = profile?.heroImage || defaults.heroImage;
  const github = profile?.socials?.github || defaults.github;
  const linkedin = profile?.socials?.linkedin || defaults.linkedin;

  return (
    <section aria-labelledby="hero-heading" className="w-full bg-[#f4f7fb] py-12 md:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2 md:px-6">
        <div className="flex flex-col items-start gap-7 pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#dfeaf8] bg-[#edf5ff] px-4 py-2 shadow-sm" role="status" aria-live="polite">
            <span
              className={`h-2.5 w-2.5 rounded-full ${statusColor} ${
                isAvailable === false ? "" : "animate-pulse"
              }`}
              aria-hidden="true"
            />
            <span className="text-[0.7rem] font-semibold tracking-[0.18em] text-[#2a5fb6] uppercase">
              {isAvailable === false
                ? "Not Available for Freelance"
                : "Available for Freelance"}
            </span>
          </div>

          <h1 id="hero-heading" className="text-[2.8rem] font-extrabold leading-[0.95] tracking-[-0.06em] text-[#1d2433] md:text-[4.25rem]">
            Hi, I&apos;m <span className="text-[#1f6feb]">{name}</span>
            <br />
            <span className="block text-[2.5rem] md:text-[3.7rem]">{title}</span>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-[#5f6f84] md:text-[1.08rem]">
            {tagline}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1f6feb] px-6 py-3.5 text-sm font-medium text-white shadow-[0_10px_24px_rgba(31,111,235,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#175fd2]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            )}

            <NavLink
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-[#d4dbe5] bg-white px-6 py-3.5 text-sm font-medium text-[#1d2433] transition-all duration-200 hover:border-[#b9c7d9] hover:bg-[#f7f9fc]"
            >
              Contact Me
            </NavLink>
          </div>

          <nav className="mt-2 flex items-center gap-6 text-[#4a5568]" aria-label="Social links">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[#1f6feb]"
              >
                <GitBranch className="h-5 w-5" aria-hidden="true" />
                GitHub
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[#1f6feb]"
              >
                <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
                LinkedIn
              </a>
            )}
          </nav>
        </div>

        <figure className="relative overflow-hidden rounded-4xl border border-[#dfe5ee] bg-[#eaeef2] p-1 shadow-[0_25px_45px_rgba(15,23,42,0.08)]">
          <img
            src={heroImage}
            crossOrigin="anonymous"
            alt={`${name}, ${title} - Professional portrait`}
            className="h-110 w-full rounded-[1.7rem] object-cover md:h-130"
            fetchpriority="high"
          />
        </figure>
      </div>
    </section>
  );
};

export default Hero;