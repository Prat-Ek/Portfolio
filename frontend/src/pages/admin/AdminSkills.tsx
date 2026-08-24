import { useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import apiConfig from "../../lib/sevices/apiConfig";
import Cookies from "js-cookie";
import type { ISkill, SkillLevel } from "../../lib/types/SkillType";
import type {
  CompetencyIconName,
  ICompetency,
} from "../../lib/types/CompetencyType";

const inputClass =
  "w-full rounded-xl border border-[#dfe6ee] bg-white px-4 py-3 text-sm text-[#1d2433] placeholder:text-[#9aa7b8] transition-colors focus:border-[#1f6feb] focus:outline-none focus:ring-2 focus:ring-[#1f6feb]/20";

const labelClass = "text-sm font-semibold text-[#1d2433]";

const levels: SkillLevel[] = ["Expert", "Advanced", "Proficient"];

const iconOptions: { value: CompetencyIconName; label: string }[] = [
  { value: "layers3", label: "Layers3" },
  { value: "gauge", label: "Gauge" },
  { value: "layout-panel-top", label: "Layout Panel" },
  { value: "zap", label: "Zap" },
  { value: "code2", label: "Code" },
  { value: "database", label: "Database" },
  { value: "cloud-cog", label: "Cloud Cog" },
  { value: "settings", label: "Settings" },
];

const emptySkill: ISkill = {
  label: "",
  level: "Proficient",
  percentage: 0,
  category: "",
};

const emptyCompetency: ICompetency = {
  title: "",
  description: "",
  iconName: "zap",
  highlight: false,
};

export default function AdminSkills() {
  const [skills, setSkills] = useState<ISkill[]>([]);
  const [form, setForm] = useState<ISkill>(emptySkill);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [competencies, setCompetencies] = useState<ICompetency[]>([]);
  const [compForm, setCompForm] = useState<ICompetency>(emptyCompetency);
  const [compEditingId, setCompEditingId] = useState<string | null>(null);
  const [compSaving, setCompSaving] = useState(false);

  const loadSkills = () => {
    const token = Cookies.get("auth_59");
    apiConfig
      .get("/skill", { headers: { Authorization: "Bearer " + token } })
      .then((response) => {
        setSkills((response as unknown as { data: ISkill[] }).data);
      })
      .catch(() => {
        toast.error("Error loading skills");
      })
      .finally(() => setLoading(false));
  };

  const loadCompetencies = () => {
    const token = Cookies.get("auth_59");
    apiConfig
      .get("/competency", { headers: { Authorization: "Bearer " + token } })
      .then((response) => {
        setCompetencies((response as unknown as { data: ICompetency[] }).data);
      })
      .catch(() => {
        toast.error("Error loading competencies");
      });
  };

  useEffect(() => {
    loadSkills();
    loadCompetencies();
  }, []);

  const handleChange = (field: keyof ISkill, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setForm(emptySkill);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const token = Cookies.get("auth_59");
    try {
      if (editingId) {
        await apiConfig.put(`/skill/${editingId}`, form, {
          headers: { Authorization: "Bearer " + token },
        });
        toast.success("Skill updated successfully");
      } else {
        await apiConfig.post("/skill", form, {
          headers: { Authorization: "Bearer " + token },
        });
        toast.success("Skill added successfully");
      }
      resetForm();
      loadSkills();
    } catch {
      toast.error("Error saving skill");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (skill: ISkill) => {
    setForm({ ...skill });
    setEditingId(skill._id ?? null);
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    const token = Cookies.get("auth_59");
    try {
      await apiConfig.delete(`/skill/${id}`, {
        headers: { Authorization: "Bearer " + token },
      });
      toast.success("Skill deleted");
      loadSkills();
    } catch {
      toast.error("Error deleting skill");
    }
  };

  const handleCompChange = (
    field: keyof ICompetency,
    value: string | boolean,
  ) => {
    setCompForm((prev) => ({ ...prev, [field]: value }));
  };

  const resetCompForm = () => {
    setCompForm(emptyCompetency);
    setCompEditingId(null);
  };

  const handleCompSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCompSaving(true);
    const token = Cookies.get("auth_59");
    try {
      if (compEditingId) {
        await apiConfig.put(`/competency/${compEditingId}`, compForm, {
          headers: { Authorization: "Bearer " + token },
        });
        toast.success("Competency updated successfully");
      } else {
        await apiConfig.post("/competency", compForm, {
          headers: { Authorization: "Bearer " + token },
        });
        toast.success("Competency added successfully");
      }
      resetCompForm();
      loadCompetencies();
    } catch {
      toast.error("Error saving competency");
    } finally {
      setCompSaving(false);
    }
  };

  const startCompEdit = (competency: ICompetency) => {
    setCompForm({ ...competency });
    setCompEditingId(competency._id ?? null);
  };

  const handleCompDelete = async (id?: string) => {
    if (!id) return;
    const token = Cookies.get("auth_59");
    try {
      await apiConfig.delete(`/competency/${id}`, {
        headers: { Authorization: "Bearer " + token },
      });
      toast.success("Competency deleted");
      loadCompetencies();
    } catch {
      toast.error("Error deleting competency");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-[#1d2433]">
          Manage Skills
        </h2>
        <p className="mt-1 text-sm text-[#5d6d7d]">
          Add, update and delete skills shown on the skills page.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#dfeaf6] bg-white p-6"
      >
        <h3 className="mb-5 text-sm font-bold uppercase tracking-wide text-[#9aa7b8]">
          {editingId ? "Edit Skill" : "Add Skill"}
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div className="space-y-1.5">
            <label htmlFor="label" className={labelClass}>
              Skill Name
            </label>
            <input
              id="label"
              type="text"
              value={form.label}
              onChange={(e) => handleChange("label", e.target.value)}
              className={inputClass}
              placeholder="React & Next.js"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="category" className={labelClass}>
              Category
            </label>
            <select
              id="category"
              value={form.category}
              onChange={(e) => handleChange("category", e.target.value)}
              className={`${inputClass} cursor-pointer`}
              required
            >
              <option value="">Select a category</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Tools & DevOps">Tools &amp; DevOps</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="level" className={labelClass}>
              Level
            </label>
            <select
              id="level"
              value={form.level}
              onChange={(e) => handleChange("level", e.target.value as SkillLevel)}
              className={`${inputClass} cursor-pointer`}
            >
              {levels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="percentage" className={labelClass}>
              Range ({form.percentage}%)
            </label>
            <input
              id="percentage"
              type="range"
              min={0}
              max={100}
              value={form.percentage}
              onChange={(e) => handleChange("percentage", Number(e.target.value))}
              className="mt-6 w-full accent-[#1f6feb]"
            />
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
            {editingId ? "Update Skill" : "Add Skill"}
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
                <th className="px-6 py-3 font-semibold">Skill</th>
                <th className="px-6 py-3 font-semibold">Category</th>
                <th className="px-6 py-3 font-semibold">Level</th>
                <th className="px-6 py-3 font-semibold">Range</th>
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
              ) : skills.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-sm text-[#9aa7b8]"
                  >
                    No skills added yet.
                  </td>
                </tr>
              ) : (
                skills.map((skill) => (
                  <tr
                    key={skill._id}
                    className="border-b border-[#eef2f7] last:border-0"
                  >
                    <td className="px-6 py-4 font-semibold text-[#1d2433]">
                      {skill.label}
                    </td>
                    <td className="px-6 py-4 text-[#5d6d7d]">{skill.category}</td>
                    <td className="px-6 py-4 text-[#5d6d7d]">{skill.level}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-2.5 w-32 overflow-hidden rounded-full bg-[#e9eef5]">
                          <div
                            className="h-full rounded-full bg-[#1f6feb]"
                            style={{ width: `${skill.percentage}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-[#5d6d7d]">
                          {skill.percentage}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(skill)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb]"
                          aria-label="Edit skill"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(skill._id)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          aria-label="Delete skill"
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

      <form
        onSubmit={handleCompSubmit}
        className="rounded-2xl border border-[#dfeaf6] bg-white p-6"
      >
        <h3 className="mb-5 text-sm font-bold uppercase tracking-wide text-[#9aa7b8]">
          {compEditingId ? "Edit Competency" : "Add Competency"}
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="compTitle" className={labelClass}>
              Title
            </label>
            <input
              id="compTitle"
              type="text"
              value={compForm.title}
              onChange={(e) => handleCompChange("title", e.target.value)}
              className={inputClass}
              placeholder="System Architecture"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="compIcon" className={labelClass}>
              Icon
            </label>
            <select
              id="compIcon"
              value={compForm.iconName}
              onChange={(e) =>
                handleCompChange("iconName", e.target.value as CompetencyIconName)
              }
              className={`${inputClass} cursor-pointer`}
            >
              {iconOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <label htmlFor="compDescription" className={labelClass}>
              Description
            </label>
            <textarea
              id="compDescription"
              rows={3}
              value={compForm.description}
              onChange={(e) => handleCompChange("description", e.target.value)}
              className={inputClass}
              placeholder="Describe the competency..."
              required
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#1d2433]">
              <input
                type="checkbox"
                checked={compForm.highlight}
                onChange={(e) => handleCompChange("highlight", e.target.checked)}
                className="h-4 w-4 accent-[#1f6feb]"
              />
              Highlight this competency
            </label>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="submit"
            disabled={compSaving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1f6feb] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(31,111,235,0.22)] transition-colors hover:bg-[#175fd2] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {compSaving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : compEditingId ? (
              <Save className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {compEditingId ? "Update Competency" : "Add Competency"}
          </button>
          {compEditingId && (
            <button
              type="button"
              onClick={resetCompForm}
              className="inline-flex items-center gap-2 rounded-xl border border-[#dfe6ee] bg-white px-5 py-2.5 text-sm font-semibold text-[#445166] transition-colors hover:bg-[#f1f6ff]"
            >
              <X className="h-4 w-4" />
              Cancel
            </button>
          )}
        </div>
      </form>

      <section className="overflow-hidden rounded-2xl border border-[#dfeaf6] bg-white">
        <div className="border-b border-[#dfeaf6] px-6 py-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-[#9aa7b8]">
            Core Competencies
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#eef2f7] text-xs uppercase tracking-wide text-[#9aa7b8]">
                <th className="px-6 py-3 font-semibold">Title</th>
                <th className="px-6 py-3 font-semibold">Description</th>
                <th className="px-6 py-3 font-semibold">Icon</th>
                <th className="px-6 py-3 font-semibold">Highlight</th>
                <th className="px-6 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {competencies.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-sm text-[#9aa7b8]"
                  >
                    No competencies added yet.
                  </td>
                </tr>
              ) : (
                competencies.map((competency) => (
                  <tr
                    key={competency._id}
                    className="border-b border-[#eef2f7] last:border-0"
                  >
                    <td className="px-6 py-4 font-semibold text-[#1d2433]">
                      {competency.title}
                    </td>
                    <td className="max-w-md px-6 py-4 text-[#5d6d7d]">
                      {competency.description}
                    </td>
                    <td className="px-6 py-4 text-[#5d6d7d]">
                      {competency.iconName}
                    </td>
                    <td className="px-6 py-4 text-[#5d6d7d]">
                      {competency.highlight ? "Yes" : "No"}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => startCompEdit(competency)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb]"
                          aria-label="Edit competency"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCompDelete(competency._id)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          aria-label="Delete competency"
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