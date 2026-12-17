function Footer() {
  const footerLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "AI Lab", href: "#ai-lab" },
    { name: "Content", href: "#content" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="border-t border-white/10">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Main Footer */}
        <div className="flex flex-col gap-10 py-12 md:flex-row md:items-start md:justify-between">

          {/* Brand */}
          <div className="max-w-sm">

            <a
              href="#home"
              className="text-xl font-bold tracking-wider"
            >
              MOHAN<span className="text-cyan-400">.</span>
            </a>

            <p className="mt-4 text-sm leading-6 text-gray-600">
              AI/ML student, developer, and technology content creator
              exploring the intersection of intelligent systems and
              visual learning.
            </p>

          </div>

          {/* Navigation */}
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-gray-600">
              Navigate
            </p>

            <div className="grid grid-cols-2 gap-x-10 gap-y-3">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-gray-500 transition-colors hover:text-white"
                >
                  {link.name}
                </a>
              ))}
            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-3 border-t border-white/5 py-6 text-xs text-gray-600 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} BOYA MOHAN
          </p>

          <p>
            “The only way to do great work is to love what you do.”
          </p>

          <a
            href="#home"
            className="transition-colors hover:text-cyan-400"
          >
            Back to top ↑
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;