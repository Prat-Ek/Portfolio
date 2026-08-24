import { useEffect, useState } from "react";
import { CheckCircle2, CircleSlash, FolderPlus, Layers, UserRound } from "lucide-react";
import { useAuth } from "../../lib/hook/useAuth";
import apiConfig from "../../lib/sevices/apiConfig";
import Cookies from "js-cookie";
import { toast } from "sonner";
import type { IProfile } from "../../lib/types/ProfileType";

type ProjectCounts = {
  total: number;
  published: number;
  unpublished: number;
};

export default function Dashboard() {
  const { loggedInUser } = useAuth();
  const [counts, setCounts] = useState<ProjectCounts>({
    total: 0,
    published: 0,
    unpublished: 0,
  });
  const [profiles, setProfiles] = useState<IProfile[]>([]);

  useEffect(() => {
    const token = Cookies.get("auth_59");
    const headers = { Authorization: "Bearer " + token };
    apiConfig
      .get("/project/counts", { headers })
      .then((response) => {
        setCounts(
          (response as unknown as { detail: ProjectCounts }).detail,
        );
      })
      .catch(() => {
        toast.error("Error loading project stats");
      });

    apiConfig
      .get("/profile", { headers })
      .then((response) => {
        setProfiles((response as unknown as { data: IProfile[] }).data);
      })
      .catch(() => {
        toast.error("Error loading profile data");
      });
  }, []);

  if (!loggedInUser) {
    return null;
  }

  const stats = [
    {
      label: "Projects Added",
      value: counts.total,
      icon: FolderPlus,
      accent: "bg-[#1f6feb]/10 text-[#1f6feb]",
    },
    {
      label: "Published Projects",
      value: counts.published,
      icon: CheckCircle2,
      accent: "bg-emerald-500/10 text-emerald-600",
    },
    {
      label: "Unpublished Projects",
      value: counts.unpublished,
      icon: CircleSlash,
      accent: "bg-amber-500/10 text-amber-600",
    },
    {
      label: "Total Projects",
      value: counts.total,
      icon: Layers,
      accent: "bg-slate-500/10 text-slate-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-[#1d2433]">
          Welcome back, {loggedInUser.firstName}!
        </h2>
        <p className="mt-1 text-sm text-[#5d6d7d]">
          Here is an overview of your project statistics.
        </p>
      </div>

      <div className="flex items-center gap-4 rounded-2xl border border-[#dfeaf6] bg-white p-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1f6feb]/10 text-[#1f6feb]">
          <UserRound className="h-7 w-7" />
        </div>
        <div>
          <p className="text-lg font-bold text-[#1d2433]">
            {loggedInUser.firstName} {loggedInUser.lastName}
          </p>
          <p className="text-sm text-[#5d6d7d]">{loggedInUser.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, accent }) => (
          <div
            key={label}
            className="rounded-2xl border border-[#dfeaf6] bg-white p-5"
          >
            <div
              className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9aa7b8]">
              {label}
            </p>
            <p className="mt-2 text-3xl font-bold text-[#1d2433]">{value}</p>
          </div>
        ))}
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#dfeaf6] bg-white">
        <div className="border-b border-[#dfeaf6] px-6 py-4">
          <h3 className="text-lg font-bold tracking-tight text-[#1d2433]">
            Portfolio Profiles
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#eef2f7] text-xs uppercase tracking-wide text-[#9aa7b8]">
                <th className="px-6 py-3 font-semibold">Name</th>
                <th className="px-6 py-3 font-semibold">Title</th>
                <th className="px-6 py-3 font-semibold">Tagline</th>
                <th className="px-6 py-3 font-semibold">GitHub</th>
                <th className="px-6 py-3 font-semibold">LinkedIn</th>
                <th className="px-6 py-3 font-semibold">About Highlights</th>
              </tr>
            </thead>
            <tbody>
              {profiles.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-sm text-[#9aa7b8]"
                  >
                    No profiles yet. Add one from the Profile page.
                  </td>
                </tr>
              ) : (
                profiles.map((profile) => (
                  <tr
                    key={profile._id}
                    className="border-b border-[#eef2f7] last:border-0"
                  >
                    <td className="px-6 py-4 font-semibold text-[#1d2433]">
                      {profile.name || "—"}
                    </td>
                    <td className="px-6 py-4 text-[#5d6d7d]">
                      {profile.title || "—"}
                    </td>
                    <td className="max-w-xs truncate px-6 py-4 text-[#5d6d7d]">
                      {profile.tagline || "—"}
                    </td>
                    <td className="px-6 py-4 text-[#5d6d7d]">
                      {profile.socials?.github ? (
                        <a
                          href={profile.socials.github}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#1f6feb] hover:underline"
                        >
                          GitHub
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="px-6 py-4 text-[#5d6d7d]">
                      {profile.socials?.linkedin ? (
                        <a
                          href={profile.socials.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#1f6feb] hover:underline"
                        >
                          LinkedIn
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="px-6 py-4 text-[#5d6d7d]">
                      {profile.aboutHighlights?.length
                        ? profile.aboutHighlights.join(", ")
                        : "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}