import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

const emptyForm = {
  heading: "",
  description: "",
  email: "",
  phone: "",
  location: "",
  github_url: "",
  linkedin_url: "",
  instagram_url: "",
};

export default function ContactManager() {
  const token = localStorage.getItem("admin_token");

  const [contact, setContact] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadContact();
  }, []);

  // =========================
  // LOAD CONTACT
  // =========================

  const loadContact = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/contact/admin`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to load contact information");
      }

      if (data) {
        setContact(data);

        setForm({
          heading: data.heading || "",
          description: data.description || "",
          email: data.email || "",
          phone: data.phone || "",
          location: data.location || "",
          github_url: data.github_url || "",
          linkedin_url: data.linkedin_url || "",
          instagram_url: data.instagram_url || "",
        });
      }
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
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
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
      const url = contact
        ? `${API_URL}/api/contact/${contact.id}`
        : `${API_URL}/api/contact/`;

      const method = contact ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to save contact information"
        );
      }

      setContact(data);
      setSuccess(
        contact
          ? "Contact information updated successfully."
          : "Contact information created successfully."
      );

      setForm({
        heading: data.heading || "",
        description: data.description || "",
        email: data.email || "",
        phone: data.phone || "",
        location: data.location || "",
        github_url: data.github_url || "",
        linkedin_url: data.linkedin_url || "",
        instagram_url: data.instagram_url || "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-10 text-center">
        <p className="text-gray-500">
          Loading contact information...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">

      {/* HEADER */}

      <div className="mb-8">
        <p className="text-cyan-400 text-sm mb-2">
          COMMUNICATION
        </p>

        <h1 className="text-3xl font-bold">
          Contact Management
        </h1>

        <p className="text-gray-500 mt-2">
          Manage the contact information displayed on your portfolio.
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

      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8">

        <div className="mb-8">
          <h2 className="text-xl font-semibold">
            {contact ? "Update Contact Information" : "Create Contact Information"}
          </h2>

          <p className="text-gray-600 text-sm mt-1">
            These details will be used in your public portfolio.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* HEADING */}

          <div>
            <label className="admin-label">
              Heading
            </label>

            <input
              type="text"
              name="heading"
              value={form.heading}
              onChange={handleChange}
              placeholder="Let's build something together."
              className="admin-input"
            />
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
              placeholder="Have an idea, project or opportunity? Feel free to reach out."
              className="admin-input resize-none"
            />
          </div>

          {/* EMAIL + PHONE */}

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="admin-label">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">
                Phone
              </label>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                className="admin-input"
              />
            </div>

          </div>

          {/* LOCATION */}

          <div>
            <label className="admin-label">
              Location
            </label>

            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Andhra Pradesh, India"
              className="admin-input"
            />
          </div>

          {/* SOCIAL LINKS */}

          <div className="pt-5 border-t border-zinc-800">

            <h3 className="text-lg font-semibold mb-5">
              Social Links
            </h3>

            <div className="space-y-5">

              <div>
                <label className="admin-label">
                  GitHub URL
                </label>

                <input
                  type="url"
                  name="github_url"
                  value={form.github_url}
                  onChange={handleChange}
                  placeholder="https://github.com/username"
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">
                  LinkedIn URL
                </label>

                <input
                  type="url"
                  name="linkedin_url"
                  value={form.linkedin_url}
                  onChange={handleChange}
                  placeholder="https://www.linkedin.com/in/username"
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">
                  Instagram URL
                </label>

                <input
                  type="url"
                  name="instagram_url"
                  value={form.instagram_url}
                  onChange={handleChange}
                  placeholder="https://www.instagram.com/username/"
                  className="admin-input"
                />
              </div>

            </div>
          </div>

          {/* SUBMIT */}

          <div className="pt-5 border-t border-zinc-800">

            <button
              type="submit"
              disabled={saving}
              className="bg-cyan-400 text-black font-semibold px-7 py-3 rounded-lg hover:bg-cyan-300 transition disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : contact
                ? "Update Contact"
                : "Save Contact"}
            </button>

          </div>

        </form>
      </div>

      {/* PREVIEW */}

      {contact && (
        <div className="mt-8 bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8">

          <p className="text-cyan-400 text-xs mb-3">
            PREVIEW
          </p>

          <h2 className="text-2xl font-bold">
            {form.heading || "Contact"}
          </h2>

          {form.description && (
            <p className="text-gray-500 mt-3 max-w-2xl">
              {form.description}
            </p>
          )}

          <div className="grid sm:grid-cols-2 gap-4 mt-6">

            {form.email && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-xs text-gray-600">
                  EMAIL
                </p>

                <p className="text-sm text-gray-300 mt-1 break-all">
                  {form.email}
                </p>
              </div>
            )}

            {form.phone && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-xs text-gray-600">
                  PHONE
                </p>

                <p className="text-sm text-gray-300 mt-1">
                  {form.phone}
                </p>
              </div>
            )}

            {form.location && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-xs text-gray-600">
                  LOCATION
                </p>

                <p className="text-sm text-gray-300 mt-1">
                  {form.location}
                </p>
              </div>
            )}

          </div>

          <div className="flex flex-wrap gap-4 mt-6">

            {form.github_url && (
              <a
                href={form.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-500 hover:text-cyan-400 transition"
              >
                GitHub ↗
              </a>
            )}

            {form.linkedin_url && (
              <a
                href={form.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-500 hover:text-cyan-400 transition"
              >
                LinkedIn ↗
              </a>
            )}

            {form.instagram_url && (
              <a
                href={form.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-500 hover:text-cyan-400 transition"
              >
                Instagram ↗
              </a>
            )}

          </div>

        </div>
      )}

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