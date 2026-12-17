import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

function Certifications() {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================================================
  // FETCH PUBLIC CERTIFICATIONS
  // =========================================================

  useEffect(() => {
    fetchCertifications();
  }, []);

  const fetchCertifications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/certifications/`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to load certifications"
        );
      }

      if (!Array.isArray(data)) {
        setCertifications([]);
        return;
      }

      // Only display published certifications
      // and sort them by display order.
      const publishedCertifications = data
        .filter(
          (certificate) =>
            certificate.is_published !== false
        )
        .sort(
          (a, b) =>
            (a.display_order ?? 0) -
            (b.display_order ?? 0)
        );

      setCertifications(publishedCertifications);
    } catch (err) {
      console.error(
        "Failed to fetch certifications:",
        err
      );

      setError(
        "Unable to load certifications at the moment."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // IMAGE URL
  // =========================================================

  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return "";

    // External image
    if (
      imageUrl.startsWith("http://") ||
      imageUrl.startsWith("https://")
    ) {
      return imageUrl;
    }

    // Backend uploaded image
    return `${API_URL}${imageUrl}`;
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <section
      id="certifications"
      className="border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="mb-16">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Certifications
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Learning beyond{" "}
            <span className="text-gray-500">
              the classroom.
            </span>
          </h2>
        </div>

        {/* =================================================
            LOADING
        ================================================= */}

        {loading && (
          <div className="flex items-center gap-3 py-10 text-sm text-gray-500">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/10 border-t-cyan-400" />

            <span>
              Loading certifications...
            </span>
          </div>
        )}

        {/* =================================================
            ERROR
        ================================================= */}

        {!loading && error && (
          <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-6">
            <p className="text-sm text-red-400">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchCertifications}
              className="mt-4 rounded-lg border border-red-400/20 px-4 py-2 text-xs text-red-400 transition hover:border-red-400/40"
            >
              Try Again
            </button>
          </div>
        )}

        {/* =================================================
            EMPTY STATE
        ================================================= */}

        {!loading &&
          !error &&
          certifications.length === 0 && (
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/5 text-cyan-300">
                ✓
              </div>

              <h3 className="mt-5 text-lg font-semibold text-white">
                No certifications available
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Certifications will appear here when
                they are published.
              </p>
            </div>
          )}

        {/* =================================================
            CERTIFICATION CARDS
        ================================================= */}

        {!loading &&
          !error &&
          certifications.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2">

              {certifications.map(
                (certificate) => (
                  <article
                    key={certificate.id}
                    className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.04]"
                  >

                    {/* =====================================
                        CERTIFICATE IMAGE
                    ====================================== */}

                    {certificate.image_url && (
                      <div className="border-b border-white/10 bg-black/40">
                        <div className="flex h-64 items-center justify-center overflow-hidden">
                          <img
                            src={getImageUrl(
                              certificate.image_url
                            )}
                            alt={
                              certificate.title ||
                              "Certificate"
                            }
                            className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.01]"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    )}

                    {/* =====================================
                        CARD CONTENT
                    ====================================== */}

                    <div className="p-7 sm:p-8">

                      {/* Top */}
                      <div className="flex items-start justify-between gap-4">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/5 text-lg text-cyan-300">
                          ✓
                        </div>

                        {certificate.year && (
                          <span className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs text-gray-500">
                            {certificate.year}
                          </span>
                        )}

                      </div>

                      {/* Title */}
                      <h3 className="mt-7 text-xl font-semibold leading-tight text-white">
                        {certificate.title}
                      </h3>

                      {/* Issuer */}
                      {certificate.issuer && (
                        <p className="mt-2 text-sm text-cyan-400">
                          {certificate.issuer}
                        </p>
                      )}

                      {/* Description */}
                      {certificate.description && (
                        <p className="mt-5 leading-7 text-gray-500">
                          {certificate.description}
                        </p>
                      )}

                      {/* Footer */}
                      <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/10 pt-5">

                        <span className="text-xs text-gray-600">
                          Certified Achievement
                        </span>

                        {/* Certificate Link */}
                        {certificate.certificate_url ? (
                          <a
                            href={
                              certificate.certificate_url
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center text-sm text-gray-400 transition-colors hover:text-cyan-400"
                          >
                            View Certificate

                            <span className="ml-2 transition-transform group-hover:translate-x-1">
                              →
                            </span>
                          </a>
                        ) : (
                          <span className="text-xs text-gray-700">
                            Certificate link unavailable
                          </span>
                        )}

                      </div>

                    </div>

                  </article>
                )
              )}

            </div>
          )}

      </div>
    </section>
  );
}

export default Certifications;