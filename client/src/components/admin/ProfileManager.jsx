import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

const emptyForm = {
  name: "",
  title: "",
  about: "",
  profile_image_url: "",
  resume_url: "",
  email: "",
  phone: "",
  location: "",
  github_url: "",
  linkedin_url: "",
  instagram_url: "",
};

export default function ProfileManager() {
  const token = localStorage.getItem("admin_token");

  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  // =========================
  // LOAD PROFILE
  // =========================

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/profile/admin`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to load profile"
        );
      }

      if (data) {
        setProfile(data);

        setForm({
          name: data.name || "",
          title: data.title || "",
          about: data.about || "",
          profile_image_url:
            data.profile_image_url || "",
          resume_url: data.resume_url || "",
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
  // SAVE PROFILE
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      let response;

      if (profile) {
        response = await fetch(
          `${API_URL}/api/profile/${profile.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(form),
          }
        );
      } else {
        response = await fetch(
          `${API_URL}/api/profile/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(form),
          }
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to save profile"
        );
      }

      setProfile(data);

      setForm({
        name: data.name || "",
        title: data.title || "",
        about: data.about || "",
        profile_image_url:
          data.profile_image_url || "",
        resume_url: data.resume_url || "",
        email: data.email || "",
        phone: data.phone || "",
        location: data.location || "",
        github_url: data.github_url || "",
        linkedin_url: data.linkedin_url || "",
        instagram_url: data.instagram_url || "",
      });

      setSuccess("Profile saved successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-10 text-center">
        <p className="text-gray-500">
          Loading profile...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">

      {/* HEADER */}

      <div className="mb-8">
        <p className="text-cyan-400 text-sm mb-2">
          PERSONAL INFORMATION
        </p>

        <h1 className="text-3xl font-bold">
          Profile Management
        </h1>

        <p className="text-gray-500 mt-2">
          Manage the information displayed across
          your portfolio.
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

      <form
        onSubmit={handleSubmit}
        className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8"
      >

        {/* BASIC INFORMATION */}

        <div className="mb-10">

          <h2 className="text-xl font-semibold">
            Basic Information
          </h2>

          <p className="text-gray-600 text-sm mt-1 mb-6">
            Your name and professional identity.
          </p>

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="admin-label">
                Name *
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Boya Mohan"
                required
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">
                Professional Title
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="AI/ML Engineer & Developer"
                className="admin-input"
              />
            </div>

          </div>
        </div>

        {/* ABOUT */}

        <div className="mb-10">

          <h2 className="text-xl font-semibold">
            About
          </h2>

          <p className="text-gray-600 text-sm mt-1 mb-6">
            Write a short introduction about yourself.
          </p>

          <textarea
            name="about"
            value={form.about}
            onChange={handleChange}
            rows="7"
            placeholder="Write something about yourself..."
            className="admin-input resize-none"
          />

        </div>

        {/* PROFILE IMAGE */}

        <div className="mb-10">

          <h2 className="text-xl font-semibold">
            Profile Image
          </h2>

          <p className="text-gray-600 text-sm mt-1 mb-6">
            Add the URL of your profile image.
          </p>

          <input
            type="url"
            name="profile_image_url"
            value={form.profile_image_url}
            onChange={handleChange}
            placeholder="https://example.com/profile.jpg"
            className="admin-input"
          />

          {form.profile_image_url && (
            <div className="mt-5">

              <p className="text-xs text-gray-600 mb-3">
                Preview
              </p>

              <img
                src={form.profile_image_url}
                alt="Profile preview"
                className="w-32 h-32 rounded-full object-cover border border-zinc-800"
                onError={(e) => {
                  e.currentTarget.style.display =
                    "none";
                }}
              />

            </div>
          )}

        </div>

        {/* RESUME */}

        <div className="mb-10">

          <h2 className="text-xl font-semibold">
            Resume
          </h2>

          <p className="text-gray-600 text-sm mt-1 mb-6">
            Add the URL of your resume.
          </p>

          <input
            type="url"
            name="resume_url"
            value={form.resume_url}
            onChange={handleChange}
            placeholder="https://example.com/resume.pdf"
            className="admin-input"
          />

        </div>

        {/* CONTACT INFORMATION */}

        <div className="mb-10">

          <h2 className="text-xl font-semibold">
            Contact Information
          </h2>

          <p className="text-gray-600 text-sm mt-1 mb-6">
            Information visitors can use to contact you.
          </p>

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
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                className="admin-input"
              />
            </div>

            <div className="md:col-span-2">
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

          </div>

        </div>

        {/* SOCIAL LINKS */}

        <div className="mb-10">

          <h2 className="text-xl font-semibold">
            Social Links
          </h2>

          <p className="text-gray-600 text-sm mt-1 mb-6">
            Connect your professional and social profiles.
          </p>

          <div className="space-y-5">

            <div>
              <label className="admin-label">
                GitHub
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
                LinkedIn
              </label>

              <input
                type="url"
                name="linkedin_url"
                value={form.linkedin_url}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/username"
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">
                Instagram
              </label>

              <input
                type="url"
                name="instagram_url"
                value={form.instagram_url}
                onChange={handleChange}
                placeholder="https://instagram.com/username"
                className="admin-input"
              />
            </div>

          </div>

        </div>

        {/* SAVE BUTTON */}

        <div className="pt-6 border-t border-zinc-800">

          <button
            type="submit"
            disabled={saving}
            className="bg-cyan-400 text-black font-semibold px-8 py-3 rounded-lg hover:bg-cyan-300 transition disabled:opacity-50"
          >
            {saving
              ? "Saving..."
              : profile
              ? "Save Changes"
              : "Create Profile"}
          </button>

        </div>

      </form>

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