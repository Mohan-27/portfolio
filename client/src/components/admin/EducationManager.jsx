import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

const emptyForm = {
  institution: "",
  degree: "",
  field_of_study: "",
  start_year: "",
  end_year: "",
  description: "",
  display_order: 0,
  is_published: true,
};

export default function EducationManager() {
  const token = localStorage.getItem("admin_token");

  const [education, setEducation] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadEducation();
  }, []);

  // =========================
  // LOAD EDUCATION
  // =========================

  const loadEducation = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/education/admin`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to load education"
        );
      }

      setEducation(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // HANDLE INPUT
  // =========================

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  // =========================
  // CREATE / UPDATE
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const url = editingId
        ? `${API_URL}/api/education/${editingId}`
        : `${API_URL}/api/education/`;

      const method = editingId
        ? "PUT"
        : "POST";

      const payload = {
        ...form,
        start_year: form.start_year
          ? Number(form.start_year)
          : null,
        end_year: form.end_year
          ? Number(form.end_year)
          : null,
        display_order: Number(
          form.display_order
        ),
      };

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to save education"
        );
      }

      setSuccess(
        editingId
          ? "Education updated successfully."
          : "Education added successfully."
      );

      setForm(emptyForm);
      setEditingId(null);

      await loadEducation();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // EDIT
  // =========================

  const handleEdit = (item) => {
    setEditingId(item.id);

    setForm({
      institution: item.institution || "",
      degree: item.degree || "",
      field_of_study:
        item.field_of_study || "",
      start_year:
        item.start_year || "",
      end_year:
        item.end_year || "",
      description:
        item.description || "",
      display_order:
        item.display_order || 0,
      is_published:
        item.is_published ?? true,
    });

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // DELETE
  // =========================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this education record?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/api/education/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to delete education"
        );
      }

      setSuccess(
        "Education deleted successfully."
      );

      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }

      await loadEducation();
    } catch (err) {
      setError(err.message);
    }
  };

  // =========================
  // CANCEL EDIT
  // =========================

  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setSuccess("");
  };

  return (
    <div className="max-w-6xl mx-auto">

      {/* =========================
          HEADER
      ========================= */}

      <div className="mb-8">
        <p className="text-cyan-400 text-sm mb-2">
          ACADEMIC BACKGROUND
        </p>

        <h1 className="text-3xl font-bold">
          Education Management
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your degrees, institutions and
          academic history.
        </p>
      </div>

      {/* =========================
          ALERTS
      ========================= */}

      {error && (
        <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl px-5 py-4">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-6 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl px-5 py-4">
          {success}
        </div>
      )}

      {/* =========================
          FORM
      ========================= */}

      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8 mb-10">

        <div className="flex items-center justify-between mb-8">

          <div>
            <h2 className="text-xl font-semibold">
              {editingId
                ? "Edit Education"
                : "Add Education"}
            </h2>

            <p className="text-gray-600 text-sm mt-1">
              Add your academic qualification.
            </p>
          </div>

          {editingId && (
            <button
              type="button"
              onClick={handleCancel}
              className="text-sm text-gray-500 hover:text-white transition"
            >
              Cancel Edit
            </button>
          )}

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* INSTITUTION + DEGREE */}

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="admin-label">
                Institution *
              </label>

              <input
                type="text"
                name="institution"
                value={form.institution}
                onChange={handleChange}
                placeholder="VEMU Institute of Technology"
                required
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">
                Degree *
              </label>

              <input
                type="text"
                name="degree"
                value={form.degree}
                onChange={handleChange}
                placeholder="B.Tech"
                required
                className="admin-input"
              />
            </div>

          </div>

          {/* FIELD */}

          <div>
            <label className="admin-label">
              Field of Study
            </label>

            <input
              type="text"
              name="field_of_study"
              value={form.field_of_study}
              onChange={handleChange}
              placeholder="Artificial Intelligence & Machine Learning"
              className="admin-input"
            />
          </div>

          {/* YEARS */}

          <div className="grid md:grid-cols-3 gap-5">

            <div>
              <label className="admin-label">
                Start Year
              </label>

              <input
                type="number"
                name="start_year"
                value={form.start_year}
                onChange={handleChange}
                placeholder="2023"
                min="1900"
                max="2100"
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">
                End Year
              </label>

              <input
                type="number"
                name="end_year"
                value={form.end_year}
                onChange={handleChange}
                placeholder="2027"
                min="1900"
                max="2100"
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">
                Display Order
              </label>

              <input
                type="number"
                name="display_order"
                value={form.display_order}
                onChange={handleChange}
                min="0"
                className="admin-input"
              />
            </div>

          </div>

          {/* DESCRIPTION */}

          <div>
            <label className="admin-label">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="5"
              placeholder="Describe your education, achievements, specialization, etc."
              className="admin-input resize-none"
            />
          </div>

          {/* PUBLISHED */}

          <label className="flex items-center gap-3 cursor-pointer">

            <input
              type="checkbox"
              name="is_published"
              checked={form.is_published}
              onChange={handleChange}
              className="w-4 h-4 accent-cyan-400"
            />

            <span className="text-sm text-gray-400">
              Show this education on my portfolio
            </span>

          </label>

          {/* SAVE */}

          <div className="pt-5 border-t border-zinc-800">

            <button
              type="submit"
              disabled={saving}
              className="bg-cyan-400 text-black font-semibold px-7 py-3 rounded-lg hover:bg-cyan-300 transition disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : editingId
                ? "Update Education"
                : "Add Education"}
            </button>

          </div>

        </form>
      </div>

      {/* =========================
          EDUCATION LIST
      ========================= */}

      <div>

        <div className="flex items-center justify-between mb-5">

          <div>
            <h2 className="text-xl font-semibold">
              Education History
            </h2>

            <p className="text-gray-600 text-sm mt-1">
              {education.length} record
              {education.length !== 1
                ? "s"
                : ""}
            </p>
          </div>

        </div>

        {loading ? (
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-10 text-center">
            <p className="text-gray-500">
              Loading education...
            </p>
          </div>
        ) : education.length === 0 ? (
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-10 text-center">
            <p className="text-gray-500">
              No education records found.
            </p>

            <p className="text-gray-700 text-sm mt-2">
              Add your first qualification above.
            </p>
          </div>
        ) : (
          <div className="space-y-4">

            {education.map((item) => (

              <div
                key={item.id}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition"
              >

                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">

                  {/* LEFT */}

                  <div className="flex gap-4">

                    <div className="w-12 h-12 shrink-0 rounded-xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center text-xl">
                      ◆
                    </div>

                    <div>

                      <p className="text-cyan-400 text-xs mb-1">
                        {item.start_year || "----"}
                        {" — "}
                        {item.end_year || "Present"}
                      </p>

                      <h3 className="text-lg font-semibold">
                        {item.degree}
                      </h3>

                      <p className="text-gray-400 mt-1">
                        {item.institution}
                      </p>

                      {item.field_of_study && (
                        <p className="text-gray-600 text-sm mt-1">
                          {item.field_of_study}
                        </p>
                      )}

                      {item.description && (
                        <p className="text-gray-500 text-sm mt-4 max-w-3xl">
                          {item.description}
                        </p>
                      )}

                    </div>

                  </div>

                  {/* RIGHT */}

                  <div className="flex items-center gap-3">

                    <span
                      className={`text-xs px-3 py-1 rounded-full ${
                        item.is_published
                          ? "bg-green-400/10 text-green-400"
                          : "bg-gray-400/10 text-gray-500"
                      }`}
                    >
                      {item.is_published
                        ? "Published"
                        : "Hidden"}
                    </span>

                  </div>

                </div>

                {/* ACTIONS */}

                <div className="flex gap-3 mt-6 pt-5 border-t border-zinc-800">

                  <button
                    onClick={() =>
                      handleEdit(item)
                    }
                    className="border border-zinc-700 text-gray-400 px-5 py-2 rounded-lg text-sm hover:border-cyan-400/40 hover:text-cyan-400 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(item.id)
                    }
                    className="border border-red-500/20 text-red-400 px-5 py-2 rounded-lg text-sm hover:bg-red-500/10 transition"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

      {/* =========================
          LOCAL STYLES
      ========================= */}

      <style>{`
        .admin-label {
          display: block;
          font-size: 0.875rem;
          color: #a1a1aa;
          margin-bottom: 0.5rem;
        }

        .admin-input {
          width: 100%;
          background: #18181b;
          border: 1px solid #27272a;
          border-radius: 0.5rem;
          padding: 0.75rem 1rem;
          color: white;
          outline: none;
          transition: border-color 0.2s;
        }

        .admin-input::placeholder {
          color: #52525b;
        }

        .admin-input:focus {
          border-color: #22d3ee;
        }
      `}</style>

    </div>
  );
}