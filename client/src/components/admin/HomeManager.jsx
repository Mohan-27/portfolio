import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

export default function HomeManager() {
  const [form, setForm] = useState({
    availability_text: "",
    primary_button_text: "",
    primary_button_link: "",
    secondary_button_text: "",
    secondary_button_link: "",
    technologies: "",
    hero_labels: "",
    hero_badge: "",
    page_title: "",
    page_description: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // --------------------------------
  // LOAD HOME SETTINGS
  // --------------------------------

  useEffect(() => {
    loadHomeSettings();
  }, []);

  const loadHomeSettings = async () => {
    try {
      const token = localStorage.getItem("admin_token");

      const response = await fetch(`${API_URL}/api/home/admin`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to load Home settings");
      }

      const data = await response.json();

      setForm({
        availability_text: data.availability_text || "",
        primary_button_text: data.primary_button_text || "",
        primary_button_link: data.primary_button_link || "",
        secondary_button_text: data.secondary_button_text || "",
        secondary_button_link: data.secondary_button_link || "",
        technologies: data.technologies || "",
        hero_labels: data.hero_labels || "",
        hero_badge: data.hero_badge || "",
        page_title: data.page_title || "",
        page_description: data.page_description || "",
      });
    } catch (error) {
      console.error("Failed to load Home settings:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------
  // HANDLE INPUT
  // --------------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
    setError("");
  };

  // --------------------------------
  // SAVE HOME SETTINGS
  // --------------------------------

  const handleSave = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("admin_token");

      if (!token) {
        throw new Error("Admin authentication token not found.");
      }

      const response = await fetch(`${API_URL}/api/home/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to save Home settings"
        );
      }

      setForm({
        availability_text: data.availability_text || "",
        primary_button_text: data.primary_button_text || "",
        primary_button_link: data.primary_button_link || "",
        secondary_button_text: data.secondary_button_text || "",
        secondary_button_link: data.secondary_button_link || "",
        technologies: data.technologies || "",
        hero_labels: data.hero_labels || "",
        hero_badge: data.hero_badge || "",
        page_title: data.page_title || "",
        page_description: data.page_description || "",
      });

      setMessage("Home settings saved successfully.");
    } catch (error) {
      console.error("Failed to save Home settings:", error);
      setError(error.message);
    } finally {
      setSaving(false);
    }
  };

  // --------------------------------
  // LOADING
  // --------------------------------

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm text-gray-500">
          Loading Home settings...
        </p>
      </div>
    );
  }

  // --------------------------------
  // UI
  // --------------------------------

  return (
    <div className="mx-auto max-w-5xl">

      {/* ================================
          HEADER
      ================================= */}

      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Home
        </p>

        <h2 className="mt-2 text-3xl font-bold tracking-tight">
          Hero Section
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
          Manage the content displayed on your portfolio homepage.
          Your name, professional title, and About information are
          managed separately from the Profile section.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">

        {/* ================================
            AVAILABILITY
        ================================= */}

        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">

          <div className="mb-5">
            <h3 className="text-lg font-semibold">
              Availability
            </h3>

            <p className="mt-1 text-sm text-gray-600">
              Small status text displayed near the top of your Hero section.
            </p>
          </div>

          <label className="mb-2 block text-sm font-medium text-gray-300">
            Availability Text
          </label>

          <input
            type="text"
            name="availability_text"
            value={form.availability_text}
            onChange={handleChange}
            placeholder="Open to AI/ML Opportunities"
            className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white placeholder:text-gray-700 outline-none transition focus:border-cyan-400/50"
          />

        </section>


        {/* ================================
            HERO BADGE
        ================================= */}

        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">

          <div className="mb-5">
            <h3 className="text-lg font-semibold">
              Hero Badge
            </h3>

            <p className="mt-1 text-sm text-gray-600">
              A short supporting statement or badge displayed in the Hero area.
            </p>
          </div>

          <label className="mb-2 block text-sm font-medium text-gray-300">
            Badge Text
          </label>

          <input
            type="text"
            name="hero_badge"
            value={form.hero_badge}
            onChange={handleChange}
            placeholder="Building Intelligent Solutions"
            className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white placeholder:text-gray-700 outline-none transition focus:border-cyan-400/50"
          />

        </section>


        {/* ================================
            CTA BUTTONS
        ================================= */}

        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">

          <div className="mb-6">
            <h3 className="text-lg font-semibold">
              Call-to-Action Buttons
            </h3>

            <p className="mt-1 text-sm text-gray-600">
              Control the text and destination of the buttons in your Hero section.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {/* Primary */}

            <div className="space-y-4">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Primary Button Text
                </label>

                <input
                  type="text"
                  name="primary_button_text"
                  value={form.primary_button_text}
                  onChange={handleChange}
                  placeholder="Explore My Projects"
                  className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white placeholder:text-gray-700 outline-none focus:border-cyan-400/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Primary Button Link
                </label>

                <input
                  type="text"
                  name="primary_button_link"
                  value={form.primary_button_link}
                  onChange={handleChange}
                  placeholder="#projects"
                  className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white placeholder:text-gray-700 outline-none focus:border-cyan-400/50"
                />

                <p className="mt-2 text-xs text-gray-600">
                  Example: #projects or https://github.com/username
                </p>
              </div>

            </div>


            {/* Secondary */}

            <div className="space-y-4">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Secondary Button Text
                </label>

                <input
                  type="text"
                  name="secondary_button_text"
                  value={form.secondary_button_text}
                  onChange={handleChange}
                  placeholder="Let's Connect"
                  className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white placeholder:text-gray-700 outline-none focus:border-cyan-400/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Secondary Button Link
                </label>

                <input
                  type="text"
                  name="secondary_button_link"
                  value={form.secondary_button_link}
                  onChange={handleChange}
                  placeholder="#contact"
                  className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white placeholder:text-gray-700 outline-none focus:border-cyan-400/50"
                />

                <p className="mt-2 text-xs text-gray-600">
                  Example: #contact or https://linkedin.com/in/username
                </p>
              </div>

            </div>

          </div>

        </section>


        {/* ================================
            TECHNOLOGIES
        ================================= */}

        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">

          <div className="mb-5">
            <h3 className="text-lg font-semibold">
              Technology Tags
            </h3>

            <p className="mt-1 text-sm text-gray-600">
              Technologies displayed around your Hero section.
              Separate each item with a comma.
            </p>
          </div>

          <textarea
            name="technologies"
            value={form.technologies}
            onChange={handleChange}
            rows={3}
            placeholder="Python, Machine Learning, Deep Learning, Computer Vision, NLP, Generative AI"
            className="w-full resize-none rounded-xl border border-white/10 bg-black px-4 py-3 text-white placeholder:text-gray-700 outline-none focus:border-cyan-400/50"
          />

          <div className="mt-3 flex flex-wrap gap-2">

            {form.technologies
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
              .map((technology, index) => (
                <span
                  key={`${technology}-${index}`}
                  className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-xs text-cyan-400"
                >
                  {technology}
                </span>
              ))}

          </div>

        </section>


        {/* ================================
            HERO LABELS
        ================================= */}

        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">

          <div className="mb-5">
            <h3 className="text-lg font-semibold">
              Hero Visual Labels
            </h3>

            <p className="mt-1 text-sm text-gray-600">
              Labels displayed around the AI visual or graphic.
              Separate each label with a comma.
            </p>
          </div>

          <textarea
            name="hero_labels"
            value={form.hero_labels}
            onChange={handleChange}
            rows={3}
            placeholder="AI/ML, Computer Vision, Generative AI"
            className="w-full resize-none rounded-xl border border-white/10 bg-black px-4 py-3 text-white placeholder:text-gray-700 outline-none focus:border-cyan-400/50"
          />

          <div className="mt-3 flex flex-wrap gap-2">

            {form.hero_labels
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
              .map((label, index) => (
                <span
                  key={`${label}-${index}`}
                  className="rounded-lg border border-white/10 bg-black px-3 py-2 text-xs text-gray-400"
                >
                  {label}
                </span>
              ))}

          </div>

        </section>


        {/* ================================
            SEO
        ================================= */}

        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">

          <div className="mb-6">
            <h3 className="text-lg font-semibold">
              SEO & Browser Information
            </h3>

            <p className="mt-1 text-sm text-gray-600">
              Information used for the browser title and search-engine description.
            </p>
          </div>

          <div className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Page Title
              </label>

              <input
                type="text"
                name="page_title"
                value={form.page_title}
                onChange={handleChange}
                placeholder="BOYA MOHAN | AI/ML Engineer"
                className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white placeholder:text-gray-700 outline-none focus:border-cyan-400/50"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Page Description
              </label>

              <textarea
                name="page_description"
                value={form.page_description}
                onChange={handleChange}
                rows={4}
                placeholder="AI/ML engineer building intelligent applications with Python, Machine Learning, Computer Vision and modern technologies."
                className="w-full resize-none rounded-xl border border-white/10 bg-black px-4 py-3 text-white placeholder:text-gray-700 outline-none focus:border-cyan-400/50"
              />
            </div>

          </div>

        </section>


        {/* ================================
            MESSAGES
        ================================= */}

        {message && (
          <div className="rounded-xl border border-green-400/20 bg-green-400/5 px-4 py-3 text-sm text-green-400">
            ✓ {message}
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}


        {/* ================================
            SAVE BUTTON
        ================================= */}

        <div className="flex items-center justify-end border-t border-white/10 pt-6">

          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-cyan-400 px-7 py-3 font-semibold text-black transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Home Settings"}
          </button>

        </div>

      </form>
    </div>
  );
}