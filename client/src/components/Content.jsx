import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

function Content() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      try {
        const response = await fetch(`${API_URL}/api/content/`);

        if (!response.ok) {
          throw new Error("Failed to fetch content");
        }

        const data = await response.json();

        // Only use content from the database
        setAccounts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load content:", error);

        // No fallback/hardcoded content
        setAccounts([]);
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, []);

  return (
    <section
      id="content"
      className="relative overflow-hidden border-t border-white/10 py-24 sm:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-16 max-w-3xl">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Content Creator
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Technology.
            <br />
            <span className="text-gray-500">
              Shared through content.
            </span>
          </h2>

          <p className="mt-6 leading-7 text-gray-500">
            I create technology-focused content and share what I learn
            through different platforms.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-10 text-center text-sm text-gray-500">
            Loading content...
          </div>
        )}

        {/* Empty State */}
        {!loading && accounts.length === 0 && (
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-10 text-center">
            <p className="text-gray-500">
              Content platforms will be updated soon.
            </p>
          </div>
        )}

        {/* Content Cards */}
        {!loading && accounts.length > 0 && (
          <div className="grid gap-6 lg:grid-cols-2">

            {accounts.map((account, index) => (
              <article
                key={account.id}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/30 hover:bg-white/[0.04] sm:p-9"
              >
                {/* Card Glow */}
                <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative">

                  {/* Top */}
                  <div className="flex items-start justify-between">

                    {/* Platform Symbol */}
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-2xl">
                      ◎
                    </div>

                    {/* Number */}
                    <span className="text-xs tracking-[0.2em] text-gray-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  {/* Platform */}
                  <p className="mt-8 text-xs uppercase tracking-[0.25em] text-cyan-400">
                    {account.platform}
                  </p>

                  {/* Username */}
                  <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                    {account.username || account.platform}
                  </h3>

                  {/* Description */}
                  {account.description && (
                    <p className="mt-5 leading-7 text-gray-500">
                      {account.description}
                    </p>
                  )}

                  {/* Profile Button */}
                  {account.profile_url && (
                    <a
                      href={account.profile_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-8 inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-cyan-300"
                    >
                      Visit Profile

                      <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </a>
                  )}

                </div>
              </article>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}

export default Content;