import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

const emptyCertification = {
  title: "",
  issuer: "",
  year: "",
  description: "",
  certificate_url: "",
  image_url: "",
  display_order: 0,
  is_published: true,
};

export default function CertificationManager() {
  const token = localStorage.getItem("admin_token");

  const [certifications, setCertifications] = useState([]);
  const [form, setForm] = useState(emptyCertification);

  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =========================================================
  // FETCH CERTIFICATIONS
  // =========================================================

  useEffect(() => {
    fetchCertifications();
  }, []);

  const fetchCertifications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/certifications/admin`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to load certifications"
        );
      }

      setCertifications(
        Array.isArray(data) ? data : []
      );
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // HANDLE FORM CHANGE
  // =========================================================

  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  // =========================================================
  // IMAGE URL
  // =========================================================

  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return "";

    if (
      imageUrl.startsWith("http://") ||
      imageUrl.startsWith("https://")
    ) {
      return imageUrl;
    }

    return `${API_URL}${imageUrl}`;
  };

  // =========================================================
  // UPLOAD CERTIFICATE IMAGE
  // =========================================================

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Client-side validation
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(
        "Please upload a JPG, PNG, or WEBP image."
      );
      e.target.value = "";
      return;
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      setError(
        "Image size must be less than 5 MB."
      );
      e.target.value = "";
      return;
    }

    setUploading(true);
    setError("");
    setSuccess("");

    try {
      const formData = new FormData();

      formData.append("file", file);

      const response = await fetch(
        `${API_URL}/api/uploads/certificate-image`,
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
        throw new Error(
          data.detail ||
            "Certificate image upload failed"
        );
      }

      setForm((previous) => ({
        ...previous,
        image_url: data.image_url,
      }));

      setSuccess(
        "Certificate image uploaded successfully."
      );
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  // =========================================================
  // SUBMIT
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    // Basic validation
    if (!form.title.trim()) {
      setError("Certificate title is required.");
      setSaving(false);
      return;
    }

    if (!form.issuer.trim()) {
      setError(
        "Issuing organization is required."
      );
      setSaving(false);
      return;
    }

    try {
      const url = editingId
        ? `${API_URL}/api/certifications/${editingId}`
        : `${API_URL}/api/certifications/`;

      const method = editingId ? "PUT" : "POST";

      const payload = {
        title: form.title.trim(),
        issuer: form.issuer.trim(),
        year: form.year
          ? Number(form.year)
          : null,
        description:
          form.description.trim() || null,
        certificate_url:
          form.certificate_url.trim() || null,
        image_url:
          form.image_url || null,
        display_order:
          Number(form.display_order) || 0,
        is_published:
          form.is_published,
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
          data.detail ||
            "Failed to save certification"
        );
      }

      await fetchCertifications();

      setForm({
        ...emptyCertification,
      });

      setEditingId(null);

      setSuccess(
        editingId
          ? "Certification updated successfully."
          : "Certification added successfully."
      );
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // EDIT
  // =========================================================

  const handleEdit = (certification) => {
    setEditingId(certification.id);

    setForm({
      title:
        certification.title || "",

      issuer:
        certification.issuer || "",

      year:
        certification.year || "",

      description:
        certification.description || "",

      certificate_url:
        certification.certificate_url || "",

      image_url:
        certification.image_url || "",

      display_order:
        certification.display_order ?? 0,

      is_published:
        certification.is_published ?? true,
    });

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================================================
  // DELETE
  // =========================================================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this certification?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/api/certifications/${id}`,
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
          data.detail ||
            "Failed to delete certification"
        );
      }

      await fetchCertifications();

      if (editingId === id) {
        cancelEdit();
      }

      setSuccess(
        "Certification deleted successfully."
      );
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  // =========================================================
  // CANCEL EDIT
  // =========================================================

  const cancelEdit = () => {
    setEditingId(null);

    setForm({
      ...emptyCertification,
    });

    setError("");
    setSuccess("");
  };

  // =========================================================
  // SORT CERTIFICATIONS
  // =========================================================

  const sortedCertifications = [
    ...certifications,
  ].sort(
    (a, b) =>
      (a.display_order ?? 0) -
      (b.display_order ?? 0)
  );

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="pb-10">

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <div className="mb-8">

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-cyan-400">
              Portfolio Content
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-white">
              Certifications
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
              Add and manage the certifications that
              appear on your public portfolio.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3">
            <p className="text-xs text-gray-600">
              Total Certifications
            </p>

            <p className="mt-1 text-xl font-semibold text-white">
              {certifications.length}
            </p>
          </div>

        </div>

      </div>

      {/* =====================================================
          ALERTS
      ===================================================== */}

      {error && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4">

          <span className="mt-0.5 text-red-400">
            !
          </span>

          <div>
            <p className="text-sm font-medium text-red-400">
              Something went wrong
            </p>

            <p className="mt-1 text-sm text-red-400/80">
              {error}
            </p>
          </div>

        </div>
      )}

      {success && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-4">

          <span className="mt-0.5 text-cyan-400">
            ✓
          </span>

          <div>
            <p className="text-sm font-medium text-cyan-400">
              Success
            </p>

            <p className="mt-1 text-sm text-cyan-400/80">
              {success}
            </p>
          </div>

        </div>
      )}

      {/* =====================================================
          FORM CARD
      ===================================================== */}

      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">

        {/* Form Header */}

        <div className="border-b border-zinc-800 px-6 py-5 md:px-8">

          <div className="flex items-center gap-4">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/5 text-cyan-400">
              🎓
            </div>

            <div>

              <h2 className="font-semibold text-white">
                {editingId
                  ? "Edit Certification"
                  : "Add New Certification"}
              </h2>

              <p className="mt-1 text-xs text-gray-600">
                {editingId
                  ? "Update the selected certification."
                  : "Add a new certificate to your portfolio."}
              </p>

            </div>

          </div>

        </div>

        {/* Form Body */}

        <form
          onSubmit={handleSubmit}
          className="p-6 md:p-8"
        >

          {/* =================================================
              BASIC DETAILS
          ================================================= */}

          <div className="grid gap-6 md:grid-cols-2">

            {/* Certificate Title */}

            <div>

              <label className="mb-2 block text-sm font-medium text-gray-400">
                Certificate Title
                <span className="ml-1 text-cyan-400">
                  *
                </span>
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Python Programming"
                required
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder:text-gray-700 outline-none transition focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20"
              />

            </div>

            {/* Issuer */}

            <div>

              <label className="mb-2 block text-sm font-medium text-gray-400">
                Issuing Organization
                <span className="ml-1 text-cyan-400">
                  *
                </span>
              </label>

              <input
                type="text"
                name="issuer"
                value={form.issuer}
                onChange={handleChange}
                placeholder="CynoHub"
                required
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder:text-gray-700 outline-none transition focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20"
              />

            </div>

            {/* Year */}

            <div>

              <label className="mb-2 block text-sm font-medium text-gray-400">
                Year
              </label>

              <input
                type="number"
                name="year"
                value={form.year}
                onChange={handleChange}
                min="1900"
                max="2100"
                placeholder="2026"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder:text-gray-700 outline-none transition focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20"
              />

            </div>

            {/* Certificate URL */}

            <div>

              <label className="mb-2 block text-sm font-medium text-gray-400">
                Certificate URL
              </label>

              <input
                type="url"
                name="certificate_url"
                value={form.certificate_url}
                onChange={handleChange}
                placeholder="https://example.com/certificate"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder:text-gray-700 outline-none transition focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20"
              />

              <p className="mt-2 text-xs text-gray-700">
                This link will be used by the
                "View Certificate" button.
              </p>

            </div>

          </div>

          {/* =================================================
              DESCRIPTION
          ================================================= */}

          <div className="mt-6">

            <label className="mb-2 block text-sm font-medium text-gray-400">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="5"
              placeholder="Certification covering Python programming fundamentals and practical development concepts."
              className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm leading-6 text-white placeholder:text-gray-700 outline-none transition focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20"
            />

            <p className="mt-2 text-xs text-gray-700">
              Keep this short and professional for
              the public portfolio.
            </p>

          </div>

          {/* =================================================
              CERTIFICATE IMAGE
          ================================================= */}

          <div className="mt-6">

            <label className="mb-2 block text-sm font-medium text-gray-400">
              Certificate Image
            </label>

            <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/40 p-5">

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageUpload}
                className="block w-full cursor-pointer text-sm text-gray-500 file:mr-4 file:rounded-lg file:border-0 file:bg-cyan-400 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-black hover:file:bg-cyan-300"
              />

              <p className="mt-3 text-xs text-gray-700">
                JPG, PNG or WEBP • Maximum 5 MB
              </p>

              {uploading && (
                <div className="mt-4 flex items-center gap-3 text-sm text-cyan-400">

                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-400/20 border-t-cyan-400" />

                  Uploading certificate image...

                </div>
              )}

              {form.image_url && !uploading && (
                <div className="mt-5">

                  <div className="mb-3 flex items-center justify-between">

                    <p className="text-xs font-medium uppercase tracking-wider text-gray-600">
                      Image Preview
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        setForm((previous) => ({
                          ...previous,
                          image_url: "",
                        }))
                      }
                      className="text-xs text-gray-600 transition hover:text-red-400"
                    >
                      Remove Image
                    </button>

                  </div>

                  <div className="overflow-hidden rounded-xl border border-zinc-800 bg-black">

                    <img
                      src={getImageUrl(
                        form.image_url
                      )}
                      alt="Certificate preview"
                      className="max-h-[420px] w-full object-contain"
                    />

                  </div>

                </div>
              )}

            </div>

          </div>

          {/* =================================================
              SETTINGS
          ================================================= */}

          <div className="mt-6 grid gap-6 md:grid-cols-2">

            {/* Display Order */}

            <div>

              <label className="mb-2 block text-sm font-medium text-gray-400">
                Display Order
              </label>

              <input
                type="number"
                name="display_order"
                value={form.display_order}
                onChange={handleChange}
                min="0"
                placeholder="0"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder:text-gray-700 outline-none transition focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20"
              />

              <p className="mt-2 text-xs text-gray-700">
                Lower numbers appear first.
              </p>

            </div>

            {/* Published */}

            <div>

              <label className="mb-2 block text-sm font-medium text-gray-400">
                Visibility
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3">

                <div>

                  <p className="text-sm text-gray-300">
                    Show on portfolio
                  </p>

                  <p className="mt-1 text-xs text-gray-700">
                    Make this certification visible
                    publicly.
                  </p>

                </div>

                <input
                  type="checkbox"
                  name="is_published"
                  checked={form.is_published}
                  onChange={handleChange}
                  className="h-5 w-5 cursor-pointer accent-cyan-400"
                />

              </label>

            </div>

          </div>

          {/* =================================================
              FORM ACTIONS
          ================================================= */}

          <div className="mt-8 flex flex-wrap gap-3 border-t border-zinc-800 pt-6">

            <button
              type="submit"
              disabled={
                saving || uploading
              }
              className="rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-black transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : editingId
                ? "Save Changes"
                : "Add Certification"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="rounded-xl border border-zinc-700 px-6 py-3 text-sm text-gray-300 transition hover:border-white hover:text-white"
              >
                Cancel Edit
              </button>
            )}

          </div>

        </form>

      </div>

      {/* =====================================================
          SAVED CERTIFICATIONS
      ===================================================== */}

      <section className="mt-10">

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">

          <div>

            <p className="mb-1 text-xs uppercase tracking-wider text-gray-600">
              Database Records
            </p>

            <h2 className="text-2xl font-bold text-white">
              Your Certifications
            </h2>

          </div>

          <button
            type="button"
            onClick={fetchCertifications}
            className="w-fit rounded-lg border border-zinc-800 px-4 py-2 text-xs text-gray-400 transition hover:border-cyan-400/40 hover:text-cyan-400"
          >
            ↻ Refresh
          </button>

        </div>

        {/* Loading */}

        {loading && (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-10 text-center">

            <div className="mx-auto mb-4 h-6 w-6 animate-spin rounded-full border-2 border-zinc-700 border-t-cyan-400" />

            <p className="text-sm text-gray-600">
              Loading certifications...
            </p>

          </div>
        )}

        {/* Empty */}

        {!loading &&
          certifications.length === 0 && (
            <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-950 p-12 text-center">

              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-xl">
                🎓
              </div>

              <h3 className="font-medium text-gray-400">
                No certifications yet
              </h3>

              <p className="mt-2 text-sm text-gray-700">
                Add your first certification using
                the form above.
              </p>

            </div>
          )}

        {/* Records */}

        {!loading &&
          certifications.length > 0 && (
            <div className="grid gap-6 lg:grid-cols-2">

              {sortedCertifications.map(
                (certification) => (
                  <div
                    key={certification.id}
                    className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 transition hover:border-zinc-700"
                  >

                    {/* Image */}

                    {certification.image_url ? (
                      <div className="relative h-64 overflow-hidden bg-zinc-900">

                        <img
                          src={getImageUrl(
                            certification.image_url
                          )}
                          alt={
                            certification.title
                          }
                          className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.01]"
                        />

                        <div className="absolute left-4 top-4">

                          <span
                            className={`rounded-full border px-3 py-1.5 text-xs backdrop-blur-md ${
                              certification.is_published
                                ? "border-cyan-400/20 bg-black/70 text-cyan-400"
                                : "border-zinc-700 bg-black/70 text-gray-500"
                            }`}
                          >
                            {certification.is_published
                              ? "Published"
                              : "Hidden"}
                          </span>

                        </div>

                      </div>
                    ) : (
                      <div className="flex h-48 items-center justify-center border-b border-zinc-800 bg-zinc-900/50">

                        <div className="text-center">

                          <div className="text-3xl">
                            🎓
                          </div>

                          <p className="mt-2 text-xs text-gray-700">
                            No certificate image
                          </p>

                        </div>

                      </div>
                    )}

                    {/* Content */}

                    <div className="p-6">

                      {/* Top */}

                      <div className="flex items-start justify-between gap-4">

                        <div className="min-w-0">

                          <p className="text-xs font-medium uppercase tracking-wider text-cyan-400">
                            {certification.issuer}
                          </p>

                          <h3 className="mt-2 text-xl font-semibold leading-tight text-white">
                            {certification.title}
                          </h3>

                        </div>

                        {certification.year && (
                          <span className="shrink-0 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-gray-500">
                            {certification.year}
                          </span>
                        )}

                      </div>

                      {/* Description */}

                      {certification.description && (
                        <p className="mt-4 line-clamp-3 text-sm leading-6 text-gray-500">
                          {
                            certification.description
                          }
                        </p>
                      )}

                      {/* Meta */}

                      <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-4">

                        <span className="text-xs text-gray-700">
                          Order:{" "}
                          {certification.display_order ??
                            0}
                        </span>

                        {certification.certificate_url && (
                          <a
                            href={
                              certification.certificate_url
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-cyan-400 transition hover:text-cyan-300"
                          >
                            View Certificate →
                          </a>
                        )}

                      </div>

                      {/* Actions */}

                      <div className="mt-5 flex gap-3">

                        <button
                          type="button"
                          onClick={() =>
                            handleEdit(
                              certification
                            )
                          }
                          className="flex-1 rounded-lg border border-zinc-700 py-2.5 text-sm text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(
                              certification.id
                            )
                          }
                          className="flex-1 rounded-lg border border-zinc-700 py-2.5 text-sm text-gray-300 transition hover:border-red-400 hover:text-red-400"
                        >
                          Delete
                        </button>

                      </div>

                    </div>

                  </div>
                )
              )}

            </div>
          )}

      </section>

    </div>
  );
}