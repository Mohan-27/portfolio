import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

function Contact() {
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContact = async () => {
      try {
        const response = await fetch(`${API_URL}/api/contact/`);

        if (!response.ok) {
          throw new Error("Failed to fetch contact information");
        }

        const data = await response.json();

        setContact(data || null);
      } catch (error) {
        console.error("Failed to load contact:", error);
        setContact(null);
      } finally {
        setLoading(false);
      }
    };

    loadContact();
  }, []);

  const socialLinks = contact
    ? [
        contact.github_url && {
          name: "GitHub",
          href: contact.github_url,
          label: "Projects & Code",
        },

        contact.linkedin_url && {
          name: "LinkedIn",
          href: contact.linkedin_url,
          label: "Professional Network",
        },

        contact.instagram_url && {
          name: "Instagram",
          href: contact.instagram_url,
          label: "Instagram Profile",
        },
      ].filter(Boolean)
    : [];

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 py-24 sm:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Loading */}
        {loading && (
          <div className="py-10 text-center text-sm text-gray-500">
            Loading contact information...
          </div>
        )}

        {/* No Contact Data */}
        {!loading && !contact && (
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-10 text-center">
            <p className="text-gray-500">
              Contact information will be updated soon.
            </p>
          </div>
        )}

        {/* Contact Content */}
        {!loading && contact && (
          <>
            {/* Main Contact */}
            <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">

              {/* Left */}
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
                  Contact
                </p>

                <h2 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
                  {contact.heading || "Let's connect."}
                </h2>

                {contact.description && (
                  <p className="mt-7 max-w-2xl text-base leading-8 text-gray-500 sm:text-lg">
                    {contact.description}
                  </p>
                )}

                {/* Email */}
                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-10 inline-flex items-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-cyan-300"
                  >
                    Send me an email →
                  </a>
                )}
              </div>

              {/* Right - Social Links */}
              {socialLinks.length > 0 && (
                <div className="flex flex-col justify-end">

                  <p className="mb-5 text-xs uppercase tracking-[0.25em] text-gray-600">
                    Find me online
                  </p>

                  <div className="space-y-3">

                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 transition-all duration-300 hover:border-cyan-400/30 hover:bg-white/[0.04]"
                      >
                        <div>
                          <p className="text-sm font-medium text-gray-300">
                            {social.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-600">
                            {social.label}
                          </p>
                        </div>

                        <span className="text-gray-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-cyan-400">
                          ↗
                        </span>
                      </a>
                    ))}

                  </div>

                </div>
              )}

            </div>

            {/* Availability */}
            <div className="mt-20 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-green-400" />

                <span className="text-sm text-gray-400">
                  Currently learning, building & exploring AI
                </span>
              </div>

              <span className="text-xs uppercase tracking-[0.2em] text-gray-600">
                Open to opportunities
              </span>

            </div>
          </>
        )}

      </div>
    </section>
  );
}

export default Contact;