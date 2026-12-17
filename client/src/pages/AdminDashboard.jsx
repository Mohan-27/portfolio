import { useEffect } from "react";
import {
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

import AdminSidebar from "../components/admin/AdminSidebar";
import AdminHeader from "../components/admin/AdminHeader";
import DashboardHome from "../components/admin/DashboardHome";

import SkillManager from "../components/admin/SkillManager";
import CertificationManager from "../components/admin/CertificationManager";
import ProjectManager from "../components/admin/ProjectManager";
import ProfileManager from "../components/admin/ProfileManager";
import EducationManager from "../components/admin/EducationManager";
import AILabManager from "../components/admin/AILabManager";
import ContentManager from "../components/admin/ContentManager";
import ContactManager from "../components/admin/ContactManager";
import HomeManager from "../components/admin/HomeManager";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const token = localStorage.getItem("admin_token");

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
    }
  }, [token, navigate]);

  const logout = () => {
    localStorage.removeItem("admin_token");
    navigate("/admin/login");
  };

  if (!token) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black text-white">

      {/* Sidebar */}
      <AdminSidebar onLogout={logout} />

      {/* Main */}
      <div className="ml-64 min-h-screen">

        <AdminHeader
          title="Portfolio Dashboard"
          description="Manage your personal portfolio"
        />

        <main className="p-8">

          <Routes>
            <Route path="home" element={<HomeManager />} />
            {/* Dashboard */}
            <Route
              index
              element={<DashboardHome />}
            />

            {/* Temporary pages */}
            <Route
              path="profile"
              element={<ProfileManager />}
            />

            <Route
              path="skills"
              element={<SkillManager />}
            />

            <Route
              path="projects"
              element={<ProjectManager />}
            />

            <Route
              path="certifications"
              element={<CertificationManager />}
            />

            <Route
              path="education"
              element={<EducationManager />}
            />

            <Route
              path="ai-lab"
              element={<AILabManager />}
            />

            <Route
              path="content"
              element={<ContentManager />}
            />

            <Route
              path="contact"
              element={<ContactManager />}
            />

          </Routes>

        </main>
      </div>
    </div>
  );
}


function ComingSoon({ title }) {
  return (
    <div>
      <h1 className="text-3xl font-bold">
        {title}
      </h1>

      <p className="text-gray-500 mt-3">
        This management section will be added next.
      </p>
    </div>
  );
}