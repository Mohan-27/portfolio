import { useEffect, useState } from "react";

import {
  FaPython,
  FaJava,
  FaJs,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGithub,
  FaGitAlt,
  FaDocker,
  FaCode,
  FaDatabase,
  FaServer,
  FaBrain,
} from "react-icons/fa";

const API_URL = "http://127.0.0.1:8000";

const skillIcons = {
  python: FaPython,
  java: FaJava,
  javascript: FaJs,
  js: FaJs,

  react: FaReact,
  html: FaHtml5,
  html5: FaHtml5,
  css: FaCss3Alt,
  css3: FaCss3Alt,

  node: FaNodeJs,
  nodejs: FaNodeJs,

  github: FaGithub,
  git: FaGitAlt,
  docker: FaDocker,

  sql: FaDatabase,
  database: FaDatabase,
  postgresql: FaDatabase,
  mysql: FaDatabase,
  mongodb: FaDatabase,

  fastapi: FaServer,
  api: FaServer,

  "machine learning": FaBrain,
  "deep learning": FaBrain,
  "generative ai": FaBrain,
  ai: FaBrain,

  default: FaCode,
};

function getSkillIcon(iconName) {
  if (!iconName) {
    return FaCode;
  }

  const key = iconName.toLowerCase().trim();

  return skillIcons[key] || FaCode;
}

function Skills() {
  const [skillGroups, setSkillGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSkills = async () => {
      try {
        const response = await fetch(`${API_URL}/api/skills/`);

        if (!response.ok) {
          throw new Error("Failed to fetch skills");
        }

        const data = await response.json();

        const publishedSkills = Array.isArray(data)
          ? data.filter((skill) => skill.is_published !== false)
          : [];

        const groupedSkills = publishedSkills.reduce((groups, skill) => {
          const category = skill.category || "Other";

          if (!groups[category]) {
            groups[category] = [];
          }

          groups[category].push(skill);

          return groups;
        }, {});

        const formattedGroups = Object.entries(groupedSkills)
          .map(([title, skills]) => ({
            title,
            skills: skills.sort(
              (a, b) =>
                (a.display_order || 0) - (b.display_order || 0)
            ),
          }))
          .sort((a, b) => a.title.localeCompare(b.title));

        setSkillGroups(formattedGroups);
      } catch (error) {
        console.error("Failed to load skills:", error);
        setSkillGroups([]);
      } finally {
        setLoading(false);
      }
    };

    loadSkills();
  }, []);

  return (
    <section
      id="skills"
      className="border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mb-16">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Skills
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Tools{" "}
            <span className="text-gray-500">
              I build with.
            </span>
          </h2>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-sm text-gray-500">
            Loading skills...
          </div>
        )}

        {/* Skill Groups */}
        {!loading && skillGroups.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:border-cyan-400/30 hover:bg-white/[0.04]"
              >
                <h3 className="text-xl font-semibold text-white">
                  {group.title}
                </h3>

                <div className="mt-6 flex flex-wrap gap-3">
                  {group.skills.map((skill) => {
                    const Icon = getSkillIcon(skill.icon);

                    return (
                      <div
                        key={skill.id}
                        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-sm text-gray-400 transition-all duration-300 hover:border-cyan-400/30 hover:text-white"
                      >
                        <Icon className="text-lg text-cyan-400" />

                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && skillGroups.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
            <p className="text-gray-500">
              Skills will be updated soon.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}

export default Skills;