import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "AI Lab", href: "#ai-lab" },
    { name: "Education", href: "#education" },
    { name: "Certifications", href: "#certifications" },
    { name: "Content", href: "#content" },
    { name: "Contact", href: "#contact" },
  ];

  const goToAdminLogin = () => {
    setIsOpen(false);
    navigate("/admin/login");
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* Logo */}
        <a
          href="#home"
          className="text-xl font-bold tracking-wider"
        >
          <span className="text-white">MOHAN</span>
          <span className="text-cyan-400">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm text-gray-400 transition-colors duration-300 hover:text-white"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 md:flex">

          {/* Admin Login */}
          <button
            onClick={goToAdminLogin}
            className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-cyan-400/60 hover:bg-cyan-400/10 hover:text-cyan-300"
          >
            Admin
          </button>

          {/* Resume */}
          <a
            href="/resume/MOHAN.pdf"
            className="rounded-full border border-cyan-400/40 px-5 py-2 text-sm font-medium text-cyan-300 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400/10"
          >
            Resume
          </a>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-300 md:hidden"
          aria-label="Toggle navigation"
        >
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-white"></span>
            <span className="block h-0.5 w-6 bg-white"></span>
            <span className="block h-0.5 w-6 bg-white"></span>
          </div>
        </button>

      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-white/10 bg-black px-6 py-6 md:hidden">
          <div className="flex flex-col gap-5">

            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-300 transition-colors hover:text-cyan-400"
              >
                {item.name}
              </a>
            ))}

            {/* Mobile Admin Login */}
            <button
              onClick={goToAdminLogin}
              className="w-fit rounded-full border border-cyan-400/40 px-5 py-2 text-sm font-medium text-cyan-300 transition-all hover:border-cyan-400 hover:bg-cyan-400/10"
            >
              Admin Login
            </button>

            {/* Mobile Resume */}
            <a
              href="/resume/resume.pdf"
              className="w-fit rounded-full border border-white/15 px-5 py-2 text-sm text-gray-300"
            >
              Download Resume
            </a>

          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;