import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

const emptySkill = {
  name: "",
  category: "",
  level: "Intermediate",
  icon: "",
  display_order: 0,
  is_published: true,
};

export default function SkillManager() {
  const token = localStorage.getItem("admin_token");

  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState(emptySkill);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/skills/admin`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to load skills");
      }

      const data = await response.json();
      setSkills(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const url = editingId
        ? `${API_URL}/api/skills/${editingId}`
        : `${API_URL}/api/skills/`;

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
        throw new Error(data.detail || "Failed to save skill");
      }

      await fetchSkills();

      setForm(emptySkill);
      setEditingId(null);

      setSuccess(
        editingId
          ? "Skill updated successfully."
          : "Skill added successfully."
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (skill) => {
    setEditingId(skill.id);

    setForm({
      name: skill.name || "",
      category: skill.category || "",
      level: skill.level || "Intermediate",
      icon: skill.icon || "",
      display_order: skill.display_order || 0,
      is_published: skill.is_published ?? true,
    });

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this skill?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      const response = await fetch(`${API_URL}/api/skills/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to delete skill");
      }

      await fetchSkills();

      setSuccess("Skill deleted successfully.");
    } catch (err) {
      setError(err.message);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptySkill);
    setError("");
    setSuccess("");
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <p className="text-cyan-400 text-sm mb-2">
          PORTFOLIO CONTENT
        </p>

        <h1 className="text-3xl font-bold">
          {editingId ? "Edit Skill" : "Skills"}
        </h1>

        <p className="text-gray-500 mt-2">
          Manage the technical skills displayed on your portfolio.
        </p>
      </div>

      {/* Messages */}
      {error && (
        <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-4">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-6 bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 rounded-xl p-4">
          {success}
        </div>
      )}

      {/* Skill Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8"
      >
        <div className="flex items-center justify-between mb-7">
          <div>
            <h2 className="text-xl font-semibold">
              {editingId ? "Update Skill" : "Add New Skill"}
            </h2>

            <p className="text-gray-600 text-sm mt-1">
              Changes are saved directly to your database.
            </p>
          </div>

          <span className="text-xs text-gray-600 border border-zinc-800 px-3 py-2 rounded-lg">
            PostgreSQL
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Name */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Skill Name
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Python"
              required
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 outline-none focus:border-cyan-400 transition"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Category
            </label>

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 outline-none focus:border-cyan-400 transition"
            >
              <option value="">Select category</option>
              <option value="Programming">Programming</option>
              <option value="AI / ML">AI / ML</option>
              <option value="Web Development">Web Development</option>
              <option value="Database">Database</option>
              <option value="Tools">Tools</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Level */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Skill Level
            </label>

            <select
              name="level"
              value={form.level}
              onChange={handleChange}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 outline-none focus:border-cyan-400 transition"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>
          </div>

          {/* Icon */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Icon
            </label>

            <input
              name="icon"
              value={form.icon}
              onChange={handleChange}
              placeholder="python / react / database"
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 outline-none focus:border-cyan-400 transition"
            />

            <p className="text-xs text-gray-600 mt-2">
              Optional. We can connect this to your portfolio icons later.
            </p>
          </div>
        </div>

        {/* Display order */}
        <div className="mt-6 max-w-xs">
          <label className="block text-sm text-gray-400 mb-2">
            Display Order
          </label>

          <input
            type="number"
            name="display_order"
            value={form.display_order}
            onChange={handleChange}
            min="0"
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 outline-none focus:border-cyan-400 transition"
          />
        </div>

        {/* Published */}
        <div className="mt-6">
          <label className="flex items-center gap-3 text-sm text-gray-300">
            <input
              type="checkbox"
              name="is_published"
              checked={form.is_published}
              onChange={handleChange}
              className="accent-cyan-400"
            />

            Show this skill on my portfolio
          </label>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">
          <button
            type="submit"
            disabled={saving}
            className="bg-cyan-400 text-black font-semibold px-6 py-3 rounded-lg hover:bg-cyan-300 transition disabled:opacity-50"
          >
            {saving
              ? "Saving..."
              : editingId
              ? "Save Changes"
              : "Add Skill"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="border border-zinc-700 px-6 py-3 rounded-lg hover:border-white transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Skills List */}
      <section className="mt-10">

        <div className="flex justify-between items-end mb-5">
          <div>
            <h2 className="text-2xl font-bold">
              Your Skills
            </h2>

            <p className="text-gray-600 text-sm mt-1">
              {skills.length} skill
              {skills.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {loading ? (
          <p className="text-gray-500">
            Loading skills...
          </p>
        ) : skills.length === 0 ? (
          <div className="border border-dashed border-zinc-800 rounded-2xl p-10 text-center">
            <p className="text-gray-500">
              No skills added yet.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 hover:border-zinc-700 transition"
              >
                <div className="flex justify-between items-start gap-4">

                  <div>
                    <h3 className="font-semibold text-lg">
                      {skill.name}
                    </h3>

                    <p className="text-cyan-400 text-xs mt-1">
                      {skill.category || "Uncategorized"}
                    </p>
                  </div>

                  <span
                    className={`text-xs px-2 py-1 rounded-md ${
                      skill.is_published
                        ? "bg-cyan-400/10 text-cyan-400"
                        : "bg-zinc-800 text-gray-500"
                    }`}
                  >
                    {skill.is_published
                      ? "Published"
                      : "Hidden"}
                  </span>
                </div>

                <div className="mt-5">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-gray-500">
                      Level
                    </span>

                    <span className="text-gray-300">
                      {skill.level || "Not set"}
                    </span>
                  </div>

                  <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-400 rounded-full"
                      style={{
                        width:
                          skill.level === "Expert"
                            ? "100%"
                            : skill.level === "Advanced"
                            ? "80%"
                            : skill.level === "Intermediate"
                            ? "60%"
                            : "35%",
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between mt-5 pt-4 border-t border-zinc-800">
                  <span className="text-xs text-gray-600">
                    Order: {skill.display_order}
                  </span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(skill)}
                      className="px-3 py-1.5 text-xs border border-zinc-700 rounded-md hover:border-cyan-400 hover:text-cyan-400 transition"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(skill.id)}
                      className="px-3 py-1.5 text-xs border border-zinc-700 rounded-md hover:border-red-400 hover:text-red-400 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}