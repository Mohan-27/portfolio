import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

const emptyForm = {
  title: "",
  category: "",
  description: "",
  technologies: "",
  status: "In Development",
  github_url: "",
  demo_url: "",
  image_url: "",
  featured: false,
  display_order: 0,
  is_published: true,
};

export default function ProjectManager() {
  const token = localStorage.getItem("admin_token");

  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadProjects();
  }, []);

  // =========================
  // LOAD PROJECTS
  // =========================

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/projects/admin`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to load projects");
      }

      setProjects(data);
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
  // IMAGE UPLOAD
  // =========================

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setUploading(true);
    setError("");
    setSuccess("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        `${API_URL}/api/uploads/project-image`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Image upload failed");
      }

      setForm((prev) => ({
        ...prev,
        image_url: data.image_url,
      }));

      setSuccess("Project image uploaded successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  // =========================
  // SUBMIT PROJECT
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const url = editingId
        ? `${API_URL}/api/projects/${editingId}`
        : `${API_URL}/api/projects/`;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          display_order: Number(form.display_order),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to save project");
      }

      if (editingId) {
        setSuccess("Project updated successfully.");
      } else {
        setSuccess("Project added successfully.");
      }

      setForm(emptyForm);
      setEditingId(null);

      await loadProjects();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // EDIT PROJECT
  // =========================

  const handleEdit = (project) => {
    setEditingId(project.id);

    setForm({
      title: project.title || "",
      category: project.category || "",
      description: project.description || "",
      technologies: project.technologies || "",
      status: project.status || "In Development",
      github_url: project.github_url || "",
      demo_url: project.demo_url || "",
      image_url: project.image_url || "",
      featured: project.featured || false,
      display_order: project.display_order || 0,
      is_published: project.is_published ?? true,
    });

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // DELETE PROJECT
  // =========================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/api/projects/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to delete project");
      }

      setSuccess("Project deleted successfully.");

      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }

      await loadProjects();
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

      {/* =========================
          PAGE HEADER
      ========================= */}

      <div className="mb-8">
        <p className="text-cyan-400 text-sm mb-2">
          PORTFOLIO CONTENT
        </p>

        <h1 className="text-3xl font-bold">
          {editingId ? "Edit Project" : "Project Management"}
        </h1>

        <p className="text-gray-500 mt-2">
          Add, edit, delete and manage your portfolio projects.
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
          PROJECT FORM
      ========================= */}

      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8 mb-10">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-semibold">
              {editingId ? "Update Project" : "Add New Project"}
            </h2>

            <p className="text-gray-600 text-sm mt-1">
              Enter the project details below.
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
              <label className="block text-sm text-gray-400 mb-2">
                Project Title *
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. SpaceGuard AI"
                required
                className="admin-input"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Category *
              </label>

              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="e.g. AI / Space Technology"
                required
                className="admin-input"
              />
            </div>

          </div>

          {/* DESCRIPTION */}

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe your project..."
              rows="5"
              className="admin-input resize-none"
            />
          </div>

          {/* TECHNOLOGIES */}

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Technologies
            </label>

            <input
              type="text"
              name="technologies"
              value={form.technologies}
              onChange={handleChange}
              placeholder="Python, FastAPI, React, PostgreSQL"
              className="admin-input"
            />

            <p className="text-xs text-gray-600 mt-2">
              Separate technologies using commas.
            </p>
          </div>

          {/* STATUS */}

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="admin-input"
              >
                <option value="In Development">
                  In Development
                </option>

                <option value="Completed">
                  Completed
                </option>

                <option value="Coming Soon">
                  Coming Soon
                </option>

                <option value="On Hold">
                  On Hold
                </option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">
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

          {/* GITHUB + DEMO */}

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="block text-sm text-gray-400 mb-2">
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
              <label className="block text-sm text-gray-400 mb-2">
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

          {/* IMAGE UPLOAD */}

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Project Image
            </label>

            <div className="border border-dashed border-zinc-700 rounded-xl p-6 hover:border-cyan-400/40 transition">

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageUpload}
                className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-lg file:border-0
                file:bg-cyan-400 file:text-black
                file:font-semibold
                hover:file:bg-cyan-300"
              />

              <p className="text-xs text-gray-600 mt-3">
                JPG, PNG or WEBP • Maximum 5 MB
              </p>

              {uploading && (
                <p className="text-cyan-400 text-sm mt-4">
                  Uploading image...
                </p>
              )}

              {form.image_url && (
                <div className="mt-5">

                  <p className="text-xs text-gray-500 mb-3">
                    Image Preview
                  </p>

                  <img
                    src={`${API_URL}${form.image_url}`}
                    alt="Project preview"
                    className="w-full max-w-md h-52 object-cover rounded-xl border border-zinc-800"
                  />

                </div>
              )}

            </div>
          </div>

          {/* OPTIONS */}

          <div className="flex flex-col sm:flex-row gap-5">

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
                className="w-4 h-4 accent-cyan-400"
              />

              <span className="text-sm text-gray-400">
                Featured Project
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="is_published"
                checked={form.is_published}
                onChange={handleChange}
                className="w-4 h-4 accent-cyan-400"
              />

              <span className="text-sm text-gray-400">
                Published
              </span>
            </label>

          </div>

          {/* SUBMIT */}

          <div className="pt-4">

            <button
              type="submit"
              disabled={saving || uploading}
              className="bg-cyan-400 text-black font-semibold px-6 py-3 rounded-lg hover:bg-cyan-300 transition disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : editingId
                ? "Update Project"
                : "Add Project"}
            </button>

          </div>

        </form>
      </div>

      {/* =========================
          PROJECT LIST
      ========================= */}

      <div>

        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-semibold">
              Your Projects
            </h2>

            <p className="text-gray-600 text-sm mt-1">
              {projects.length} project
              {projects.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-10 text-center">
            <p className="text-gray-500">
              Loading projects...
            </p>
          </div>
        ) : projects.length === 0 ? (
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-10 text-center">
            <p className="text-gray-500">
              No projects found.
            </p>

            <p className="text-gray-700 text-sm mt-2">
              Add your first project using the form above.
            </p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-5">

            {projects.map((project) => (

              <div
                key={project.id}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition"
              >

                {/* IMAGE */}

                {project.image_url ? (
                  <img
                    src={`${API_URL}${project.image_url}`}
                    alt={project.title}
                    className="w-full h-52 object-cover"
                  />
                ) : (
                  <div className="w-full h-52 bg-zinc-900 flex items-center justify-center">
                    <span className="text-gray-700">
                      No Project Image
                    </span>
                  </div>
                )}

                {/* CONTENT */}

                <div className="p-6">

                  <div className="flex items-start justify-between gap-4">

                    <div>
                      <p className="text-cyan-400 text-xs mb-2">
                        {project.category}
                      </p>

                      <h3 className="text-xl font-semibold">
                        {project.title}
                      </h3>
                    </div>

                    <span
                      className={`text-xs px-3 py-1 rounded-full whitespace-nowrap ${
                        project.is_published
                          ? "bg-green-400/10 text-green-400"
                          : "bg-gray-400/10 text-gray-500"
                      }`}
                    >
                      {project.is_published
                        ? "Published"
                        : "Hidden"}
                    </span>

                  </div>

                  {project.description && (
                    <p className="text-gray-500 text-sm mt-4 line-clamp-3">
                      {project.description}
                    </p>
                  )}

                  {/* TECHNOLOGIES */}

                  {project.technologies && (
                    <div className="flex flex-wrap gap-2 mt-5">

                      {project.technologies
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

                  {/* META */}

                  <div className="flex flex-wrap gap-3 mt-5">

                    <span className="text-xs text-gray-600">
                      Status:{" "}
                      <span className="text-gray-400">
                        {project.status}
                      </span>
                    </span>

                    <span className="text-xs text-gray-600">
                      Order:{" "}
                      <span className="text-gray-400">
                        {project.display_order}
                      </span>
                    </span>

                    {project.featured && (
                      <span className="text-xs text-cyan-400">
                        ★ Featured
                      </span>
                    )}

                  </div>

                  {/* ACTIONS */}

                  <div className="flex gap-3 mt-6 pt-5 border-t border-zinc-800">

                    <button
                      onClick={() => handleEdit(project)}
                      className="flex-1 border border-zinc-700 text-gray-400 py-2.5 rounded-lg text-sm hover:border-cyan-400/40 hover:text-cyan-400 transition"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(project.id)}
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

      {/* =========================
          LOCAL STYLES
      ========================= */}

      <style>{`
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

        select.admin-input option {
          background: #18181b;
          color: white;
        }
      `}</style>

    </div>
  );
}