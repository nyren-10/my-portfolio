import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import woodDesk from "../../assets/wood-desk.jpg";
import paperCream from "../../assets/paper-cream.jpg";
import TapeStrip from "../ui/TapeStrip";
import AvatarDoodleFallback from "../character/AvatarDoodle";
import { ArrowRightIcon, CloseIcon, GitHubIcon, ExternalLinkIcon } from "../ui/Icons";

/**
 * Restrained brass corner guard for the landscape hardcover sketchbook.
 */
function CornerGuard({ position }) {
  const map = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0 -scale-x-100",
    "bottom-left": "bottom-0 left-0 -scale-y-100",
    "bottom-right": "bottom-0 right-0 -scale-x-100 -scale-y-100",
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 44"
      className={`absolute ${map[position]} w-7 h-7 sm:w-9 sm:h-9 pointer-events-none z-30`}
      fill="none"
    >
      <defs>
        <linearGradient id="brassGuard" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d8b96e" />
          <stop offset="55%" stopColor="#a98038" />
          <stop offset="100%" stopColor="#6a4d1b" />
        </linearGradient>
      </defs>
      <path
        d="M0 0 L38 0 L38 6 C26 8, 12 18, 6 38 L0 38 Z"
        fill="url(#brassGuard)"
        opacity="0.92"
      />
      <circle cx="9" cy="9" r="1.8" fill="#3a280e" opacity="0.85" />
    </svg>
  );
}

/**
 * Hand-drawn ink underline stroke (feels drawn with a gel pen, not a flat div).
 */
function PenUnderline({ className = "w-full h-3", double = false }) {
  return (
    <svg viewBox="0 0 260 14" preserveAspectRatio="none" className={className} fill="none" aria-hidden="true">
      <path
        d="M2 7 C52 3, 120 10, 198 5 C224 4, 244 6, 258 5"
        stroke="#221f1c"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {double && (
        <path
          d="M14 11.5 C74 9.5, 148 12.5, 222 10"
          stroke="#5c554d"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.7"
        />
      )}
    </svg>
  );
}

const QUOTES = [
  "Click MY PROJECTS to open the desk and drag stuff around.",
  "I sketch data flows on paper first, mess them up, then redraw them.",
  "BusBuddy started because our college bus timings were pure guesswork.",
  "Omnitrix ran local Ollama models offline inside a private intranet.",
  "Jaipur road trip for Codefiesta 5.0 — 7th out of 250 teams.",
  "Animal Crossing, Pokémon, Minecraft, and late-night debugging.",
];

/**
 * Landscape sketchbook landing cover following Mayank's exact hand-drawn layout sketch:
 * - Top-left: self-portrait sketch + ABOUT ME button directly below
 * - Beside portrait: "Yo Wassup!!" + "I create blunders" + quiet identity line
 * - Left column: MY PROJECTS, EXPERIENCE, CERTIFICATES (no wrapped labels!)
 * - Right column: dashed ink circle with finger-guns character + tappable quote bubble
 * - Footer: minimal Resume & GitHub links
 */
export default function BookCoverLanding({
  onOpenProjects,
  onOpenAboutMe,
  onOpenExperience,
  onOpenGitHub,
  avatarSrc,
  characterSrc,
}) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [showCertificates, setShowCertificates] = useState(false);

  const cycleQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % QUOTES.length);
  };

  return (
    <div
      style={{ backgroundImage: `url(${woodDesk})` }}
      className="relative min-h-screen w-full surface-wood flex items-center justify-center p-3 sm:p-6 lg:p-8"
    >
      <div className="fixed inset-0 studio-vignette z-0" />

      {/* Landscape hardcover sketchbook */}
      <motion.div
        initial={{ opacity: 1, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[1120px] min-h-[600px] lg:h-[min(86vh,720px)] bg-[#2b1a12] p-1.5 sm:p-3 rounded-r-[12px] sm:rounded-r-[14px] rounded-l-[6px] shadow-book border border-[#4a3122] flex items-stretch z-10 overflow-hidden"
      >
        {/* Subtle brass corners on the hardcover */}
        <CornerGuard position="top-left" />
        <CornerGuard position="top-right" />
        <CornerGuard position="bottom-left" />
        <CornerGuard position="bottom-right" />

        {/* Leather spine along left edge */}
        <div
          aria-hidden="true"
          className="w-3.5 sm:w-9 spine-leather rounded-l-[4px] flex flex-col justify-between items-center py-8 shrink-0 border-r border-[#120a07] z-20"
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="hidden sm:flex flex-col items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#120906] ring-1 ring-[#a98038]/60" />
              <div className="w-px h-4 bg-[#c49d56]/35" />
            </div>
          ))}
        </div>

        {/* Stacked paper page edge along right side for book thickness */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-3 bottom-3 right-[6px] w-[7px] rounded-r-[2px] z-10"
          style={{
            background:
              "repeating-linear-gradient(90deg, #dfd5c0 0px, #f2ead9 1px, #cfc2a8 2px)",
          }}
        />

        {/* Inner cream cotton sketchbook spread (min-w-0 prevents flexbox horizontal overflow on mobile!) */}
        <div
          style={{ backgroundImage: `url(${paperCream})` }}
          className="relative flex-1 min-w-0 surface-paper rounded-r-[6px] sm:mr-[6px] flex flex-col justify-between overflow-y-auto studio-scroll px-4 sm:px-9 lg:px-12 py-5 sm:py-7 z-20"
        >
          {/* Soft gutter shadow near spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10"
            style={{
              background:
                "linear-gradient(90deg, rgba(35, 25, 20, 0.14) 0%, rgba(35, 25, 20, 0.03) 45%, transparent 100%)",
            }}
          />

          {/* Two quiet masking-tape strips on corners */}
          <TapeStrip className="hidden sm:block absolute top-2 left-12" width="w-16" height="h-4" rotation={-3} />
          <TapeStrip className="hidden sm:block absolute top-2.5 right-10" width="w-16" height="h-4" rotation={2.5} />

          {/* ===================================================== */}
          {/* TOP BAND: Portrait + ABOUT ME | "Yo Wassup!!"         */}
          {/* ===================================================== */}
          <header className="relative flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-7 pb-5 border-b border-[#221f1c]/14">
            <div className="flex flex-col items-center shrink-0">
              <button
                onClick={onOpenAboutMe}
                className="group relative w-[86px] h-[86px] sm:w-[98px] sm:h-[98px] bg-[#fcf8ef] p-1 border border-[#221f1c]/25 shadow-paper -rotate-[2deg] hover:rotate-0 transition-transform duration-200 cursor-pointer"
                title="Open About Me"
              >
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt="Mayank Teli sketch portrait"
                    className="w-full h-full object-cover ink-blend"
                  />
                ) : (
                  <AvatarDoodleFallback />
                )}
              </button>

              <button
                onClick={onOpenAboutMe}
                className="mt-2.5 px-3 py-1 bg-[#faf5ea] hover:bg-[#ece2cd] border border-[#221f1c]/75 font-mono text-[10.5px] font-medium tracking-[0.1em] uppercase text-[#221f1c] shadow-[1px_2px_0px_rgba(34,31,28,0.65)] active:translate-y-[1px] transition-all cursor-pointer"
              >
                About Me
              </button>
            </div>

            <div className="flex-1 text-center sm:text-left pt-0.5">
              <div className="inline-block">
                <h1 className="font-hand text-5xl sm:text-[58px] lg:text-[64px] font-bold text-[#1d1a16] leading-[0.94] tracking-[-0.01em]">
                  Yo Wassup!!
                </h1>
                <PenUnderline className="w-full h-3 -mt-0.5" />
              </div>

              <div className="mt-2">
                <div className="inline-block">
                  <p className="font-hand text-[26px] sm:text-[32px] text-[#3d3730] leading-tight">
                    I create blunders
                  </p>
                  <PenUnderline className="w-full h-2.5 -mt-0.5 opacity-85" double />
                </div>
              </div>

              <p className="mt-2.5 font-mono text-[11.5px] text-[#665e54]">
                Mayank Teli <span className="mx-1.5 opacity-50">·</span> B.Tech CS, Techno NJR, Udaipur
              </p>
            </div>
          </header>

          {/* ===================================================== */}
          {/* MIDDLE SPREAD: 3 Stacked Nav Slips | Character Circle */}
          {/* ===================================================== */}
          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-center my-auto py-6">
            {/* Left column: the 3 stacked entries from Mayank's sketch */}
            <nav aria-label="Portfolio sections" className="md:col-span-6 lg:col-span-6 flex flex-col gap-3.5">
              {/* 1. MY PROJECTS (Primary action — warm sunlit ochre paper slip) */}
              <button
                onClick={onOpenProjects}
                className="group relative text-left w-full px-5 py-4 sm:py-5 bg-[#ebd08a] hover:bg-[#e5c573] border border-[#221f1c]/75 shadow-[2px_3px_0px_rgba(34,31,28,0.75)] hover:shadow-[3px_4px_0px_rgba(34,31,28,0.85)] hover:-translate-y-[1px] active:translate-y-0 transition-all cursor-pointer rounded-[2px]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#523d13] block mb-1">
                      Interactive 2D desk
                    </span>
                    <h2 className="font-serif text-[28px] sm:text-[32px] font-semibold text-[#1c1916] leading-none tracking-[-0.02em]">
                      MY PROJECTS
                    </h2>
                    <p className="font-sans text-[13px] text-[#3c311b] mt-1.5 leading-snug">
                      BusBuddy, Omnitrix, FloodSafe, Noicee &amp; experiments
                    </p>
                  </div>

                  <span className="w-10 h-10 rounded-full bg-[#221f1c] text-[#f6f0e4] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform">
                    <ArrowRightIcon className="w-4 h-4" />
                  </span>
                </div>
              </button>

              {/* 2. EXPERIENCE */}
              <button
                onClick={onOpenExperience}
                className="group text-left w-full px-4 sm:px-5 py-3.5 sm:py-4 bg-[#fcf8ef] hover:bg-[#f2ebdc] border border-[#221f1c]/45 shadow-[2px_2px_0px_rgba(34,31,28,0.35)] hover:border-[#221f1c]/75 hover:-translate-y-[1px] transition-all cursor-pointer rounded-[2px]"
              >
                <div className="flex items-center justify-between gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <h2 className="font-serif text-[20px] sm:text-[24px] font-semibold text-[#1c1916] leading-none">
                      EXPERIENCE
                    </h2>
                    <p className="font-sans text-[12px] sm:text-[12.5px] text-[#5c554d] mt-1 leading-snug">
                      Codefiesta Jaipur, SIH hackathons &amp; campus sprints
                    </p>
                  </div>
                  <span className="font-mono text-[10.5px] sm:text-[11px] text-[#2d4b6b] border border-[#2d4b6b]/30 bg-[#eef2f5]/70 px-2 sm:px-2.5 py-1 rounded-[2px] whitespace-nowrap shrink-0 group-hover:border-[#2d4b6b]/60">
                    Pinboard &rarr;
                  </span>
                </div>
              </button>

              {/* 3. CERTIFICATES */}
              <button
                onClick={() => setShowCertificates(true)}
                className="group text-left w-full px-4 sm:px-5 py-3.5 sm:py-4 bg-[#fcf8ef] hover:bg-[#f2ebdc] border border-[#221f1c]/45 shadow-[2px_2px_0px_rgba(34,31,28,0.35)] hover:border-[#221f1c]/75 hover:-translate-y-[1px] transition-all cursor-pointer rounded-[2px]"
              >
                <div className="flex items-center justify-between gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <h2 className="font-serif text-[20px] sm:text-[24px] font-semibold text-[#1c1916] leading-none">
                      CERTIFICATES
                    </h2>
                    <p className="font-sans text-[12px] sm:text-[12.5px] text-[#5c554d] mt-1 leading-snug">
                      Full Stack Open coursework &amp; study notes
                    </p>
                  </div>
                  <span className="font-mono text-[10.5px] sm:text-[11px] text-[#245e5b] border border-[#245e5b]/30 bg-[#ebf2f0]/70 px-2 sm:px-2.5 py-1 rounded-[2px] whitespace-nowrap shrink-0 group-hover:border-[#245e5b]/60">
                    Inspect &rarr;
                  </span>
                </div>
              </button>
            </nav>

            {/* Right column: Hand-drawn dashed ink circle + Finger-guns character */}
            <div className="md:col-span-6 lg:col-span-6 flex flex-col items-center justify-center">
              {/* Quiet speech bubble above character */}
              <button
                onClick={cycleQuote}
                className="relative max-w-[300px] mb-5 px-4 py-2 bg-[#fcf8ef] border border-[#221f1c]/65 rounded-[10px] shadow-paper text-center cursor-pointer hover:-translate-y-[1px] transition-transform"
                title="Tap for another note"
              >
                <AnimatePresence mode="wait">
                  <motion.p
                    key={quoteIdx}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="font-hand text-[15.5px] sm:text-[16.5px] text-[#221f1c] leading-snug"
                  >
                    &ldquo;{QUOTES[quoteIdx]}&rdquo;
                  </motion.p>
                </AnimatePresence>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[7px] left-1/2 -translate-x-1/2 w-3 h-3 bg-[#fcf8ef] border-r border-b border-[#221f1c]/65 rotate-45"
                />
              </button>

              {/* Dashed circle frame honoring the sketch */}
              <button
                onClick={cycleQuote}
                className="relative w-52 h-52 sm:w-60 sm:h-60 lg:w-64 lg:h-64 flex items-center justify-center cursor-pointer group"
                aria-label="Character doodle — click for another quote"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 260"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  fill="none"
                >
                  <circle
                    cx="130"
                    cy="130"
                    r="122"
                    fill="#f8f2e5"
                    stroke="#221f1c"
                    strokeWidth="2.2"
                    strokeDasharray="10 7"
                    opacity="0.72"
                  />
                  <circle
                    cx="130"
                    cy="130"
                    r="114"
                    stroke="#5c554d"
                    strokeWidth="1"
                    opacity="0.35"
                  />
                </svg>

                {characterSrc ? (
                  <div className="relative z-10 w-[94%] h-[94%] rounded-full overflow-hidden flex items-end justify-center">
                    <img
                      src={characterSrc}
                      alt="Playful finger-guns character sketch"
                      className="w-[92%] h-[92%] object-contain object-bottom translate-x-[1%] ink-blend transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                ) : (
                  <span className="relative z-10 font-hand text-2xl text-[#5c554d]">
                    sketch loading
                  </span>
                )}
              </button>

              <p className="mt-2 font-hand text-[15px] text-[#5c554d]">
                aspiring game designer · tap character for notes
              </p>
            </div>
          </div>

          {/* ===================================================== */}
          {/* FOOTER: Clean minimal links                           */}
          {/* ===================================================== */}
          <footer className="relative pt-3.5 border-t border-[#221f1c]/14 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-[#665e54]">
              Udaipur, Rajasthan <span className="mx-1.5 opacity-45">·</span> updated 2026
            </span>

            <div className="flex items-center gap-2.5">
              <a
                href="./resume.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#fcf8ef] hover:bg-[#ece3d1] border border-[#221f1c]/30 text-[#221f1c] font-mono text-[11.5px] rounded-[2px] transition-colors"
              >
                <span>Resume</span>
                <ExternalLinkIcon className="w-3 h-3 opacity-70" />
              </a>

              <button
                onClick={onOpenGitHub}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#221f1c] hover:bg-[#38322c] text-[#f6f0e4] font-mono text-[11.5px] rounded-[2px] transition-colors cursor-pointer"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>GitHub @nyren-10</span>
              </button>
            </div>
          </footer>
        </div>
      </motion.div>

      {/* Certificates clean paper modal */}
      <AnimatePresence>
        {showCertificates && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#140e0a]/72"
            onClick={() => setShowCertificates(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Certificates and coursework"
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.985 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{ backgroundImage: `url(${paperCream})` }}
              className="relative w-full max-w-lg surface-paper shadow-book border border-[#221f1c]/20 p-7 sm:p-8 text-[#221f1c]"
            >
              <TapeStrip className="absolute -top-3 left-1/2 -translate-x-1/2" width="w-24" height="h-5" rotation={-1.5} />

              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#221f1c]/14">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#245e5b]">
                    Coursework &amp; learning
                  </span>
                  <h3 className="font-serif text-3xl font-semibold text-[#1c1916] mt-0.5">
                    Certificates &amp; Study
                  </h3>
                </div>
                <button
                  onClick={() => setShowCertificates(false)}
                  className="p-1.5 text-[#5c554d] hover:text-[#1c1916] border border-[#221f1c]/20 rounded-[2px] cursor-pointer"
                  aria-label="Close certificates"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>

              <div className="py-5 space-y-5">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-serif text-xl font-semibold text-[#1c1916]">
                      Full Stack Open
                    </h4>
                    <span className="font-mono text-[11px] text-[#6d645a]">
                      University of Helsinki
                    </span>
                  </div>
                  <p className="font-sans text-[14px] text-[#3a342e] leading-relaxed">
                    Self-paced coursework covering modern web apps, React state management, REST APIs, relational databases, and TypeScript fundamentals.
                  </p>
                  <a
                    href="https://github.com/nyren-10/fullstackopen"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 pt-1 font-mono text-[11.5px] text-[#245e5b] hover:underline"
                  >
                    <span>github.com/nyren-10/fullstackopen</span>
                    <ExternalLinkIcon className="w-3 h-3" />
                  </a>
                </div>

                <div className="pt-4 border-t border-dashed border-[#221f1c]/18 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-serif text-xl font-semibold text-[#1c1916]">
                      XR / VR &amp; Figma Workshops
                    </h4>
                    <span className="font-mono text-[11px] text-[#6d645a]">
                      Campus sprints
                    </span>
                  </div>
                  <p className="font-sans text-[14px] text-[#3a342e] leading-relaxed">
                    Placed 1st with teammates in both the campus XR / VR workshop build challenge and the Figma UI/UX design sprint.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#221f1c]/14 flex items-center justify-end gap-3">
                <button
                  onClick={() => {
                    setShowCertificates(false);
                    onOpenProjects();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#221f1c] text-[#f6f0e4] hover:bg-[#38322c] font-sans text-xs font-medium rounded-[2px] cursor-pointer transition-colors"
                >
                  <span>Go to Desk</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
