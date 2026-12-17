import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

function AILab() {
  const [topics, setTopics] = useState([]);
  const [activeTopic, setActiveTopic] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAILab = async () => {
      try {
        const response = await fetch(`${API_URL}/api/ai-lab/`);

        if (!response.ok) {
          throw new Error("Failed to fetch AI Lab data");
        }

        const data = await response.json();

        const formattedTopics = Array.isArray(data)
          ? data.map((item, index) => ({
              id: item.id,
              number: String(index + 1).padStart(2, "0"),
              title: item.title,
              description: item.description || "",
              concepts: item.technologies
                ? item.technologies
                    .split(",")
                    .map((technology) => technology.trim())
                    .filter(Boolean)
                : [],
            }))
          : [];

        setTopics(formattedTopics);

        // Select the first topic automatically
        if (formattedTopics.length > 0) {
          setActiveTopic(formattedTopics[0].id);
        }
      } catch (error) {
        console.error("Failed to load AI Lab:", error);

        // No fallback data
        setTopics([]);
        setActiveTopic(null);
      } finally {
        setLoading(false);
      }
    };

    loadAILab();
  }, []);

  const active = topics.find((topic) => topic.id === activeTopic);

  return (
    <section
      id="ai-lab"
      className="relative overflow-hidden border-t border-white/10 py-24 sm:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mb-16">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            AI Lab
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Exploring{" "}
            <span className="text-gray-500">
              intelligence.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-gray-500">
            Areas of artificial intelligence that I'm learning, experimenting
            with, and building projects around.
          </p>
        </div>

        {/* AI Core */}
        <div className="mb-16 flex justify-center">
          <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-cyan-400/20">

            <div className="absolute h-32 w-32 rounded-full border border-cyan-400/10" />

            <div className="absolute h-20 w-20 rounded-full bg-cyan-400/10 blur-2xl" />

            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/30 bg-black text-xl font-bold text-cyan-300">
              AI
            </div>

          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-10 text-center text-sm text-gray-500">
            Loading AI Lab...
          </div>
        )}

        {/* No AI Lab Data */}
        {!loading && topics.length === 0 && (
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-10 text-center">
            <p className="text-gray-500">
              AI Lab content will be updated soon.
            </p>
          </div>
        )}

        {/* AI Lab Content */}
        {!loading && topics.length > 0 && active && (
          <>
            {/* Topic Navigation */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

              {topics.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => setActiveTopic(topic.id)}
                  className={`group rounded-2xl border p-5 text-left transition-all duration-300 ${
                    activeTopic === topic.id
                      ? "border-cyan-400/40 bg-cyan-400/[0.06]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between">

                    <span
                      className={`text-xs ${
                        activeTopic === topic.id
                          ? "text-cyan-400"
                          : "text-gray-600"
                      }`}
                    >
                      {topic.number}
                    </span>

                    <span
                      className={`text-lg transition-transform duration-300 ${
                        activeTopic === topic.id
                          ? "translate-x-1 text-cyan-400"
                          : "text-gray-600"
                      }`}
                    >
                      →
                    </span>

                  </div>

                  <h3 className="mt-6 text-lg font-semibold">
                    {topic.title}
                  </h3>

                </button>
              ))}

            </div>

            {/* Active Topic */}
            <div className="mt-5 rounded-3xl border border-white/10 bg-white/[0.02] p-7 sm:p-10">

              <div className="grid gap-10 lg:grid-cols-2">

                {/* Description */}
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-gray-600">
                    Currently exploring
                  </p>

                  <h3 className="mt-4 text-3xl font-bold sm:text-4xl">
                    {active.title}
                  </h3>

                  <p className="mt-5 max-w-xl leading-7 text-gray-400">
                    {active.description || "No description available."}
                  </p>
                </div>

                {/* Concepts */}
                <div>
                  <p className="mb-5 text-sm text-gray-500">
                    Core concepts
                  </p>

                  {active.concepts.length > 0 ? (
                    <div className="grid gap-3 sm:grid-cols-2">

                      {active.concepts.map((concept, index) => (
                        <div
                          key={`${concept}-${index}`}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                        >
                          <span className="text-xs text-cyan-400">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="text-sm text-gray-300">
                            {concept}
                          </span>
                        </div>
                      ))}

                    </div>
                  ) : (
                    <p className="text-sm text-gray-600">
                      No concepts added yet.
                    </p>
                  )}
                </div>

              </div>

            </div>
          </>
        )}

      </div>
    </section>
  );
}

export default AILab;