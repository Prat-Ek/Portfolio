import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import apiConfig from "../../lib/sevices/apiConfig";

type FEProject = {
  _id: string;
  title: string;
  slug: string;
  description: string;
  tech: string[];
  image: string;
  featured: boolean;
  status: string;
};

function ProjectImage({ src, alt, className, loading = "lazy" }: { src: string; alt: string; className: string; loading?: "lazy" | "eager" }) {
  if (!src) {
    return (
      <div
        className={`flex items-center justify-center bg-[#e2e9f4] text-sm font-medium text-[#8a99b0] ${className}`}
        role="img"
        aria-label="No image available"
      >
        No Image
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} loading={loading} />;
}

function FeaturedProjectCard({ project }: { project: FEProject }) {
  return (
    <article className="overflow-hidden rounded-[1.8rem] border border-[#dfeaf6] bg-[#f7faff] shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
      <div className="p-3 md:p-4">
        <div className="relative overflow-hidden rounded-[1.4rem] border border-[#dfeaf6] bg-[#eaf1fb]">
          <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#1f6feb] px-3 py-1.5 text-[0.62rem] font-semibold tracking-[0.12em] text-white uppercase shadow-lg">
            Featured Project
          </div>

          <ProjectImage
            src={project.image}
            alt={`${project.title} - Project screenshot`}
            className="h-107.5 w-full object-cover md:h-105"
            loading="eager"
          />
        </div>

        <div className="mt-5 flex flex-col gap-4 md:mt-6 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap gap-2" aria-label="Technologies used">
              {project.tech?.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#e1e7f0] bg-white px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.12em] text-[#5c6e8a] uppercase"
                >
                  {item}
                </span>
              ))}
            </div>

            <h3 className="text-2xl font-bold tracking-[-0.04em] text-[#1d2433] md:text-[2.2rem]">
              {project.title}
            </h3>

            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5d6d7d] md:text-[1.08rem]">
              {project.description}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#1f6feb] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(31,111,235,0.25)] transition-transform hover:-translate-y-0.5"
          >
            Live Demo
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10" aria-hidden="true">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: FEProject }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-[#dfeaf6] bg-[#f7faff] shadow-[0_10px_25px_rgba(15,23,42,0.03)]">
      <figure className="overflow-hidden rounded-[1.2rem] bg-[#edf3fb] p-3">
        <ProjectImage
          src={project.image}
          alt={`${project.title} - Project screenshot`}
          className="h-60 w-full rounded-2xl object-cover"
        />
      </figure>

      <div className="px-4 pb-4 pt-3">
        <div className="mb-3 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech?.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#e1e7f0] bg-white px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.12em] text-[#5c6e8a] uppercase"
            >
              {item}
            </span>
          ))}
        </div>

        <h3 className="text-[1.85rem] font-bold tracking-tighter text-[#1d2433]">
          {project.title}
        </h3>

        <p className="mt-2 text-base leading-relaxed text-[#5d6d7d]">
          {project.description}
        </p>

        <button
          type="button"
          className="mt-5 inline-flex w-full items-center justify-between gap-3 rounded-xl bg-[#1f6feb] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(31,111,235,0.22)] transition-transform hover:-translate-y-0.5"
        >
          <span>Live Demo</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10" aria-hidden="true">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </button>
      </div>
    </article>
  );
}

type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

type CardProps = {
  query?: string;
  tech?: string;
  page?: number;
  onPageChange?: (page: number) => void;
  limit?: number;
};

const Card = ({
  query = "",
  tech = "All",
  page = 1,
  onPageChange,
  limit = 9,
}: CardProps) => {
  const [projects, setProjects] = useState<FEProject[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiConfig
      .get("/project/fe", {
        params: {
          q: query || undefined,
          tech: tech !== "All" ? tech : undefined,
          page: page > 1 ? page : undefined,
          limit,
        },
      })
      .then((response) => {
        const res = response as unknown as {
          data: FEProject[];
          meta?: { pagination?: PaginationMeta };
        };
        setProjects([...res.data].sort((a, b) => Number(b.featured) - Number(a.featured)));
        setMeta(res.meta?.pagination ?? null);
      })
      .catch(() => {
        setProjects([]);
        setMeta(null);
      })
      .finally(() => setLoading(false));
  }, [query, tech, page, limit]);

  if (loading) {
    return (
      <section className="mx-auto flex w-full max-w-6xl justify-center px-4 py-20 md:px-6" aria-live="polite">
        <Loader2 className="h-7 w-7 animate-spin text-[#1f6feb]" />
      </section>
    );
  }

  if (projects.length === 0) {
    return (
      <section className="mx-auto w-full max-w-6xl px-4 py-16 text-center md:px-6">
        <p className="text-base font-medium text-[#5d6d7d]">
          No projects found.
        </p>
      </section>
    );
  }

  const featuredProjects = projects.filter((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);
  const totalPages = meta?.totalPages ?? 1;

  const goToPage = (target: number) => {
    if (!onPageChange || target < 1 || target > totalPages || target === page) {
      return;
    }
    onPageChange(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-12 pt-4 md:px-6" aria-labelledby="projects-heading">
      <div className="grid gap-6">
        {featuredProjects.map((project) => (
          <FeaturedProjectCard key={project._id} project={project} />
        ))}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {otherProjects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      </div>

      {onPageChange && totalPages > 1 && (
        <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page === 1}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfeaf6] bg-white text-[#475569] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#dfeaf6] disabled:hover:text-[#475569]"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => goToPage(pageNumber)}
                className={`h-10 min-w-10 rounded-full px-3 text-sm font-semibold transition-colors ${
                  pageNumber === page
                    ? "bg-[#1f6feb] text-white shadow-[0_8px_18px_rgba(31,111,235,0.25)]"
                    : "border border-[#dfeaf6] bg-white text-[#475569] hover:border-[#cfe0ff] hover:text-[#1f6feb]"
                }`}
                aria-current={pageNumber === page ? "page" : undefined}
              >
                {pageNumber}
              </button>
            ),
          )}

          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page === totalPages}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfeaf6] bg-white text-[#475569] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#dfeaf6] disabled:hover:text-[#475569]"
            aria-label="Next page"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </section>
  );
};

export default Card;