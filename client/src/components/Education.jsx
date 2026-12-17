import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

function Education() {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEducation = async () => {
      try {
        const response = await fetch(`${API_URL}/api/education/`);

        if (!response.ok) {
          throw new Error("Failed to fetch education");
        }

        const data = await response.json();

        // Only use education records from the database
        setEducation(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load education:", error);

        // No fallback data
        setEducation([]);
      } finally {
        setLoading(false);
      }
    };

    loadEducation();
  }, []);

  return (
    <section
      id="education"
      className="border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mb-16">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Education
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            My learning{" "}
            <span className="text-gray-500">
              journey.
            </span>
          </h2>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-10 text-center text-sm text-gray-500">
            Loading education...
          </div>
        )}

        {/* Empty State */}
        {!loading && education.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
            <p className="text-gray-500">
              Education information will be updated soon.
            </p>
          </div>
        )}

        {/* Timeline */}
        {!loading && education.length > 0 && (
          <div className="relative ml-3 border-l border-white/10 pl-8 sm:ml-6 sm:pl-10">

            {education.map((item, index) => {
              const startYear = item.start_year || "";
              const endYear = item.end_year || "Present";

              const year =
                startYear || endYear
                  ? `${startYear} — ${endYear}`
                  : "Education";

              return (
                <div
                  key={item.id}
                  className={`relative ${
                    index !== education.length - 1 ? "pb-14" : ""
                  }`}
                >

                  {/* Timeline Dot */}
                  <div className="absolute -left-[41px] top-1 h-3 w-3 rounded-full border-2 border-cyan-400 bg-black sm:-left-[49px]" />

                  {/* Year */}
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-400">
                    {year}
                  </p>

                  {/* Degree */}
                  <h3 className="mt-3 text-xl font-semibold sm:text-2xl">
                    {item.degree}
                  </h3>

                  {/* Field of Study */}
                  {item.field_of_study && (
                    <p className="mt-2 text-gray-400">
                      {item.field_of_study}
                    </p>
                  )}

                  {/* Institution */}
                  <p className="mt-2 text-gray-300">
                    {item.institution}
                  </p>

                  {/* Description */}
                  {item.description && (
                    <p className="mt-4 max-w-2xl leading-7 text-gray-500">
                      {item.description}
                    </p>
                  )}

                </div>
              );
            })}

          </div>
        )}

      </div>
    </section>
  );
}

export default Education;