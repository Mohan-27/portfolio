import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

const emptyForm = {
  title: "",
  category: "",
  description: "",
  technologies: "",
  image_url: "",
  github_url: "",
  demo_url: "",
  display_order: 0,
  is_published: true,
};

export default function AILabManager() {
  const token = localStorage.getItem("admin_token");

  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadItems();
  }, []);

  // =========================
  // LOAD AI LAB
  // =========================

  const loadItems = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/ai-lab/admin`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to load AI Lab");
      }

      setItems(data);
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
      [name]: type === "checkbox" ? checked : value,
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
        ? `${API_URL}/api/ai-lab/${editingId}`
        : `${API_URL}/api/ai-lab/`;

      const method = editingId ? "PUT" : "POST";

      const payload = {
        ...form,
        display_order: Number(form.display_order),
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
        throw new Error(data.detail || "Failed to save AI Lab item");
      }

      setSuccess(
        editingId
          ? "AI Lab item updated successfully."
          : "AI Lab item added successfully."
      );

      setForm(emptyForm);
      setEditingId(null);

      await loadItems();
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
      title: item.title || "",
      category: item.category || "",
      description: item.description || "",
      technologies: item.technologies || "",
      image_url: item.image_url || "",
      github_url: item.github_url || "",
      demo_url: item.demo_url || "",
      display_order: item.display_order || 0,
      is_published: item.is_published ?? true,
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
      "Are you sure you want to delete this AI Lab item?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      const response = await fetch(`${API_URL}/api/ai-lab/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to delete AI Lab item");
      }

      setSuccess("AI Lab item deleted successfully.");

      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }

      await loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  // =========================
  // CANCEL
  // =========================

  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setSuccess("");
  };

  return (
    <div className="max-w-7xl mx-auto">

      {/* HEADER */}

      <div className="mb-8">
        <p className="text-cyan-400 text-sm mb-2">
          EXPERIMENTS & INNOVATION
        </p>

        <h1 className="text-3xl font-bold">
          AI Lab Management
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your AI experiments, research ideas and
          experimental projects.
        </p>
      </div>

      {/* ALERTS */}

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

      {/* FORM */}

      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8 mb-10">

        <div className="flex items-center justify-between mb-8">

          <div>
            <h2 className="text-xl font-semibold">
              {editingId
                ? "Edit AI Lab Item"
                : "Add AI Lab Item"}
            </h2>

            <p className="text-gray-600 text-sm mt-1">
              Add an experiment, research concept or AI tool.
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

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* TITLE + CATEGORY */}

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="admin-label">
                Title *
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. AI Image Analyzer"
                required
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">
                Category
              </label>

              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Computer Vision"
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
              placeholder="Explain what this AI experiment does..."
              className="admin-input resize-none"
            />
          </div>

          {/* TECHNOLOGIES */}

          <div>
            <label className="admin-label">
              Technologies
            </label>

            <input
              type="text"
              name="technologies"
              value={form.technologies}
              onChange={handleChange}
              placeholder="Python, OpenCV, TensorFlow, FastAPI"
              className="admin-input"
            />

            <p className="text-xs text-gray-600 mt-2">
              Separate technologies using commas.
            </p>
          </div>

          {/* IMAGE URL */}

          <div>
            <label className="admin-label">
              Image URL
            </label>

            <input
              type="url"
              name="image_url"
              value={form.image_url}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="admin-input"
            />

            {form.image_url && (
              <div className="mt-4">

                <p className="text-xs text-gray-600 mb-3">
                  Preview
                </p>

                <img
                  src={form.image_url}
                  alt="AI Lab preview"
                  className="w-full max-w-md h-52 object-cover rounded-xl border border-zinc-800"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

              </div>
            )}
          </div>

          {/* LINKS */}

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="admin-label">
                GitHub URL
              </label>

              <input
                type="url"
                name="github_url"
                value={form.github_url}
                onChange={handleChange}
                placeholder="https://github.com/..."
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">
                Demo URL
              </label>

              <input
                type="url"
                name="demo_url"
                value={form.demo_url}
                onChange={handleChange}
                placeholder="https://..."
                className="admin-input"
              />
            </div>

          </div>

          {/* DISPLAY ORDER */}

          <div className="grid md:grid-cols-2 gap-5">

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
              Show this item on my portfolio
            </span>

          </label>

          {/* BUTTON */}

          <div className="pt-5 border-t border-zinc-800">

            <button
              type="submit"
              disabled={saving}
              className="bg-cyan-400 text-black font-semibold px-7 py-3 rounded-lg hover:bg-cyan-300 transition disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : editingId
                ? "Update AI Lab"
                : "Add AI Lab"}
            </button>

          </div>

        </form>
      </div>

      {/* AI LAB LIST */}

      <div>

        <div className="mb-5">

          <h2 className="text-xl font-semibold">
            AI Lab Items
          </h2>

          <p className="text-gray-600 text-sm mt-1">
            {items.length} item
            {items.length !== 1 ? "s" : ""}
          </p>

        </div>

        {loading ? (
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-10 text-center">
            <p className="text-gray-500">
              Loading AI Lab...
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-10 text-center">
            <p className="text-gray-500">
              No AI Lab items found.
            </p>

            <p className="text-gray-700 text-sm mt-2">
              Add your first AI experiment above.
            </p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-5">

            {items.map((item) => (

              <div
                key={item.id}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition"
              >

                {/* IMAGE */}

                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-52 object-cover"
                  />
                ) : (
                  <div className="w-full h-52 bg-zinc-900 flex items-center justify-center">
                    <span className="text-gray-700">
                      AI LAB
                    </span>
                  </div>
                )}

                {/* CONTENT */}

                <div className="p-6">

                  <div className="flex items-start justify-between gap-4">

                    <div>

                      {item.category && (
                        <p className="text-cyan-400 text-xs mb-2">
                          {item.category}
                        </p>
                      )}

                      <h3 className="text-xl font-semibold">
                        {item.title}
                      </h3>

                    </div>

                    <span
                      className={`text-xs px-3 py-1 rounded-full whitespace-nowrap ${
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

                  {item.description && (
                    <p className="text-gray-500 text-sm mt-4 line-clamp-3">
                      {item.description}
                    </p>
                  )}

                  {/* TECHNOLOGIES */}

                  {item.technologies && (
                    <div className="flex flex-wrap gap-2 mt-5">

                      {item.technologies
                        .split(",")
                        .map((technology, index) => (
                          <span
                            key={index}
                            className="text-xs px-2.5 py-1 bg-zinc-900 border border-zinc-800 rounded-md text-gray-500"
                          >
                            {technology.trim()}
                          </span>
                        ))}

                    </div>
                  )}

                  {/* LINKS */}

                  <div className="flex gap-4 mt-5">

                    {item.github_url && (
                      <a
                        href={item.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-gray-500 hover:text-cyan-400 transition"
                      >
                        GitHub ↗
                      </a>
                    )}

                    {item.demo_url && (
                      <a
                        href={item.demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-gray-500 hover:text-cyan-400 transition"
                      >
                        Demo ↗
                      </a>
                    )}

                  </div>

                  {/* ACTIONS */}

                  <div className="flex gap-3 mt-6 pt-5 border-t border-zinc-800">

                    <button
                      onClick={() => handleEdit(item)}
                      className="flex-1 border border-zinc-700 text-gray-400 py-2.5 rounded-lg text-sm hover:border-cyan-400/40 hover:text-cyan-400 transition"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="flex-1 border border-red-500/20 text-red-400 py-2.5 rounded-lg text-sm hover:bg-red-500/10 transition"
                    >
                      Delete
                    </button>

                  </div>

                </div>
              </div>

            ))}

          </div>
        )}

      </div>

      {/* LOCAL STYLES */}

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