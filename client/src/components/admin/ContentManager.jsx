import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

const emptyForm = {
  platform: "",
  username: "",
  description: "",
  profile_image_url: "",
  profile_url: "",
  display_order: 0,
  is_published: true,
};

export default function ContentManager() {
  const token = localStorage.getItem("admin_token");

  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadContent();
  }, []);

  // =========================
  // LOAD CONTENT
  // =========================

  const loadContent = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/content/admin`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to load content");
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
        ? `${API_URL}/api/content/${editingId}`
        : `${API_URL}/api/content/`;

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
        throw new Error(data.detail || "Failed to save content");
      }

      setSuccess(
        editingId
          ? "Content updated successfully."
          : "Content added successfully."
      );

      setForm(emptyForm);
      setEditingId(null);

      await loadContent();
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
      platform: item.platform || "",
      username: item.username || "",
      description: item.description || "",
      profile_image_url: item.profile_image_url || "",
      profile_url: item.profile_url || "",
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
      "Are you sure you want to delete this content item?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      const response = await fetch(`${API_URL}/api/content/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to delete content");
      }

      setSuccess("Content deleted successfully.");

      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }

      await loadContent();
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
    <div className="max-w-7xl mx-auto">

      {/* HEADER */}

      <div className="mb-8">
        <p className="text-cyan-400 text-sm mb-2">
          CONTENT CREATOR
        </p>

        <h1 className="text-3xl font-bold">
          Content Management
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your social media profiles and content creator
          platforms.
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
                ? "Edit Content"
                : "Add Content Platform"}
            </h2>

            <p className="text-gray-600 text-sm mt-1">
              Add Instagram, YouTube, LinkedIn or other
              platforms.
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

          {/* PLATFORM + USERNAME */}

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="admin-label">
                Platform *
              </label>

              <input
                type="text"
                name="platform"
                value={form.platform}
                onChange={handleChange}
                placeholder="Instagram"
                required
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">
                Username
              </label>

              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="@mohan_official19"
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
              rows="4"
              placeholder="AI/ML, Python, Deep Learning, Computer Vision..."
              className="admin-input resize-none"
            />
          </div>

          {/* PROFILE URL */}

          <div>
            <label className="admin-label">
              Profile URL
            </label>

            <input
              type="url"
              name="profile_url"
              value={form.profile_url}
              onChange={handleChange}
              placeholder="https://www.instagram.com/..."
              className="admin-input"
            />
          </div>

          {/* IMAGE URL */}

          <div>
            <label className="admin-label">
              Profile Image URL
            </label>

            <input
              type="url"
              name="profile_image_url"
              value={form.profile_image_url}
              onChange={handleChange}
              placeholder="https://example.com/profile.jpg"
              className="admin-input"
            />

            {form.profile_image_url && (
              <div className="mt-4">
                <p className="text-xs text-gray-600 mb-3">
                  Image Preview
                </p>

                <img
                  src={form.profile_image_url}
                  alt="Profile preview"
                  className="w-24 h-24 rounded-full object-cover border border-zinc-800"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}
          </div>

          {/* DISPLAY ORDER */}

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
              Show this platform on my portfolio
            </span>

          </label>

          {/* SUBMIT */}

          <div className="pt-5 border-t border-zinc-800">

            <button
              type="submit"
              disabled={saving}
              className="bg-cyan-400 text-black font-semibold px-7 py-3 rounded-lg hover:bg-cyan-300 transition disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : editingId
                ? "Update Content"
                : "Add Content"}
            </button>

          </div>

        </form>
      </div>

      {/* CONTENT LIST */}

      <div>

        <div className="mb-5">
          <h2 className="text-xl font-semibold">
            Your Platforms
          </h2>

          <p className="text-gray-600 text-sm mt-1">
            {items.length} platform
            {items.length !== 1 ? "s" : ""}
          </p>
        </div>

        {loading ? (
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-10 text-center">
            <p className="text-gray-500">
              Loading content...
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-10 text-center">
            <p className="text-gray-500">
              No content platforms found.
            </p>

            <p className="text-gray-700 text-sm mt-2">
              Add your first platform above.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">

            {items.map((item) => (

              <div
                key={item.id}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition"
              >

                <div className="flex items-start gap-5">

                  {/* IMAGE */}

                  {item.profile_image_url ? (
                    <img
                      src={item.profile_image_url}
                      alt={item.username || item.platform}
                      className="w-16 h-16 rounded-full object-cover border border-zinc-800"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-400">
                      ◎
                    </div>
                  )}

                  {/* INFO */}

                  <div className="flex-1 min-w-0">

                    <div className="flex items-start justify-between gap-3">

                      <div>
                        <p className="text-cyan-400 text-xs mb-1">
                          {item.platform}
                        </p>

                        <h3 className="text-lg font-semibold">
                          {item.username || "No username"}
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
                      <p className="text-gray-500 text-sm mt-3">
                        {item.description}
                      </p>
                    )}

                    {item.profile_url && (
                      <a
                        href={item.profile_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-xs text-gray-500 hover:text-cyan-400 mt-4 transition"
                      >
                        Visit Profile ↗
                      </a>
                    )}

                  </div>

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

            ))}

          </div>
        )}

      </div>

      {/* INPUT STYLES */}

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