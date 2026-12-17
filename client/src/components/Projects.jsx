import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";

const API_URL = "http://127.0.0.1:8000";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await fetch(`${API_URL}/api/projects/`);

        if (!response.ok) {
          throw new Error("Failed to fetch projects");
        }

        const data = await response.json();

        const normalizedProjects = Array.isArray(data)
          ? data
              .filter((project) => project && project.id)
              .filter((project) => project.is_published !== false)
              .map((project) => {
                let technologies = [];

                if (Array.isArray(project.technologies)) {
                  technologies = project.technologies;
                } else if (
                  typeof project.technologies === "string"
                ) {
                  try {
                    const parsed = JSON.parse(project.technologies);

                    technologies = Array.isArray(parsed)
                      ? parsed
                      : project.technologies
                          .split(",")
                          .map((item) => item.trim())
                          .filter(Boolean);
                  } catch {
                    technologies = project.technologies
                      .split(",")
                      .map((item) => item.trim())
                      .filter(Boolean);
                  }
                }

                return {
                  ...project,
                  technologies,
                  title: project.title || "Untitled Project",
                  category: project.category || "Project",
                  description:
                    project.description ||
                    "Project description coming soon.",
                  status:
                    project.status || "In Development",
                  github_url: project.github_url || "",
                  demo_url: project.demo_url || "",
                  image_url: project.image_url || "",
                  display_order:
                    Number(project.display_order) || 0,
                };
              })
              .sort(
                (a, b) =>
                  a.display_order - b.display_order
              )
          : [];

        setProjects(normalizedProjects);
      } catch (error) {
        console.error("Failed to load projects:", error);
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  return (
    <section
      id="projects"
      className="border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
              Projects
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Things I've{" "}
              <span className="text-gray-500">
                built.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-gray-500">
            Real-world projects where AI, software engineering,
            and problem-solving come together.
          </p>

        </div>

        {/* Loading */}
        {loading && (
          <div className="py-10 text-center text-sm text-gray-500">
            Loading projects...
          </div>
        )}

        {/* Projects */}
        {!loading && projects.length > 0 && (
          <div className="grid gap-5 lg:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={project.featured || index === 0}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && projects.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
            <p className="text-gray-500">
              Projects will be updated soon.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}

export default Projects;