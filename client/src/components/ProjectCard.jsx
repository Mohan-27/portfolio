function ProjectCard({ project, featured = false }) {
  const API_URL = "http://127.0.0.1:8000";

  // Convert relative backend image URL into a complete URL
  const imageUrl = project.image_url
    ? project.image_url.startsWith("http")
      ? project.image_url
      : `${API_URL}${project.image_url}`
    : null;

  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/30 hover:bg-white/[0.04] ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      {/* Glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* ================= PROJECT IMAGE ================= */}
      {imageUrl && (
        <div className="relative overflow-hidden border-b border-white/10">
          <img
            src={imageUrl}
            alt={project.title || "Project image"}
            className={`
              w-full
              object-cover
              transition-transform
              duration-700
              group-hover:scale-105
              ${
                featured
                  ? "h-72 sm:h-80"
                  : "h-56 sm:h-64"
              }
            `}
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />

          {/* Image Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          {/* Category on Image */}
          <div className="absolute left-6 top-6">
            <span className="rounded-full border border-cyan-400/30 bg-black/70 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-cyan-300 backdrop-blur-md">
              {project.category || "Project"}
            </span>
          </div>
        </div>
      )}

      <div className="relative p-7 sm:p-8">

        {/* Top Row */}
        <div className="flex items-start justify-between gap-4">

          <div>
            {/* Category */}
            {!imageUrl && (
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-400">
                {project.category || "Project"}
              </p>
            )}

            {/* Title */}
            <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              {project.title || "Untitled Project"}
            </h3>
          </div>

          {/* Project Number */}
          <span className="shrink-0 text-sm text-gray-700">
            {String(project.id).padStart(2, "0")}
          </span>

        </div>

        {/* Description */}
        <p className="mt-6 max-w-2xl leading-7 text-gray-400">
          {project.description || "No description available."}
        </p>

        {/* Technologies */}
        {Array.isArray(project.technologies) &&
          project.technologies.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-2">
              {project.technologies.map((technology, index) => (
                <span
                  key={`${technology}-${index}`}
                  className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs text-gray-400 transition-colors hover:border-cyan-400/30 hover:text-cyan-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          )}

        {/* Bottom */}
        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          {/* Status */}
          <span className="flex items-center gap-2 text-xs text-gray-500">
            <span
              className={`h-2 w-2 rounded-full ${
                project.status === "Completed"
                  ? "bg-green-400"
                  : "bg-yellow-400"
              }`}
            />

            {project.status || "In Development"}
          </span>

          {/* Links */}
          <div className="flex flex-wrap gap-3">

            {/* GitHub */}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 px-4 py-2 text-xs text-gray-400 transition hover:border-white/30 hover:text-white"
              >
                GitHub
              </a>
            )}

            {/* Live Demo */}
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-cyan-300"
              >
                Live Demo →
              </a>
            )}

          </div>
        </div>

      </div>
    </article>
  );
}

export default ProjectCard;