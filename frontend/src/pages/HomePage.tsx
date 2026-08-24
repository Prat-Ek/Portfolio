import AboutMe from "../components/features/AboutMe";
import TechinalSkills from "../components/features/TechinalSkills";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import Hero from "../components/hero/Hero";
import { useProfile } from "../lib/hook/useProfile";
import { useSEO, generatePageTitle } from "../lib/utils/seo";

export default function HomePage() {
  const { profile } = useProfile();

  useSEO({
    title: generatePageTitle(profile?.name ? `${profile.name} - MERN Stack Developer` : "Home"),
    description: profile?.tagline || "Senior MERN Stack Developer specializing in scalable web applications, clean code, and exceptional user experiences.",
    ogImage: profile?.heroImage,
  });

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#f4f7fb] text-[#0f172a]">
      <Header />
      <main className="flex w-full flex-1 flex-col">
        <Hero />
        <AboutMe />
        <TechinalSkills />
      </main>
      <Footer />
    </div>
  );
}
