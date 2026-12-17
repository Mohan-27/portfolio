import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

export default function DashboardHome() {
  const token = localStorage.getItem("admin_token");

  const [stats, setStats] = useState({
    projects: 0,
    skills: 0,
    certifications: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [projectsResponse, skillsResponse, certificationsResponse] =
        await Promise.all([
          fetch(`${API_URL}/api/projects/admin`, { headers }),
          fetch(`${API_URL}/api/skills/admin`, { headers }),
          fetch(`${API_URL}/api/certifications/admin`, { headers }),
        ]);

      const projects = await projectsResponse.json();
      const skills = await skillsResponse.json();
      const certifications = await certificationsResponse.json();

      setStats({
        projects: projects.length,
        skills: skills.length,
        certifications: certifications.length,
      });
    } catch (error) {
      console.error("Failed to load dashboard statistics:", error);
    }
  };

  const cards = [
    {
      title: "Projects",
      value: stats.projects,
      description: "Portfolio projects",
      icon: "▣",
    },
    {
      title: "Skills",
      value: stats.skills,
      description: "Technical skills",
      icon: "✦",
    },
    {
      title: "Certificates",
      value: stats.certifications,
      description: "Certifications",
      icon: "▤",
    },
  ];

  return (
    <div>
      {/* Welcome */}
      <div className="mb-10">
        <p className="text-cyan-400 text-sm mb-2">
          ADMIN PANEL
        </p>

        <h1 className="text-4xl font-bold">
          Welcome back, Mohan.
        </h1>

        <p className="text-gray-500 mt-3">
          Manage your portfolio content from one place.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 text-sm">
                  {card.title}
                </p>

                <p className="text-4xl font-bold mt-3">
                  {card.value}
                </p>

                <p className="text-xs text-gray-600 mt-2">
                  {card.description}
                </p>
              </div>

              <div className="w-10 h-10 rounded-lg bg-cyan-400/10 text-cyan-400 flex items-center justify-center">
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-5">
          Quick Management
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <a
            href="/admin/dashboard/projects"
            className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-cyan-400/40 transition"
          >
            <h3 className="font-semibold">
              Manage Projects
            </h3>

            <p className="text-gray-600 text-sm mt-2">
              Add, edit or remove portfolio projects.
            </p>
          </a>

          <a
            href="/admin/dashboard/skills"
            className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-cyan-400/40 transition"
          >
            <h3 className="font-semibold">
              Manage Skills
            </h3>

            <p className="text-gray-600 text-sm mt-2">
              Update your technical skills and levels.
            </p>
          </a>

          <a
            href="/admin/dashboard/certifications"
            className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-cyan-400/40 transition"
          >
            <h3 className="font-semibold">
              Manage Certificates
            </h3>

            <p className="text-gray-600 text-sm mt-2">
              Add certificates and upload certificate images.
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}