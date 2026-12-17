import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import AILab from "./components/AILab";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Content from "./components/Content";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

const API_URL = "http://127.0.0.1:8000";

function Portfolio() {
  const [home, setHome] = useState(null);

  useEffect(() => {
    const loadHome = async () => {
      try {
        const response = await fetch(`${API_URL}/api/home/`);

        if (!response.ok) {
          throw new Error("Failed to load home settings");
        }

        const data = await response.json();
        setHome(data);

        // Browser tab title
        if (data?.page_title) {
          document.title = data.page_title;
        }

        // SEO description
        if (data?.page_description) {
          let descriptionTag = document.querySelector(
            'meta[name="description"]'
          );

          if (!descriptionTag) {
            descriptionTag = document.createElement("meta");
            descriptionTag.setAttribute("name", "description");
            document.head.appendChild(descriptionTag);
          }

          descriptionTag.setAttribute(
            "content",
            data.page_description
          );
        }
      } catch (error) {
        console.error("Failed to load Home settings:", error);
      }
    };

    loadHome();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <AILab />
        <Education />
        <Certifications />
        <Content />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Portfolio */}
        <Route path="/" element={<Portfolio />} />

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard/*"
          element={<AdminDashboard />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;