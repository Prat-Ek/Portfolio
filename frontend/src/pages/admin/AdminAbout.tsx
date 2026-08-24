import { useEffect, useState } from "react";
import { Loader2, Plus, Save, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import apiConfig from "../../lib/sevices/apiConfig";
import Cookies from "js-cookie";
import type { IAbout } from "../../lib/types/AboutType";

const inputClass =
  "w-full rounded-xl border border-[#dfe6ee] bg-white px-4 py-3 text-sm text-[#1d2433] placeholder:text-[#9aa7b8] transition-colors focus:border-[#1f6feb] focus:outline-none focus:ring-2 focus:ring-[#1f6feb]/20";

const labelClass = "text-sm font-semibold text-[#1d2433]";

const emptyAbout: IAbout = {
  _id: "",
  heroHeading: "",
  heroDescription1: "",
  heroDescription2: "",
  heroImage: "",
  ctaHeading: "",
  ctaDescription: "",
  ctaButtonText: "",
  philosophyItems: [],
  createdAt: "",
  updatedAt: "",
};

export default function AdminAbout() {
  const [about, setAbout] = useState<IAbout>(emptyAbout);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [heroImageFile, setHeroImageFile] = useState<File | null>(null);
  const [heroImagePreview, setHeroImagePreview] = useState("");

  const pickHeroImage = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    setHeroImageFile(file);
    setHeroImagePreview(URL.createObjectURL(file));
  };

  const clearHeroImage = () => {
    setHeroImageFile(null);
    setHeroImagePreview("");
  };

  const loadAbout = () => {
    const token = Cookies.get("auth_59");
    apiConfig
      .get("/about", { headers: { Authorization: "Bearer " + token } })
      .then((response) => {
        const data = (response as unknown as { data: IAbout[] }).data;
        if (data && data.length > 0) {
          setAbout(data[0]);
        }
      })
      .catch(() => {
        toast.error("Error loading about content");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAbout();
  }, []);

  const handleChange = (
    field: keyof IAbout,
    value: string | boolean | string[],
  ) => {
    setAbout((prev) => ({ ...prev, [field]: value }));
  };

  const handlePhilosophyChange = (
    index: number,
    field: "iconName" | "title" | "description",
    value: string,
  ) => {
    setAbout((prev) => {
      const newItems = [...prev.philosophyItems];
      newItems[index] = { ...newItems[index], [field]: value };
      return { ...prev, philosophyItems: newItems };
    });
  };

  const addPhilosophyItem = () => {
    setAbout((prev) => ({
      ...prev,
      philosophyItems: [
        ...prev.philosophyItems,
        { iconName: "Code2", title: "", description: "" },
      ],
    }));
  };

  const removePhilosophyItem = (index: number) => {
    setAbout((prev) => ({
      ...prev,
      philosophyItems: prev.philosophyItems.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const token = Cookies.get("auth_59");

    const formData = new FormData();
    formData.append("heroHeading", about.heroHeading);
    formData.append("heroDescription1", about.heroDescription1);
    formData.append("heroDescription2", about.heroDescription2);
    formData.append("ctaHeading", about.ctaHeading);
    formData.append("ctaDescription", about.ctaDescription);
    formData.append("ctaButtonText", about.ctaButtonText);
    formData.append(
      "philosophyItems",
      JSON.stringify(about.philosophyItems),
    );
    if (heroImageFile) {
      formData.append("heroImage", heroImageFile);
    } else if (about.heroImage) {
      formData.append("heroImage", about.heroImage);
    }

    try {
      if (about._id) {
        await apiConfig.put(`/about/${about._id}`, formData, {
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "multipart/form-data",
          },
        });
        toast.success("About content updated successfully");
      } else {
        const response = (await apiConfig.post("/about", formData, {
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "multipart/form-data",
          },
        })) as unknown as { data: IAbout };
        toast.success("About content created successfully");
        setAbout((prev) => ({ ...prev, _id: response.data._id }));
      }
      clearHeroImage();
      loadAbout();
    } catch {
      toast.error("Error saving about content");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!about._id) return;
    const token = Cookies.get("auth_59");
    try {
      await apiConfig.delete(`/about/${about._id}`, {
        headers: { Authorization: "Bearer " + token },
      });
      toast.success("About content deleted");
      setAbout(emptyAbout);
    } catch {
      toast.error("Error deleting about content");
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#1d2433]">
            Manage About Page
          </h2>
          <p className="mt-1 text-sm text-[#5d6d7d]">
            Edit the hero, philosophy, and CTA sections of the About page.
          </p>
        </div>
        <div className="flex justify-center py-20">
          <Loader2 className="h-7 w-7 animate-spin text-[#1f6feb]" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-[#1d2433]">
          Manage About Page
        </h2>
        <p className="mt-1 text-sm text-[#5d6d7d]">
          Edit the hero, philosophy, and CTA sections of the About page.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#dfeaf6] bg-white p-6"
      >
        <h3 className="mb-5 text-sm font-bold uppercase tracking-wide text-[#9aa7b8]">
          {about._id ? "Edit About Content" : "Add About Content"}
        </h3>

        <div className="space-y-6">
          <section className="space-y-4 border-t border-[#eef2f7] pt-6">
            <h4 className="text-lg font-semibold text-[#1d2433]">Hero Section</h4>
            <div className="space-y-1.5">
              <label htmlFor="heroHeading" className={labelClass}>
                Heading
              </label>
              <input
                id="heroHeading"
                type="text"
                value={about.heroHeading}
                onChange={(e) => handleChange("heroHeading", e.target.value)}
                className={inputClass}
                placeholder="Architecting Digital Experiences."
                required
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="heroDescription1" className={labelClass}>
                Description Paragraph 1
              </label>
              <textarea
                id="heroDescription1"
                rows={3}
                value={about.heroDescription1}
                onChange={(e) => handleChange("heroDescription1", e.target.value)}
                className={inputClass}
                placeholder="First paragraph..."
                required
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="heroDescription2" className={labelClass}>
                Description Paragraph 2
              </label>
              <textarea
                id="heroDescription2"
                rows={3}
                value={about.heroDescription2}
                onChange={(e) => handleChange("heroDescription2", e.target.value)}
                className={inputClass}
                placeholder="Second paragraph..."
                required
              />
            </div>
            <div className="space-y-1.5">
              <span className={labelClass}>Profile Image</span>
              <div className="flex items-center gap-4">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#dfe6ee] bg-white px-4 py-2.5 text-sm font-semibold text-[#1d2433] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb]">
                  <Upload className="h-4 w-4" />
                  {heroImageFile ? heroImageFile.name : "Upload image"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => pickHeroImage(e.target.files?.[0])}
                  />
                </label>
                {(heroImagePreview || about.heroImage) && (
                  <img
                    src={heroImagePreview || about.heroImage}
                    alt="Hero preview"
                    className="h-20 w-20 rounded-lg border border-[#dfeaf6] object-cover"
                  />
                )}
                {heroImageFile && (
                  <button
                    type="button"
                    onClick={clearHeroImage}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-red-200 hover:text-red-600"
                    aria-label="Remove selected hero image"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </section>

          <section className="space-y-4 border-t border-[#eef2f7] pt-6">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold text-[#1d2433]">
                Philosophy Items
              </h4>
              <button
                type="button"
                onClick={addPhilosophyItem}
                className="inline-flex items-center gap-2 rounded-xl border border-[#1f6feb] bg-white px-3 py-1.5 text-sm font-medium text-[#1f6feb] transition-colors hover:bg-[#f1f6ff]"
              >
                <Plus className="h-4 w-4" />
                Add Item
              </button>
            </div>
            <div className="space-y-4">
              {about.philosophyItems.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-[#dfeaf6] bg-[#f8fbff] p-4"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    {about.philosophyItems.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePhilosophyItem(index)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 transition-colors hover:bg-red-100"
                        aria-label="Remove philosophy item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className={labelClass}>Title</label>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) =>
                          handlePhilosophyChange(index, "title", e.target.value)
                        }
                        className={inputClass}
                        placeholder="Clean Code First"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className={labelClass}>Description</label>
                      <textarea
                        rows={2}
                        value={item.description}
                        onChange={(e) =>
                          handlePhilosophyChange(
                            index,
                            "description",
                            e.target.value,
                          )
                        }
                        className={inputClass}
                        placeholder="Description..."
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4 border-t border-[#eef2f7] pt-6">
            <h4 className="text-lg font-semibold text-[#1d2433]">CTA Section</h4>
            <div className="space-y-1.5">
              <label htmlFor="ctaHeading" className={labelClass}>
                CTA Heading
              </label>
              <input
                id="ctaHeading"
                type="text"
                value={about.ctaHeading}
                onChange={(e) => handleChange("ctaHeading", e.target.value)}
                className={inputClass}
                placeholder="Ready to build something exceptional?"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="ctaDescription" className={labelClass}>
                CTA Description
              </label>
              <input
                id="ctaDescription"
                type="text"
                value={about.ctaDescription}
                onChange={(e) => handleChange("ctaDescription", e.target.value)}
                className={inputClass}
                placeholder="I'm currently available for new projects and collaborations."
                required
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="ctaButtonText" className={labelClass}>
                CTA Button Text
              </label>
              <input
                id="ctaButtonText"
                type="text"
                value={about.ctaButtonText}
                onChange={(e) => handleChange("ctaButtonText", e.target.value)}
                className={inputClass}
                placeholder="Let's Collaborate"
                required
              />
            </div>
          </section>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1f6feb] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(31,111,235,0.22)] transition-colors hover:bg-[#175fd2] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : about._id ? (
              <Save className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {about._id ? "Update About" : "Create About"}
          </button>
          {about._id && (
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          )}
        </div>
      </form>
    </div>
  );
}