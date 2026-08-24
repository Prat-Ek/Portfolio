import { useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Save, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import apiConfig from "../../lib/sevices/apiConfig";
import Cookies from "js-cookie";

const inputClass =
  "w-full rounded-xl border border-[#dfe6ee] bg-white px-4 py-3 text-sm text-[#1d2433] placeholder:text-[#9aa7b8] transition-colors focus:border-[#1f6feb] focus:outline-none focus:ring-2 focus:ring-[#1f6feb]/20";

const labelClass = "text-sm font-semibold text-[#1d2433]";

type AdminProject = {
  _id?: string;
  title: string;
  description: string;
  image: string;
  tech?: string[];
  featured: boolean;
  status: "published" | "unpublished";
};

const emptyProject: AdminProject = {
  title: "",
  description: "",
  image: "",
  featured: false,
  status: "unpublished",
};

const TECH_OPTIONS = [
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

export default function AdminProjects() {
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [form, setForm] = useState<AdminProject>(emptyProject);
  const [selectedTech, setSelectedTech] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");

  const pickImage = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview("");
  };

  const toggleTech = (tech: string) => {
    setSelectedTech((prev) =>
      prev.includes(tech) ? prev.filter((item) => item !== tech) : [...prev, tech],
    );
  };

  const loadProjects = () => {
    const token = Cookies.get("auth_59");
    apiConfig
      .get("/project", { headers: { Authorization: "Bearer " + token } })
      .then((response) => {
        setProjects((response as unknown as { data: AdminProject[] }).data);
      })
      .catch(() => {
        toast.error("Error loading projects");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleChange = (
    field: keyof AdminProject,
    value: string | boolean,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setForm(emptyProject);
    setSelectedTech([]);
    setEditingId(null);
    clearImage();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const token = Cookies.get("auth_59");

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("tech", JSON.stringify(selectedTech));
    formData.append("status", form.status);
    formData.append("featured", String(form.featured));
    if (imageFile) {
      formData.append("image", imageFile);
    } else if (form.image) {
      formData.append("image", form.image);
    }

    try {
      if (editingId) {
        await apiConfig.put(`/project/${editingId}`, formData, {
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "multipart/form-data",
          },
        });
        toast.success("Project updated successfully");
      } else {
        await apiConfig.post("/project", formData, {
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "multipart/form-data",
          },
        });
        toast.success("Project added successfully");
      }
      resetForm();
      loadProjects();
    } catch {
      toast.error("Error saving project");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (project: AdminProject) => {
    setForm({ ...project });
    setSelectedTech(project.tech ?? []);
    setEditingId(project._id ?? null);
    clearImage();
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    const token = Cookies.get("auth_59");
    try {
      await apiConfig.delete(`/project/${id}`, {
        headers: { Authorization: "Bearer " + token },
      });
      toast.success("Project deleted");
      loadProjects();
    } catch {
      toast.error("Error deleting project");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-[#1d2433]">
          Manage Projects
        </h2>
        <p className="mt-1 text-sm text-[#5d6d7d]">
          Add, update and delete projects shown on the projects page.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#dfeaf6] bg-white p-6"
      >
        <h3 className="mb-5 text-sm font-bold uppercase tracking-wide text-[#9aa7b8]">
          {editingId ? "Edit Project" : "Add Project"}
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
              placeholder="Aura Cloud Infrastructure"
              required
            />
          </div>
          <div className="space-y-1.5">
            <span className={labelClass}>Project Image</span>
            <div className="flex items-center gap-4">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#dfe6ee] bg-white px-4 py-2.5 text-sm font-semibold text-[#1d2433] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb]">
                <Upload className="h-4 w-4" />
                {imageFile ? imageFile.name : "Upload image"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => pickImage(e.target.files?.[0])}
                />
              </label>
              {(imagePreview || form.image) && (
                <img
                  src={imagePreview || form.image}
                  alt="Project preview"
                  className="h-14 w-20 rounded-lg border border-[#dfeaf6] object-cover"
                />
              )}
              {imageFile && (
                <button
                  type="button"
                  onClick={clearImage}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-red-200 hover:text-red-600"
                  aria-label="Remove selected project image"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <label htmlFor="description" className={labelClass}>
              Description
            </label>
            <textarea
              id="description"
              rows={3}
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              className={inputClass}
              placeholder="Describe the project..."
              required
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <span className={labelClass}>Tech Stack</span>
            <div className="flex flex-wrap gap-2">
              {TECH_OPTIONS.map((tech) => {
                const checked = selectedTech.includes(tech);
                return (
                  <label
                    key={tech}
                    className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      checked
                        ? "border-[#1f6feb] bg-[#1f6feb]/10 text-[#1f6feb]"
                        : "border-[#dfe6ee] bg-white text-[#5d6d7d] hover:border-[#cfe0ff] hover:text-[#1d2433]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleTech(tech)}
                      className="h-3.5 w-3.5 accent-[#1f6feb]"
                    />
                    {tech}
                  </label>
                );
              })}
            </div>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="status" className={labelClass}>
              Status
            </label>
            <select
              id="status"
              value={form.status}
              onChange={(e) =>
                handleChange(
                  "status",
                  e.target.value as AdminProject["status"],
                )
              }
              className={`${inputClass} cursor-pointer`}
            >
              <option value="published">Published</option>
              <option value="unpublished">Unpublished</option>
            </select>
          </div>
          <div className="flex items-end pb-2">
            <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#1d2433]">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => handleChange("featured", e.target.checked)}
                className="h-4 w-4 accent-[#1f6feb]"
              />
              Featured project
            </label>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1f6feb] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(31,111,235,0.22)] transition-colors hover:bg-[#175fd2] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : editingId ? (
              <Save className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {editingId ? "Update Project" : "Add Project"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-2 rounded-xl border border-[#dfe6ee] bg-white px-5 py-2.5 text-sm font-semibold text-[#445166] transition-colors hover:bg-[#f1f6ff]"
            >
              <X className="h-4 w-4" />
              Cancel
            </button>
          )}
        </div>
      </form>

      <section className="overflow-hidden rounded-2xl border border-[#dfeaf6] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#eef2f7] text-xs uppercase tracking-wide text-[#9aa7b8]">
                <th className="px-6 py-3 font-semibold">Title</th>
                <th className="px-6 py-3 font-semibold">Tech Stack</th>
                <th className="px-6 py-3 font-semibold">Featured</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center">
                    <Loader2 className="mx-auto h-6 w-6 animate-spin text-[#1f6feb]" />
                  </td>
                </tr>
              ) : projects.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-sm text-[#9aa7b8]"
                  >
                    No projects added yet.
                  </td>
                </tr>
              ) : (
                projects.map((project) => (
                  <tr
                    key={project._id}
                    className="border-b border-[#eef2f7] last:border-0"
                  >
                    <td className="px-6 py-4 font-semibold text-[#1d2433]">
                      {project.title}
                    </td>
                    <td className="max-w-xs truncate px-6 py-4 text-[#5d6d7d]">
                      {project.tech?.join(", ") || "—"}
                    </td>
                    <td className="px-6 py-4 text-[#5d6d7d]">
                      {project.featured ? "Yes" : "No"}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          project.status === "published"
                            ? "bg-emerald-500/10 text-emerald-600"
                            : "bg-amber-500/10 text-amber-600"
                        }`}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(project)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb]"
                          aria-label="Edit project"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(project._id)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          aria-label="Delete project"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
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