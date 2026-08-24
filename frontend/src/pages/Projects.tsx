import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import Card from "../components/Project Section/Card";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import apiConfig from "../lib/sevices/apiConfig";
import { useSEO, generatePageTitle } from "../lib/utils/seo";

const techFilters = [
  "All",
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
];

export default function Projects() {
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState("");
  const [activeTech, setActiveTech] = useState("All");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(9);
  const [limitReady, setLimitReady] = useState(false);

  useEffect(() => {
    let active = true;
    apiConfig
      .get("/project/fe", { params: { featured: "true", limit: 1 } })
      .then((response) => {
        const data =
          (response as unknown as { data: unknown[] }).data ?? [];
        if (active) {
          setLimit(data.length > 0 ? 7 : 9);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLimitReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useSEO({
    title: generatePageTitle("Projects"),
    description: "A curated selection of scalable web applications and architectural solutions built with modern application stacks and cloud infrastructure.",
  });

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#f4f7fb] text-[#0f172a]">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 md:px-6">
        <header className="mb-8">
          <h1 className="pb-3 text-3xl font-bold tracking-tighter text-[#1d2433] md:text-[2.5rem]">
            Projects
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[#5d6d7d] md:text-[1.08rem]">
            A curated selection of scalable web applications and architectural
            solutions built with modern application stacks and cloud
            infrastructure.
          </p>
        </header>

        <section className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between" aria-label="Project filters">
          <div className="flex flex-wrap gap-3" role="group" aria-label="Technology filters">
            {techFilters.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setActiveTech(label);
                  setPage(1);
                }}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  label === activeTech
                    ? "border-[#1f6feb] bg-[#1f6feb] text-white"
                    : "border-[#dfeaf6] bg-white text-[#475569] hover:border-[#cfe0ff] hover:text-[#1f6feb]"
                }`}
                aria-pressed={label === activeTech}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full max-w-xs">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]"
              size={18}
              aria-hidden="true"
            />
            <label htmlFor="project-search" className="sr-only">Search projects</label>
            <input
              id="project-search"
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search Project"
              className="h-11 w-full rounded-full border border-[#dfeaf6] bg-white pl-11 pr-4 text-sm text-[#1d2433] outline-none transition focus:border-[#b9c7d9]"
            />
          </div>
        </section>

        {limitReady && (
          <Card
            query={query}
            tech={activeTech}
            page={page}
            onPageChange={setPage}
            limit={limit}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
