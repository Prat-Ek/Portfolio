import { useEffect, useState } from "react";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import { Loader2 } from "lucide-react";
import apiConfig from "../lib/sevices/apiConfig";
import type { IAbout } from "../lib/types/AboutType";
import { useSEO, generatePageTitle } from "../lib/utils/seo";

function HeroAbout({ about }: { about: IAbout }) {
  return (
    <section id="about" className="w-full bg-[#f4f7fb] py-12 md:py-16" aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <h1 id="about-heading" className="text-4xl md:text-5xl font-bold text-[#1d2433] leading-tight tracking-tighter">
              {about.heroHeading}
            </h1>

            <p className="text-[#5d6d7d] text-base leading-relaxed">
              {about.heroDescription1}
            </p>

            <p className="text-[#5d6d7d] text-base leading-relaxed">
              {about.heroDescription2}
            </p>
          </div>

          <div className="flex justify-center">
            <div className="relative w-full max-w-sm aspect-square rounded-4xl overflow-hidden border border-[#dfe5ee] shadow-[0_20px_35px_rgba(15,23,42,0.08)]">
              <img
                src={about.heroImage}
                alt={`${about.heroHeading} - Profile`}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhilosophySectionWrapper({ items }: { items: IAbout["philosophyItems"] }) {
  return (
    <section className="w-full bg-[#f4f7fb] py-12 md:py-16" aria-labelledby="philosophy-heading">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-10 flex items-center gap-3 border-b border-[#dfe6ef] pb-3">
          <h2 id="philosophy-heading" className="text-3xl font-bold tracking-tighter text-[#1d2433] md:text-[2.3rem]">
            Engineering Philosophy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, index) => (
              <article
                key={index}
                className="rounded-3xl border border-[#dfeaf6] bg-[#f8fbff] p-6 shadow-[0_10px_22px_rgba(15,23,42,0.02)]"
              >
                <h3 className="text-xl font-bold text-[#1d2433] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5d6d7d]">
                  {item.description}
                </p>
              </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection({ about }: { about: IAbout }) {
  return (
    <section className="w-full px-4 py-16 md:px-6 md:py-24" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[1.8rem] border border-[#dfeaf6] bg-[#eef4ff] px-6 py-8 text-center shadow-[0_10px_25px_rgba(15,23,42,0.02)]">
          <h2 id="cta-heading" className="text-3xl font-bold text-[#1d2433] md:text-4xl">
            {about.ctaHeading}
          </h2>

          <p className="mt-3 text-lg text-[#5d6d7d]">
            {about.ctaDescription}
          </p>

          <button
            type="button"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#1f6feb] px-5 py-3 text-base font-semibold text-white shadow-[0_12px_24px_rgba(31,111,235,0.25)] transition-transform hover:-translate-y-0.5"
          >
            {about.ctaButtonText}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default function AboutUs() {
  const [about, setAbout] = useState<IAbout | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiConfig
      .get("/about/fe")
      .then((response) => {
        const data = (response as unknown as { data: IAbout }).data;
        if (data) setAbout(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useSEO({
    title: generatePageTitle("About"),
    description: about?.heroDescription1 || "Learn about my engineering philosophy, experience, and approach to building scalable web applications.",
    ogImage: about?.heroImage,
  });

  if (loading) {
    return (
      <div className="flex min-h-screen w-full flex-col bg-[#f4f7fb] text-[#0f172a]">
        <Header />
        <main className="flex w-full flex-1 flex-col">
          <div className="flex justify-center py-20">
            <Loader2 className="h-7 w-7 animate-spin text-[#1f6feb]" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!about) {
    return (
      <div className="flex min-h-screen w-full flex-col bg-[#f4f7fb] text-[#0f172a]">
        <Header />
        <main className="flex w-full flex-1 flex-col">
          <div className="mx-auto max-w-6xl px-4 py-16 text-center">
            <p className="text-base font-medium text-[#5d6d7d]">
              No about content available.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#f4f7fb] text-[#0f172a]">
      <Header />
      <main className="flex w-full flex-1 flex-col">
        <HeroAbout about={about} />
        <PhilosophySectionWrapper items={about.philosophyItems} />
        <CTASection about={about} />
      </main>
      <Footer />
    </div>
  );
}
