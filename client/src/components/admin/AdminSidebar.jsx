import { NavLink } from "react-router-dom";

const menuItems = [
  {
    name: "Home",
    path: "/admin/dashboard/home",
    icon: "⌂",
  },
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: "▦",
  },
  {
    name: "Profile",
    path: "/admin/dashboard/profile",
    icon: "◉",
  },
  {
    name: "Skills",
    path: "/admin/dashboard/skills",
    icon: "✦",
  },
  {
    name: "Projects",
    path: "/admin/dashboard/projects",
    icon: "▣",
  },
  {
    name: "Certificates",
    path: "/admin/dashboard/certifications",
    icon: "▤",
  },
  {
    name: "Education",
    path: "/admin/dashboard/education",
    icon: "◆",
  },
  {
    name: "AI Lab",
    path: "/admin/dashboard/ai-lab",
    icon: "◇",
  },
  {
    name: "Content",
    path: "/admin/dashboard/content",
    icon: "◎",
  },
  {
    name: "Contact",
    path: "/admin/dashboard/contact",
    icon: "✉",
  },
];

export default function AdminSidebar({ onLogout }) {
  return (
    <aside className="fixed left-0 top-0 z-50 h-screen w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col">

      {/* Logo */}
      <div className="h-20 px-6 flex items-center border-b border-zinc-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            MOHAN<span className="text-cyan-400">.</span>
          </h1>

          <p className="text-xs text-gray-600 mt-1">
            Portfolio Admin
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/admin/dashboard"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                isActive
                  ? "bg-cyan-400/10 text-cyan-400 border border-cyan-400/20"
                  : "text-gray-500 hover:text-white hover:bg-zinc-900"
              }`
            }
          >
            <span className="w-5 text-center">
              {item.icon}
            </span>

            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-zinc-800">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-500 hover:text-red-400 hover:bg-red-400/5 transition"
        >
          <span>↪</span>
          Logout
        </button>
      </div>
    </aside>
  );
}