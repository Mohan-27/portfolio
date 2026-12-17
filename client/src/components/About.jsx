import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

function About() {
  const [profile, setProfile] = useState(null);
  const [projectCount, setProjectCount] = useState(0);
  const [skillCount, setSkillCount] = useState(0);
  const [educationCount, setEducationCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAboutData = async () => {
      try {
        const [profileResponse, projectsResponse, skillsResponse, educationResponse] =
          await Promise.all([
            fetch(`${API_URL}/api/profile/`),
            fetch(`${API_URL}/api/projects/`),
            fetch(`${API_URL}/api/skills/`),
            fetch(`${API_URL}/api/education/`),
          ]);

        if (
          !profileResponse.ok ||
          !projectsResponse.ok ||
          !skillsResponse.ok ||
          !educationResponse.ok
        ) {
          throw new Error("Failed to load About data");
        }

        const profileData = await profileResponse.json();
        const projectsData = await projectsResponse.json();
        const skillsData = await skillsResponse.json();
        const educationData = await educationResponse.json();

        setProfile(profileData);

        setProjectCount(
          Array.isArray(projectsData) ? projectsData.length : 0
        );

        setSkillCount(
          Array.isArray(skillsData) ? skillsData.length : 0
        );

        setEducationCount(
          Array.isArray(educationData) ? educationData.length : 0
        );
      } catch (error) {
        console.error("Failed to load About data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadAboutData();
  }, []);

  /*
    The About text comes completely from the Profile
    stored in PostgreSQL.

    If the admin enters multiple paragraphs separated
    by a blank line, they will automatically appear
    as separate paragraphs.
  */
  const aboutParagraphs = profile?.about
    ? profile.about.split(/\n\s*\n/)
    : [];

  return (
    <section
      id="about"
      className="relative border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-16">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            About Me
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {profile?.title || "About Me"}
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* About Text */}
          <div>
            {loading && (
              <p className="text-lg leading-8 text-gray-500">
                Loading...
              </p>
            )}

            {!loading && aboutParagraphs.length > 0 && (
              <>
                {aboutParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={`text-lg leading-8 text-gray-400 ${
                      index > 0 ? "mt-6" : ""
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </>
            )}

            {!loading && aboutParagraphs.length === 0 && (
              <p className="text-lg leading-8 text-gray-500">
                About information will be updated soon.
              </p>
            )}
          </div>

          {/* Dynamic Stats */}
          <div className="grid grid-cols-2 gap-4">

            {/* Projects */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="text-4xl font-bold text-cyan-300">
                {projectCount}+
              </div>

              <p className="mt-2 text-sm text-gray-500">
                AI / Software Projects
              </p>
            </div>

            {/* Skills */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="text-4xl font-bold text-cyan-300">
                {skillCount}+
              </div>

              <p className="mt-2 text-sm text-gray-500">
                Technologies
              </p>
            </div>

            {/* Specialization */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="text-2xl font-bold text-cyan-300">
                {profile?.title || "—"}
              </div>

              <p className="mt-2 text-sm text-gray-500">
                Specialization
              </p>
            </div>

            {/* Education */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="text-4xl font-bold text-cyan-300">
                {educationCount}+
              </div>

              <p className="mt-2 text-sm text-gray-500">
                Education Records
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;