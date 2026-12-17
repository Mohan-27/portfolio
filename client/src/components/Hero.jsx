import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

export default function Home() {
  const [profile, setProfile] = useState(null);
  const [home, setHome] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================================================
  // LOAD PROFILE + HOME DATA
  // =========================================================

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [profileResponse, homeResponse] = await Promise.all([
          fetch(`${API_URL}/api/profile/`),
          fetch(`${API_URL}/api/home/`),
        ]);

        // -----------------------------
        // PROFILE
        // -----------------------------

        if (profileResponse.ok) {
          const profileData = await profileResponse.json();

          console.log("PROFILE DATA:", profileData);

          setProfile(profileData);
        } else {
          console.error(
            "Profile API error:",
            profileResponse.status
          );

          setProfile(null);
        }

        // -----------------------------
        // HOME
        // -----------------------------

        if (homeResponse.ok) {
          const homeData = await homeResponse.json();

          console.log("HOME DATA:", homeData);

          setHome(homeData);
        } else {
          console.error(
            "Home API error:",
            homeResponse.status
          );

          setHome(null);
        }
      } catch (error) {
        console.error(
          "Failed to load homepage data:",
          error
        );

        setProfile(null);
        setHome(null);
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  // =========================================================
  // NAME
  // =========================================================

  const nameParts =
    profile?.name?.trim().split(/\s+/) || [];

  const firstName = nameParts[0] || "";

  const remainingName =
    nameParts.slice(1).join(" ");

  // =========================================================
  // TECHNOLOGIES
  // =========================================================

  const technologies = home?.technologies
    ? home.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  // =========================================================
  // HERO LABELS
  // =========================================================

  const heroLabels = home?.hero_labels
    ? home.hero_labels
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  // =========================================================
  // AVAILABILITY
  // =========================================================

  const availabilityText =
    home?.availability_text ||
    "Open to AI/ML Opportunities";

  // =========================================================
  // BUTTONS
  // =========================================================

  const primaryButtonText =
    home?.primary_button_text ||
    "Explore My Projects";

  const primaryButtonLink =
    home?.primary_button_link ||
    "#projects";

  const secondaryButtonText =
    home?.secondary_button_text ||
    "Let's Connect";

  const secondaryButtonLink =
    home?.secondary_button_link ||
    "#contact";

  // =========================================================
  // HERO BADGE
  // =========================================================

  const heroBadge =
    home?.hero_badge ||
    "Building Intelligent Systems";

  // =========================================================
  // LOADING SCREEN
  // =========================================================

  if (loading) {
    return (
      <section
        id="home"
        className="flex min-h-[calc(100vh-84px)] items-center justify-center bg-black text-white"
      >
        <div className="flex items-center gap-3">

          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-cyan-400" />

          <span className="text-sm text-gray-500">
            Loading...
          </span>

        </div>
      </section>
    );
  }

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-84px)] overflow-hidden bg-black text-white"
    >

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* Main cyan glow */}

        <div className="absolute left-[62%] top-[32%] h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.055] blur-[120px]" />

        {/* Right glow */}

        <div className="absolute right-[0%] top-[45%] h-[300px] w-[300px] rounded-full bg-cyan-500/[0.035] blur-[100px]" />

        {/* Bottom glow */}

        <div className="absolute bottom-[-100px] left-[20%] h-[280px] w-[280px] rounded-full bg-cyan-400/[0.025] blur-[100px]" />

      </div>

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="relative mx-auto grid min-h-[calc(100vh-84px)] w-full max-w-[1450px] items-center px-6 py-8 sm:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:px-12 lg:py-6 xl:px-16">

        {/* =================================================
            LEFT SIDE
        ================================================= */}

        <div className="relative z-20">

          {/* =================================================
              OPEN TO WORK
          ================================================= */}

          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/70 px-5 py-2.5 shadow-[0_0_25px_rgba(34,211,238,0.04)] backdrop-blur-xl">

            {/* Green status */}

            <span className="relative flex h-2.5 w-2.5">

              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />

              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />

            </span>

            {/* Text */}

            <span className="text-sm font-medium text-gray-300">
              {availabilityText}
            </span>

          </div>

          {/* =================================================
              HERO BADGE
          ================================================= */}

          <div className="mb-5 flex items-center gap-2">

            <span className="h-px w-5 bg-cyan-400" />

            <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-cyan-400 sm:text-xs">
              {heroBadge}
            </span>

          </div>

          {/* =================================================
              NAME
          ================================================= */}

          {profile?.name && (
            <h1 className="whitespace-nowrap text-[3.4rem] font-bold leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-[4.3rem] xl:text-[4.8rem]">

              <span className="text-white">
                {firstName}
              </span>

              {remainingName && (
                <>
                  {" "}

                  <span className="bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
                    {remainingName}
                  </span>

                </>
              )}

            </h1>
          )}

          {/* =================================================
              PROFESSIONAL TITLE
          ================================================= */}

          {profile?.title && (
            <h2 className="mt-5 text-2xl font-medium tracking-tight text-gray-200 sm:text-[1.75rem]">
              {profile.title}
            </h2>
          )}

          {/* =================================================
              ABOUT
          ================================================= */}

          {profile?.about && (
            <p className="mt-5 max-w-[670px] text-[15px] leading-7 text-gray-400 sm:text-base sm:leading-7">
              {profile.about}
            </p>
          )}

          {/* =================================================
              BUTTONS
          ================================================= */}

          <div className="mt-7 flex flex-wrap items-center gap-4">

            {/* Primary button */}

            <a
              href={primaryButtonLink}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.03] hover:bg-cyan-300"
            >

              <span>
                {primaryButtonText}
              </span>

              <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>

            </a>

            {/* Secondary button */}

            <a
              href={secondaryButtonLink}
              className="inline-flex items-center rounded-full border border-white/20 bg-transparent px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/[0.04]"
            >
              {secondaryButtonText}
            </a>

          </div>

          {/* =================================================
              TECHNOLOGIES
          ================================================= */}

          {technologies.length > 0 && (
            <div className="mt-8">

              <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.3em] text-gray-500 sm:text-[11px]">
                Currently working with
              </p>

              <div className="flex max-w-[720px] flex-wrap gap-2.5">

                {technologies
                  .slice(0, 6)
                  .map((technology, index) => (
                    <span
                      key={`${technology}-${index}`}
                      className="rounded-full border border-white/15 bg-white/[0.015] px-3.5 py-2 text-xs font-medium text-gray-400 transition-all duration-300 hover:border-cyan-400/40 hover:text-cyan-300"
                    >
                      {technology}
                    </span>
                  ))}

              </div>

            </div>
          )}

          {/* =================================================
              PROFILE EMPTY STATE
          ================================================= */}

          {!profile && (
            <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-5">

              <p className="text-sm text-gray-500">
                Profile information will be updated soon.
              </p>

            </div>
          )}

        </div>

        {/* =================================================
            RIGHT SIDE — PROFILE PHOTO
        ================================================= */}

        <div className="relative flex min-h-[480px] items-center justify-center lg:min-h-[520px]">

          {/* =================================================
              PHOTO GLOW
          ================================================= */}

          <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.06] blur-[100px]" />

          {/* =================================================
              IMAGE CARD
          ================================================= */}

          <div className="relative z-10 w-[290px] sm:w-[320px] lg:w-[345px] xl:w-[360px]">

            {/* Outer border */}

            <div className="rounded-[28px] border border-cyan-400/20 bg-white/[0.025] p-3 shadow-[0_0_70px_rgba(34,211,238,0.08)] backdrop-blur-xl">

              {/* Image */}

              <div className="h-[370px] overflow-hidden rounded-[20px] border border-white/10 bg-zinc-900">

                <img
                  src="/image.png"
                  alt="BOYA MOHAN"
                  className="h-full w-full object-cover object-[center_12%]"
                />

              </div>

            </div>

          </div>

          {/* =================================================
              AI / ML LABEL
          ================================================= */}

          {heroLabels[0] && (
            <div className="absolute right-[-2px] top-[19%] z-30 rounded-xl border border-cyan-400/30 bg-black/80 px-5 py-3 shadow-[0_0_25px_rgba(34,211,238,0.08)] backdrop-blur-xl">

              <div className="flex items-center gap-3">

                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />

                <span className="text-xs font-medium text-gray-300">
                  {heroLabels[0]}
                </span>

              </div>

            </div>
          )}

          {/* =================================================
              COMPUTER VISION LABEL
          ================================================= */}

          {heroLabels[1] && (
            <div className="absolute bottom-[20%] left-[-5px] z-30 rounded-xl border border-cyan-400/30 bg-black/80 px-5 py-3 shadow-[0_0_25px_rgba(34,211,238,0.08)] backdrop-blur-xl">

              <div className="flex items-center gap-3">

                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />

                <span className="text-xs font-medium text-gray-300">
                  {heroLabels[1]}
                </span>

              </div>

            </div>
          )}

          {/* =================================================
              GENERATIVE AI LABEL
          ================================================= */}

          {heroLabels[2] && (
            <div className="absolute bottom-[10%] right-[4%] z-30 rounded-xl border border-cyan-400/30 bg-black/80 px-5 py-3 shadow-[0_0_25px_rgba(34,211,238,0.08)] backdrop-blur-xl">

              <div className="flex items-center gap-3">

                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />

                <span className="text-xs font-medium text-gray-300">
                  {heroLabels[2]}
                </span>

              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}