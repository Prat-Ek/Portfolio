import { useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import apiConfig from "../../lib/sevices/apiConfig";
import Cookies from "js-cookie";
import type {
  ICertification,
  IEducation,
  IWorkExperience,
} from "../../types/ExperienceType";

const inputClass =
  "w-full rounded-xl border border-[#dfe6ee] bg-white px-4 py-3 text-sm text-[#1d2433] placeholder:text-[#9aa7b8] transition-colors focus:border-[#1f6feb] focus:outline-none focus:ring-2 focus:ring-[#1f6feb]/20";

const labelClass = "text-sm font-semibold text-[#1d2433]";

const thClass = "px-6 py-3 font-semibold";

function authHeaders() {
  return { headers: { Authorization: "Bearer " + Cookies.get("auth_59") } };
}

function SectionShell({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#dfeaf6] bg-white p-6">
      <h3 className="mb-5 text-sm font-bold uppercase tracking-wide text-[#9aa7b8]">
        {heading}
      </h3>
      {children}
    </section>
  );
}

function SubmitRow({
  saving,
  editingId,
  onCancel,
}: {
  saving: boolean;
  editingId: string | null;
  onCancel: () => void;
}) {
  return (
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
        {editingId ? "Update" : "Add"}
      </button>
      {editingId && (
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-2 rounded-xl border border-[#dfe6ee] bg-white px-5 py-2.5 text-sm font-semibold text-[#445166] transition-colors hover:bg-[#f1f6ff]"
        >
          <X className="h-4 w-4" />
          Cancel
        </button>
      )}
    </div>
  );
}

function TableWrap({
  colSpan,
  loading,
  empty,
  children,
}: {
  colSpan: number;
  loading: boolean;
  empty: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        {children}
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={colSpan} className="px-6 py-10 text-center">
                <Loader2 className="mx-auto h-6 w-6 animate-spin text-[#1f6feb]" />
              </td>
            </tr>
          ) : empty ? (
            <tr>
              <td
                colSpan={colSpan}
                className="px-6 py-10 text-center text-sm text-[#9aa7b8]"
              >
                Nothing added yet.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}

function ActionButtons({
  onEdit,
  onDelete,
}: {
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex items-center justify-end gap-2">
      <button
        type="button"
        onClick={onEdit}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb]"
        aria-label="Edit"
      >
        <Pencil className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={onDelete}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfe6ee] text-[#445166] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
        aria-label="Delete"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}

function WorkSection() {
  const [items, setItems] = useState<IWorkExperience[]>([]);
  const [form, setForm] = useState({
    role: "",
    company: "",
    period: "",
    description: "",
    highlight: false,
  });
  const [techText, setTechText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadItems = () => {
    apiConfig
      .get("/experience", authHeaders())
      .then((response) => {
        setItems((response as unknown as { data: IWorkExperience[] }).data);
      })
      .catch(() => toast.error("Error loading work experience"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setForm({ role: "", company: "", period: "", description: "", highlight: false });
    setTechText("");
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      tech: techText
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    };
    try {
      if (editingId) {
        await apiConfig.put(`/experience/${editingId}`, payload, authHeaders());
        toast.success("Work experience updated");
      } else {
        await apiConfig.post("/experience", payload, authHeaders());
        toast.success("Work experience added");
      }
      resetForm();
      loadItems();
    } catch {
      toast.error("Error saving work experience");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item: IWorkExperience) => {
    setForm({
      role: item.role,
      company: item.company,
      period: item.period,
      description: item.description,
      highlight: item.highlight ?? false,
    });
    setTechText(item.tech?.join(", ") ?? "");
    setEditingId(item._id ?? null);
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    try {
      await apiConfig.delete(`/experience/${id}`, authHeaders());
      toast.success("Work experience deleted");
      loadItems();
    } catch {
      toast.error("Error deleting work experience");
    }
  };

  return (
    <SectionShell heading="Work Experience">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor="work-role" className={labelClass}>
              Role
            </label>
            <input
              id="work-role"
              type="text"
              value={form.role}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, role: e.target.value }))
              }
              className={inputClass}
              placeholder="Senior MERN Stack Developer"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="work-company" className={labelClass}>
              Company
            </label>
            <input
              id="work-company"
              type="text"
              value={form.company}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, company: e.target.value }))
              }
              className={inputClass}
              placeholder="Innovate Labs"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="work-period" className={labelClass}>
              Period
            </label>
            <input
              id="work-period"
              type="text"
              value={form.period}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, period: e.target.value }))
              }
              className={inputClass}
              placeholder="2023 - Present"
              required
            />
          </div>
          <div className="space-y-1.5 md:col-span-3">
            <label htmlFor="work-description" className={labelClass}>
              Description
            </label>
            <textarea
              id="work-description"
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, description: e.target.value }))
              }
              className={inputClass}
              placeholder="What did you do in this role?"
              required
            />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <label htmlFor="work-tech" className={labelClass}>
              Tech Stack (comma separated)
            </label>
            <input
              id="work-tech"
              type="text"
              value={techText}
              onChange={(e) => setTechText(e.target.value)}
              className={inputClass}
              placeholder="React, Node.js, MongoDB"
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#1d2433]">
              <input
                type="checkbox"
                checked={form.highlight}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, highlight: e.target.checked }))
                }
                className="h-4 w-4 accent-[#1f6feb]"
              />
              Highlight card
            </label>
          </div>
        </div>
        <SubmitRow
          saving={saving}
          editingId={editingId}
          onCancel={resetForm}
        />
      </form>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[#eef2f7]">
        <TableWrap colSpan={5} loading={loading} empty={items.length === 0}>
          <thead>
            <tr className="border-b border-[#eef2f7] bg-[#f8fbff] text-xs uppercase tracking-wide text-[#9aa7b8]">
              <th className={thClass}>Role</th>
              <th className={thClass}>Company</th>
              <th className={thClass}>Period</th>
              <th className={thClass}>Highlight</th>
              <th className={`${thClass} text-right`}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr
                key={item._id}
                className="border-b border-[#eef2f7] last:border-0"
              >
                <td className="px-6 py-4 font-semibold text-[#1d2433]">
                  {item.role}
                </td>
                <td className="px-6 py-4 text-[#5d6d7d]">{item.company}</td>
                <td className="px-6 py-4 text-[#5d6d7d]">{item.period}</td>
                <td className="px-6 py-4 text-[#5d6d7d]">
                  {item.highlight ? "Yes" : "No"}
                </td>
                <td className="px-6 py-4">
                  <ActionButtons
                    onEdit={() => startEdit(item)}
                    onDelete={() => handleDelete(item._id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </div>
    </SectionShell>
  );
}

function EducationSection() {
  const [items, setItems] = useState<IEducation[]>([]);
  const [form, setForm] = useState({
    degree: "",
    institution: "",
    period: "",
    description: "",
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadItems = () => {
    apiConfig
      .get("/education", authHeaders())
      .then((response) => {
        setItems((response as unknown as { data: IEducation[] }).data);
      })
      .catch(() => toast.error("Error loading education"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setForm({ degree: "", institution: "", period: "", description: "" });
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await apiConfig.put(`/education/${editingId}`, form, authHeaders());
        toast.success("Education updated");
      } else {
        await apiConfig.post("/education", form, authHeaders());
        toast.success("Education added");
      }
      resetForm();
      loadItems();
    } catch {
      toast.error("Error saving education");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item: IEducation) => {
    setForm({ ...item });
    setEditingId(item._id ?? null);
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    try {
      await apiConfig.delete(`/education/${id}`, authHeaders());
      toast.success("Education deleted");
      loadItems();
    } catch {
      toast.error("Error deleting education");
    }
  };

  return (
    <SectionShell heading="Education">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-1.5 md:col-span-2">
            <label htmlFor="edu-degree" className={labelClass}>
              Degree / Program
            </label>
            <input
              id="edu-degree"
              type="text"
              value={form.degree}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, degree: e.target.value }))
              }
              className={inputClass}
              placeholder="B.S. in Computer Science"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="edu-period" className={labelClass}>
              Period
            </label>
            <input
              id="edu-period"
              type="text"
              value={form.period}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, period: e.target.value }))
              }
              className={inputClass}
              placeholder="2015 - 2019"
              required
            />
          </div>
          <div className="space-y-1.5 md:col-span-3">
            <label htmlFor="edu-institution" className={labelClass}>
              Institution
            </label>
            <input
              id="edu-institution"
              type="text"
              value={form.institution}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, institution: e.target.value }))
              }
              className={inputClass}
              placeholder="State University"
              required
            />
          </div>
          <div className="space-y-1.5 md:col-span-3">
            <label htmlFor="edu-description" className={labelClass}>
              Description
            </label>
            <textarea
              id="edu-description"
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, description: e.target.value }))
              }
              className={inputClass}
              placeholder="What did you study?"
            />
          </div>
        </div>
        <SubmitRow
          saving={saving}
          editingId={editingId}
          onCancel={resetForm}
        />
      </form>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[#eef2f7]">
        <TableWrap colSpan={4} loading={loading} empty={items.length === 0}>
          <thead>
            <tr className="border-b border-[#eef2f7] bg-[#f8fbff] text-xs uppercase tracking-wide text-[#9aa7b8]">
              <th className={thClass}>Degree</th>
              <th className={thClass}>Institution</th>
              <th className={thClass}>Period</th>
              <th className={`${thClass} text-right`}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr
                key={item._id}
                className="border-b border-[#eef2f7] last:border-0"
              >
                <td className="px-6 py-4 font-semibold text-[#1d2433]">
                  {item.degree}
                </td>
                <td className="px-6 py-4 text-[#5d6d7d]">
                  {item.institution}
                </td>
                <td className="px-6 py-4 text-[#5d6d7d]">{item.period}</td>
                <td className="px-6 py-4">
                  <ActionButtons
                    onEdit={() => startEdit(item)}
                    onDelete={() => handleDelete(item._id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </div>
    </SectionShell>
  );
}

function CertificationSection() {
  const [items, setItems] = useState<ICertification[]>([]);
  const [form, setForm] = useState({ title: "", issuer: "", year: "" });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadItems = () => {
    apiConfig
      .get("/certification", authHeaders())
      .then((response) => {
        setItems((response as unknown as { data: ICertification[] }).data);
      })
      .catch(() => toast.error("Error loading certifications"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setForm({ title: "", issuer: "", year: "" });
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await apiConfig.put(`/certification/${editingId}`, form, authHeaders());
        toast.success("Certification updated");
      } else {
        await apiConfig.post("/certification", form, authHeaders());
        toast.success("Certification added");
      }
      resetForm();
      loadItems();
    } catch {
      toast.error("Error saving certification");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item: ICertification) => {
    setForm({ ...item });
    setEditingId(item._id ?? null);
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    try {
      await apiConfig.delete(`/certification/${id}`, authHeaders());
      toast.success("Certification deleted");
      loadItems();
    } catch {
      toast.error("Error deleting certification");
    }
  };

  return (
    <SectionShell heading="Certifications">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-1.5 md:col-span-2">
            <label htmlFor="cert-title" className={labelClass}>
              Title
            </label>
            <input
              id="cert-title"
              type="text"
              value={form.title}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, title: e.target.value }))
              }
              className={inputClass}
              placeholder="AWS Certified Developer - Associate"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cert-year" className={labelClass}>
              Year
            </label>
            <input
              id="cert-year"
              type="text"
              value={form.year}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, year: e.target.value }))
              }
              className={inputClass}
              placeholder="2024"
              required
            />
          </div>
          <div className="space-y-1.5 md:col-span-3">
            <label htmlFor="cert-issuer" className={labelClass}>
              Issuer
            </label>
            <input
              id="cert-issuer"
              type="text"
              value={form.issuer}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, issuer: e.target.value }))
              }
              className={inputClass}
              placeholder="Amazon Web Services"
              required
            />
          </div>
        </div>
        <SubmitRow
          saving={saving}
          editingId={editingId}
          onCancel={resetForm}
        />
      </form>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[#eef2f7]">
        <TableWrap colSpan={4} loading={loading} empty={items.length === 0}>
          <thead>
            <tr className="border-b border-[#eef2f7] bg-[#f8fbff] text-xs uppercase tracking-wide text-[#9aa7b8]">
              <th className={thClass}>Title</th>
              <th className={thClass}>Issuer</th>
              <th className={thClass}>Year</th>
              <th className={`${thClass} text-right`}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr
                key={item._id}
                className="border-b border-[#eef2f7] last:border-0"
              >
                <td className="px-6 py-4 font-semibold text-[#1d2433]">
                  {item.title}
                </td>
                <td className="px-6 py-4 text-[#5d6d7d]">{item.issuer}</td>
                <td className="px-6 py-4 text-[#5d6d7d]">{item.year}</td>
                <td className="px-6 py-4">
                  <ActionButtons
                    onEdit={() => startEdit(item)}
                    onDelete={() => handleDelete(item._id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </div>
    </SectionShell>
  );
}

export default function AdminExperience() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-[#1d2433]">
          Manage Experience
        </h2>
        <p className="mt-1 text-sm text-[#5d6d7d]">
          Control the work experience, education and certifications shown on
          the experience page.
        </p>
      </div>

      <WorkSection />
      <EducationSection />
      <CertificationSection />
    </div>
  );
}