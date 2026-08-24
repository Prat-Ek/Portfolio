import { useEffect, useState } from "react";
import { Loader2, Save, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import apiConfig from "../../lib/sevices/apiConfig";
import Cookies from "js-cookie";
import type { IProfile } from "../../lib/types/ProfileType";

const inputClass =
  "w-full rounded-xl border border-[#dfe6ee] bg-white px-4 py-3 text-sm text-[#1d2433] placeholder:text-[#9aa7b8] transition-colors focus:border-[#1f6feb] focus:outline-none focus:ring-2 focus:ring-[#1f6feb]/20";

const labelClass = "text-sm font-semibold text-[#1d2433]";

const emptyProfile: IProfile = {
  name: "",
  title: "",
  tagline: "",
  resumeUrl: "",
  socials: { github: "", linkedin: "" },
  heroImage: "",
  aboutDescription: "",
  aboutHighlights: [],
  aboutImage: "",
};

export default function Profile() {
  const [form, setForm] = useState<IProfile>(emptyProfile);
  const [highlightsText, setHighlightsText] = useState("");
  const [profileId, setProfileId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [heroImageFile, setHeroImageFile] = useState<File | null>(null);
  const [aboutImageFile, setAboutImageFile] = useState<File | null>(null);
  const [heroPreview, setHeroPreview] = useState("");
  const [aboutPreview, setAboutPreview] = useState("");

  const pickImage = (
    file: File | undefined,
    setFile: (file: File | null) => void,
    setPreview: (url: string) => void,
  ) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    setFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const clearImage = (
    setFile: (file: File | null) => void,
    setPreview: (url: string) => void,
  ) => {
    setFile(null);
    setPreview("");
  };

  useEffect(() => {
    const token = Cookies.get("auth_59");
    apiConfig
      .get("/profile", { headers: { Authorization: "Bearer " + token } })
      .then((response) => {
        const data = (response as unknown as { data: IProfile[] }).data;
        const existing = data[0];
        if (existing) {
          setProfileId(existing._id ?? null);
          setForm({ ...emptyProfile, ...existing });
          setHighlightsText(existing.aboutHighlights?.join(", ") ?? "");
        }
      })
      .catch(() => {
        toast.error("Error loading profile");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (
    field: keyof IProfile | "socials.github" | "socials.linkedin",
    value: string | boolean,
  ) => {
    setForm((prev) => {
      if (field === "socials.github" || field === "socials.linkedin") {
        const key = field.split(".")[1] as "github" | "linkedin";
        return { ...prev, socials: { ...prev.socials, [key]: value as string } };
      }
      return { ...prev, [field]: value };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const token = Cookies.get("auth_59");

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("title", form.title);
    formData.append("tagline", form.tagline);
    formData.append("resumeUrl", form.resumeUrl);
    formData.append("aboutDescription", form.aboutDescription);
    formData.append(
      "socials",
      JSON.stringify({
        github: form.socials?.github ?? "",
        linkedin: form.socials?.linkedin ?? "",
      }),
    );
    formData.append(
      "aboutHighlights",
      JSON.stringify(
        highlightsText
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      ),
    );
    if (heroImageFile) {
      formData.append("heroImage", heroImageFile);
    } else if (form.heroImage) {
      formData.append("heroImage", form.heroImage);
    }
    if (aboutImageFile) {
      formData.append("aboutImage", aboutImageFile);
    } else if (form.aboutImage) {
      formData.append("aboutImage", form.aboutImage);
    }

    try {
      let response;
      if (profileId) {
        response = (await apiConfig.put(`/profile/${profileId}`, formData, {
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "multipart/form-data",
          },
        })) as unknown as { data: IProfile };
        toast.success("Profile updated successfully");
      } else {
        response = (await apiConfig.post("/profile", formData, {
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "multipart/form-data",
          },
        })) as unknown as { data: IProfile };
        toast.success("Profile created successfully");
      }
      const savedProfile = response.data;
      setForm({ ...emptyProfile, ...savedProfile });
      setProfileId(savedProfile._id ?? null);
      setHeroImageFile(null);
      setAboutImageFile(null);
      setHeroPreview("");
      setAboutPreview("");
    } catch {
      toast.error("Error saving profile");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!profileId || profileId === "created") return;
    const token = Cookies.get("auth_59");
    try {
      await apiConfig.delete(`/profile/${profileId}`, {
        headers: { Authorization: "Bearer " + token },
      });
      toast.success("Profile deleted");
      setForm(emptyProfile);
      setHighlightsText("");
      setProfileId(null);
    } catch {
      toast.error("Error deleting profile");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-[#1f6feb]" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#1d2433]">
            Portfolio Profile
          </h2>
          <p className="mt-1 text-sm text-[#5d6d7d]">
            Manage your public profile shown on the home page.
          </p>
        </div>
        {profileId && profileId !== "created" && (
          <button
            type="button"
            onClick={handleDelete}
            className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100"
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </button>
        )}
      </div>

      <section className="rounded-2xl border border-[#dfeaf6] bg-white p-6">
        <h3 className="mb-5 text-sm font-bold uppercase tracking-wide text-[#9aa7b8]">
          Hero Section
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="name" className={labelClass}>
              Name
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="title" className={labelClass}>
              Title
            </label>
            <input
              id="title"
              type="text"
              value={form.title}
              onChange={(e) => handleChange("title", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <label htmlFor="tagline" className={labelClass}>
              Tagline
            </label>
            <textarea
              id="tagline"
              rows={3}
              value={form.tagline}
              onChange={(e) => handleChange("tagline", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="resumeUrl" className={labelClass}>
              Resume URL
            </label>
            <input
              id="resumeUrl"
              type="url"
              value={form.resumeUrl}
              onChange={(e) => handleChange("resumeUrl", e.target.value)}
              className={inputClass}
              placeholder="https://..."
            />
          </div>
          <div className="space-y-1.5">
            <span className={labelClass}>Hero Image</span>
            <div className="flex items-center gap-4">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#dfe6ee] bg-white px-4 py-2.5 text-sm font-semibold text-[#1d2433] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb]">
                <Upload className="h-4 w-4" />
                {heroImageFile ? heroImageFile.name : "Upload image"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    pickImage(
                      e.target.files?.[0],
                      setHeroImageFile,
                      setHeroPreview,
                    )
                  }
                />
              </label>
              {(heroPreview || form.heroImage) && (
                <img
                  src={heroPreview || form.heroImage}
                  alt="Hero preview"
                  className="h-14 w-20 rounded-lg border border-[#dfeaf6] object-cover"
                />
              )}
              {heroImageFile && (
                <button
                  type="button"
                  onClick={() =>
                    clearImage(setHeroImageFile, setHeroPreview)
                  }
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-red-200 hover:text-red-600"
                  aria-label="Remove selected hero image"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="github" className={labelClass}>
              GitHub URL
            </label>
            <input
              id="github"
              type="url"
              value={form.socials.github}
              onChange={(e) => handleChange("socials.github", e.target.value)}
              className={inputClass}
              placeholder="https://github.com/..."
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="linkedin" className={labelClass}>
              LinkedIn URL
            </label>
            <input
              id="linkedin"
              type="url"
              value={form.socials.linkedin}
              onChange={(e) => handleChange("socials.linkedin", e.target.value)}
              className={inputClass}
              placeholder="https://linkedin.com/in/..."
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#dfeaf6] bg-white p-6">
        <h3 className="mb-5 text-sm font-bold uppercase tracking-wide text-[#9aa7b8]">
          About Section
        </h3>
        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="aboutDescription" className={labelClass}>
              Description
            </label>
            <textarea
              id="aboutDescription"
              rows={4}
              value={form.aboutDescription}
              onChange={(e) => handleChange("aboutDescription", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="aboutHighlights" className={labelClass}>
              Highlights (comma separated)
            </label>
            <input
              id="aboutHighlights"
              type="text"
              value={highlightsText}
              onChange={(e) => setHighlightsText(e.target.value)}
              className={inputClass}
              placeholder="5+ Years Experience, B.S. Computer Science"
            />
          </div>
          <div className="space-y-1.5">
            <span className={labelClass}>About Image</span>
            <div className="flex items-center gap-4">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#dfe6ee] bg-white px-4 py-2.5 text-sm font-semibold text-[#1d2433] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb]">
                <Upload className="h-4 w-4" />
                {aboutImageFile ? aboutImageFile.name : "Upload image"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    pickImage(
                      e.target.files?.[0],
                      setAboutImageFile,
                      setAboutPreview,
                    )
                  }
                />
              </label>
              {(aboutPreview || form.aboutImage) && (
                <img
                  src={aboutPreview || form.aboutImage}
                  alt="About preview"
                  className="h-14 w-20 rounded-lg border border-[#dfeaf6] object-cover"
                />
              )}
              {aboutImageFile && (
                <button
                  type="button"
                  onClick={() =>
                    clearImage(setAboutImageFile, setAboutPreview)
                  }
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-red-200 hover:text-red-600"
                  aria-label="Remove selected about image"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-[#1f6feb] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(31,111,235,0.22)] transition-colors hover:bg-[#175fd2] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {profileId ? "Update Profile" : "Create Profile"}
        </button>
      </div>
    </form>
  );
}