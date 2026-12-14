import React, { useState } from "react";

export default function HeroSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050816] text-white selection:bg-sky-500/30 selection:text-sky-200">
      {/* Load Font Dream Avenue, Plus Jakarta Sans & JetBrains Mono */}
      <style>{`
        @font-face {
          font-family: 'Dream Avenue';
          src: url('/assets/fonts/DreamAvenue.woff2') format('woff2'),
               url('/assets/fonts/DreamAvenue.ttf') format('truetype'),
               url('https://db.onlinewebfonts.com/t/5da49843f66caf14799662bd12aa55a2.woff2') format('woff2');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }

        .font-dream {
          font-family: 'Dream Avenue', 'Cormorant Garamond', Georgia, serif;
          font-feature-settings: "liga" 1, "dlig" 1, "calt" 1;
        }

        @keyframes floatSatellite {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(-3deg);
          }
          50% {
            transform: translate3d(8px, -14px, 0) rotate(4deg);
          }
        }

        .animate-satellite-float {
          animation: floatSatellite 6s ease-in-out infinite;
        }
      `}</style>

      {/* Cosmic Starry Night & Clouds Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/assets/aistudio/Screenshot_2026-10-28_214151.png_581fd1b1_2fd632d7.jpg"
          alt=""
          className="h-full w-full object-cover object-bottom opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050816]/60 via-[#050816]/20 to-[#050816]" />
      </div>

      {/* 1. NAVBAR: Fixed di atas dengan efek glassmorphism (backdrop-blur-md bg-white/5) */}
      <header className="fixed top-0 left-0 right-0 z-50 h-20 border-b border-white/10 bg-white/5 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 md:px-12">
          {/* Logo di kiri */}
          <a
            href="#hero"
            className="text-xl font-bold tracking-tight text-white transition hover:text-sky-300"
          >
            mukaromah
          </a>

          {/* Nav links & Tombol Contact pill di kanan */}
          <div className="hidden items-center gap-9 md:flex">
            <nav aria-label="Main Navigation">
              <ul className="flex items-center gap-8 text-sm font-semibold lowercase tracking-wide text-slate-200">
                <li>
                  <a
                    href="#about"
                    className="transition hover:text-white hover:drop-shadow-[0_0_12px_rgba(125,211,252,0.7)]"
                  >
                    about
                  </a>
                </li>
                <li>
                  <a
                    href="#work"
                    className="transition hover:text-white hover:drop-shadow-[0_0_12px_rgba(125,211,252,0.7)]"
                  >
                    work
                  </a>
                </li>
                <li>
                  <a
                    href="#experience"
                    className="transition hover:text-white hover:drop-shadow-[0_0_12px_rgba(125,211,252,0.7)]"
                  >
                    experience
                  </a>
                </li>
              </ul>
            </nav>

            <a
              href="#contact"
              className="rounded-full border border-sky-300/40 bg-white/5 px-5 py-2 text-sm font-semibold text-white shadow-[0_0_18px_rgba(56,189,248,0.25)] transition hover:-translate-y-0.5 hover:border-sky-300/80 hover:bg-sky-400/15 hover:shadow-[0_0_26px_rgba(56,189,248,0.45)]"
            >
              Contact
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="flex flex-col items-end justify-center gap-1.5 p-2 text-white md:hidden"
          >
            <span className="block h-0.5 w-6 rounded-full bg-white" />
            <span className="block h-0.5 w-6 rounded-full bg-white" />
            <span className="block h-0.5 w-6 rounded-full bg-white" />
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="border-b border-white/10 bg-[#050816]/95 px-6 py-6 backdrop-blur-xl md:hidden">
            <ul className="flex flex-col gap-4 text-base font-medium lowercase text-slate-200">
              <li>
                <a href="#about" onClick={() => setMobileMenuOpen(false)}>
                  about
                </a>
              </li>
              <li>
                <a href="#work" onClick={() => setMobileMenuOpen(false)}>
                  work
                </a>
              </li>
              <li>
                <a href="#experience" onClick={() => setMobileMenuOpen(false)}>
                  experience
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-block rounded-full border border-sky-300/40 bg-white/5 px-5 py-2 text-sm font-semibold text-white shadow-[0_0_18px_rgba(56,189,248,0.25)]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        )}
      </header>

      {/* 2. LAYOUT HERO: Grid 2 kolom di layar desktop */}
      <section
        id="hero"
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-24 pb-0 md:px-12"
      >
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* KOLOM KIRI */}
          <div className="z-20 flex flex-col items-start py-8 lg:col-span-7">
            {/* Badge kecil monospace */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-sky-300/25 bg-white/5 px-4 py-1.5 font-mono text-xs font-medium tracking-wider text-slate-200 shadow-[0_0_20px_rgba(56,189,248,0.12)] backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
              <span>Hi, I am Mukaromah</span>
            </div>

            {/* Heading utama serif elegan (Dream Avenue) dengan efek text-gradient */}
            <h1 className="font-dream mb-6 bg-gradient-to-r from-white via-slate-100 to-sky-300 bg-clip-text text-5xl leading-[0.98] font-normal tracking-tight text-transparent drop-shadow-[0_0_25px_rgba(125,211,252,0.35)] sm:text-6xl xl:text-7xl">
              Data Engineer &amp;
              <br />
              Researcher
            </h1>

            {/* Paragraf deskripsi text-slate-300 */}
            <p className="mb-9 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Informatics Engineering student at Universitas Negeri Malang,
              crafting thoughtful web architectures, IoT &amp; autonomous
              robotics research, organizational governance, and cross-border
              academic collaboration.
            </p>

            {/* 2 Tombol CTA */}
            <div className="flex flex-wrap items-center gap-4">
              {/* CTA 1: Explore Projects (Solid Cyan/Indigo Glow) */}
              <a
                href="#work"
                className="inline-flex items-center gap-2.5 rounded-full border border-cyan-200/40 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(6,182,212,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_0_38px_rgba(56,189,248,0.7)]"
              >
                <span>Explore Projects</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              {/* CTA 2: Download CV (Glass Outline) */}
              <a
                href="/assets/aistudio/CV_Mukaromah_OIA_f28ce201.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="CV_Mukaromah_OIA.pdf"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-sky-300/60 hover:bg-white/10 hover:text-white hover:shadow-[0_0_22px_rgba(125,211,252,0.25)]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path
                    d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points="7 10 12 15 17 10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="12"
                    y1="15"
                    x2="12"
                    y2="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* 3. KOLOM KANAN: Area gambar potret, glow biru lembut di belakang bulan, animasi satelit, & bottom gradient overlay */}
          <div className="relative flex items-end justify-center lg:col-span-5">
            <div className="relative flex min-h-[480px] w-full max-w-[520px] items-end justify-center sm:min-h-[580px]">
              {/* Efek Glow Biru Lembut di Belakang Bulan */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[12%] left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-400/35 blur-[64px] sm:h-96 sm:w-96"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 right-4 h-72 w-52 rotate-[30deg] rounded-full bg-blue-500/30 blur-[48px]"
              />

              {/* Ikon/Gambar Satelit dengan Animasi Floating Halus (CSS Keyframes) */}
              <div
                aria-hidden="true"
                className="animate-satellite-float pointer-events-none absolute top-[5%] left-[14%] z-30 w-28 drop-shadow-[0_8px_22px_rgba(56,189,248,0.5)] sm:w-36"
              >
                <svg
                  viewBox="0 0 160 110"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-auto w-full"
                >
                  <g transform="rotate(28 80 55)">
                    <rect
                      x="6"
                      y="44"
                      width="52"
                      height="20"
                      rx="2"
                      fill="#1E3A5F"
                      stroke="#7DD3FC"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="19"
                      y1="44"
                      x2="19"
                      y2="64"
                      stroke="#38BDF8"
                      strokeWidth="0.8"
                      strokeOpacity="0.7"
                    />
                    <line
                      x1="32"
                      y1="44"
                      x2="32"
                      y2="64"
                      stroke="#38BDF8"
                      strokeWidth="0.8"
                      strokeOpacity="0.7"
                    />
                    <line
                      x1="45"
                      y1="44"
                      x2="45"
                      y2="64"
                      stroke="#38BDF8"
                      strokeWidth="0.8"
                      strokeOpacity="0.7"
                    />
                    <line
                      x1="6"
                      y1="54"
                      x2="58"
                      y2="54"
                      stroke="#38BDF8"
                      strokeWidth="0.8"
                      strokeOpacity="0.7"
                    />
                    <rect
                      x="102"
                      y="44"
                      width="52"
                      height="20"
                      rx="2"
                      fill="#1E3A5F"
                      stroke="#7DD3FC"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="115"
                      y1="44"
                      x2="115"
                      y2="64"
                      stroke="#38BDF8"
                      strokeWidth="0.8"
                      strokeOpacity="0.7"
                    />
                    <line
                      x1="128"
                      y1="44"
                      x2="128"
                      y2="64"
                      stroke="#38BDF8"
                      strokeWidth="0.8"
                      strokeOpacity="0.7"
                    />
                    <line
                      x1="141"
                      y1="44"
                      x2="141"
                      y2="64"
                      stroke="#38BDF8"
                      strokeWidth="0.8"
                      strokeOpacity="0.7"
                    />
                    <line
                      x1="102"
                      y1="54"
                      x2="154"
                      y2="54"
                      stroke="#38BDF8"
                      strokeWidth="0.8"
                      strokeOpacity="0.7"
                    />
                    <line
                      x1="58"
                      y1="54"
                      x2="66"
                      y2="54"
                      stroke="#CBD5E1"
                      strokeWidth="2.2"
                    />
                    <line
                      x1="94"
                      y1="54"
                      x2="102"
                      y2="54"
                      stroke="#CBD5E1"
                      strokeWidth="2.2"
                    />
                    <rect
                      x="65"
                      y="40"
                      width="30"
                      height="28"
                      rx="5"
                      fill="#E2E8F0"
                      stroke="#94A3B8"
                      strokeWidth="1.4"
                    />
                    <rect
                      x="70"
                      y="45"
                      width="20"
                      height="18"
                      rx="3"
                      fill="#94A3B8"
                    />
                    <ellipse
                      cx="80"
                      cy="34"
                      rx="10"
                      ry="4.5"
                      fill="#F8FAFC"
                      stroke="#64748B"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="80"
                      y1="34"
                      x2="80"
                      y2="25"
                      stroke="#38BDF8"
                      strokeWidth="1.5"
                    />
                    <circle cx="80" cy="24" r="2.5" fill="#38BDF8" />
                  </g>
                </svg>
              </div>

              {/* Area Gambar Potret & Bulan */}
              <div className="relative z-20 h-[480px] w-full overflow-hidden rounded-t-3xl sm:h-[580px]">
                <img
                  src="/assets/aistudio/Screenshot_2026-10-28_214151_40cc9f5b.png"
                  alt="Mukaromah — Data Engineer & Researcher"
                  className="pointer-events-none absolute -top-[14%] -left-[127%] h-[115%] w-auto max-w-none select-none object-cover"
                />

                {/* Bottom Gradient Overlay agar bagian bawah foto menyatu halus dengan halaman */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-t from-[#050816] via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}