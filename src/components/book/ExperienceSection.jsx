import React from "react";
import { motion } from "framer-motion";
import corkBoard from "../../assets/cork-board.jpg";
import paperCream from "../../assets/paper-cream.jpg";
import PushPin from "../ui/PushPin";
import TapeStrip from "../ui/TapeStrip";
import { ArrowLeftIcon, ArrowRightIcon } from "../ui/Icons";

function PaperClip({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={`w-4 h-7 text-[#555a60] pointer-events-none ${className}`}
      viewBox="0 0 18 34"
      fill="none"
    >
      <path
        d="M6 10 L6 25 C6 28 12 28 12 25 L12 6 C12 2 2 2 2 6 L2 23 C2 30 16 30 16 23 L16 10"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Quiet editorial ink-on-cream Polaroid spot sketches used until real camera photos are added.
 */
function PolaroidSketch({ kind }) {
  if (kind === "xrvr") {
    return (
      <div className="w-full h-full bg-[#efe9dc] flex items-center justify-center p-4">
        <svg viewBox="0 0 240 170" className="w-full h-full" fill="none">
          {/* Subtle watercolor wash backdrop */}
          <ellipse cx="122" cy="92" rx="84" ry="52" fill="#d9d1e0" opacity="0.65" />
          {/* Wireframe spatial perspective cube */}
          <g stroke="#4b3c5e" strokeWidth="1.2" opacity="0.6">
            <polygon points="154,28 196,42 196,86 154,72" />
            <polygon points="170,18 212,32 212,76 170,62" />
            <line x1="154" y1="28" x2="170" y2="18" />
            <line x1="196" y1="42" x2="212" y2="32" />
            <line x1="196" y1="86" x2="212" y2="76" />
            <line x1="154" y1="72" x2="170" y2="62" />
          </g>
          {/* Minimal VR headset silhouette */}
          <path
            d="M46 86 C46 70, 58 64, 110 64 C162 64, 174 70, 174 86 L170 116 C168 128, 152 134, 134 130 L118 121 C113 118, 107 118, 102 121 L86 130 C68 134, 52 128, 50 116 Z"
            fill="#fcfaf4"
            stroke="#221f1c"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <rect x="60" y="76" width="100" height="32" rx="10" fill="#2c2633" opacity="0.9" />
          <path d="M72 86 L92 84 M128 84 L148 86" stroke="#c8bdd6" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <path d="M46 88 L26 84 M174 88 L194 84" stroke="#221f1c" strokeWidth="2" strokeLinecap="round" />
          {/* Delicate drafting floor ticks */}
          <line x1="30" y1="146" x2="210" y2="146" stroke="#221f1c" strokeWidth="0.9" strokeDasharray="4 4" opacity="0.35" />
          <text x="120" y="160" textAnchor="middle" fill="#5c4e6b" fontSize="9" fontFamily="'IBM Plex Mono', monospace">
            spatial study · 1st place
          </text>
        </svg>
      </div>
    );
  }

  if (kind === "figma") {
    return (
      <div className="w-full h-full bg-[#f2ebe0] flex items-center justify-center p-4">
        <svg viewBox="0 0 240 170" className="w-full h-full" fill="none">
          <ellipse cx="122" cy="88" rx="88" ry="56" fill="#ead5d2" opacity="0.6" />
          {/* Artboard sheet */}
          <rect x="34" y="24" width="122" height="114" rx="3" fill="#fcfaf4" stroke="#221f1c" strokeWidth="1.8" />
          <line x1="34" y1="42" x2="156" y2="42" stroke="#221f1c" strokeWidth="1.2" opacity="0.35" />
          <circle cx="44" cy="33" r="2.2" fill="#99444e" />
          <circle cx="52" cy="33" r="2.2" fill="#c48a2c" />
          <circle cx="60" cy="33" r="2.2" fill="#245e5b" />
          {/* Wireframe layout blocks */}
          <rect x="46" y="52" width="52" height="32" rx="2" fill="#e5dce0" stroke="#7d4a52" strokeWidth="1" />
          <line x1="106" y1="56" x2="144" y2="56" stroke="#221f1c" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
          <line x1="106" y1="64" x2="138" y2="64" stroke="#5c554d" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          <line x1="106" y1="72" x2="142" y2="72" stroke="#5c554d" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          <rect x="46" y="94" width="30" height="30" rx="2" fill="#f3e6ca" stroke="#9b722b" strokeWidth="1" />
          <rect x="82" y="94" width="30" height="30" rx="2" fill="#d9e5e2" stroke="#245e5b" strokeWidth="1" />
          <rect x="118" y="94" width="26" height="30" rx="2" fill="#e6e0eb" stroke="#5c4675" strokeWidth="1" />
          {/* Secondary mobile screen */}
          <rect x="168" y="42" width="42" height="82" rx="5" fill="#fcfaf4" stroke="#221f1c" strokeWidth="1.8" />
          <rect x="174" y="52" width="30" height="22" rx="2" fill="#ead5d2" />
          <line x1="174" y1="82" x2="202" y2="82" stroke="#221f1c" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <line x1="174" y1="90" x2="196" y2="90" stroke="#5c554d" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
          <rect x="174" y="102" width="22" height="10" rx="2" fill="#99444e" opacity="0.85" />
          {/* Flow connector */}
          <path d="M156 76 C162 76, 162 66, 168 66" stroke="#99444e" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="120" y="158" textAnchor="middle" fill="#6e3f44" fontSize="9" fontFamily="'IBM Plex Mono', monospace">
            wireframe sprint · 1st place
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#eef0ea] flex items-center justify-center p-4">
      <svg viewBox="0 0 240 170" className="w-full h-full" fill="none">
        <ellipse cx="120" cy="88" rx="86" ry="54" fill="#d4e2df" opacity="0.7" />
        {/* Open notebook sketch */}
        <path d="M36 42 L118 46 L118 128 L36 124 Z" fill="#fcfaf4" stroke="#221f1c" strokeWidth="1.8" />
        <path d="M122 46 L204 42 L204 124 L122 128 Z" fill="#f7f2e7" stroke="#221f1c" strokeWidth="1.8" />
        <line x1="120" y1="45" x2="120" y2="129" stroke="#221f1c" strokeWidth="2.2" />
        {/* Left page doodles */}
        <circle cx="62" cy="70" r="10" stroke="#245e5b" strokeWidth="1.6" />
        <circle cx="94" cy="70" r="10" stroke="#245e5b" strokeWidth="1.6" />
        <line x1="72" y1="70" x2="84" y2="70" stroke="#245e5b" strokeWidth="1.4" strokeDasharray="2 2" />
        <circle cx="78" cy="100" r="10" fill="#d4e2df" stroke="#245e5b" strokeWidth="1.6" />
        <line x1="67" y1="79" x2="73" y2="91" stroke="#245e5b" strokeWidth="1.3" />
        <line x1="89" y1="79" x2="83" y2="91" stroke="#245e5b" strokeWidth="1.3" />
        {/* Right page notes */}
        <line x1="134" y1="64" x2="190" y2="62" stroke="#221f1c" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        <line x1="134" y1="76" x2="184" y2="74" stroke="#5c554d" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
        <line x1="134" y1="88" x2="192" y2="86" stroke="#5c554d" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
        <line x1="134" y1="100" x2="176" y2="99" stroke="#5c554d" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
        <circle cx="182" cy="109" r="5" fill="#c48a2c" opacity="0.8" />
        {/* Small pencil resting beside */}
        <g transform="translate(182 26) rotate(22)">
          <rect x="0" y="0" width="6" height="58" rx="1" fill="#c99b44" stroke="#221f1c" strokeWidth="1" />
          <polygon points="0,58 6,58 3,68" fill="#dfc197" stroke="#221f1c" strokeWidth="0.9" />
        </g>
        <text x="120" y="156" textAnchor="middle" fill="#245e5b" fontSize="9" fontFamily="'IBM Plex Mono', monospace">
          first hackathon notes · 2024
        </text>
      </svg>
    </div>
  );
}

function SideMemoNote({ pinColor, title, text, tag, tilt }) {
  return (
    <motion.aside
      whileHover={{ rotate: 0, y: -2 }}
      transition={{ duration: 0.16 }}
      style={{ transform: `rotate(${tilt})` }}
      className="relative w-full max-w-[238px] bg-[#f4ebd0] p-4 pt-6 rounded-[2px] border border-[#221f1c]/18 shadow-paper select-none shrink-0"
    >
      <PushPin
        color={pinColor}
        tilt={tilt.startsWith("-") ? -6 : 6}
        className="absolute -top-2 left-5 z-20"
      />
      <PaperClip className="absolute -top-2 right-3.5 z-20 opacity-85" />
      <h4 className="font-hand text-[18px] font-bold text-[#1d1a16] leading-tight pb-1.5 border-b border-[#221f1c]/15">
        {title}
      </h4>
      <p className="mt-2 font-sans text-[12.5px] text-[#3a342e] leading-[1.58] italic">
        &ldquo;{text}&rdquo;
      </p>
      {tag && (
        <span className="inline-block mt-2.5 font-mono text-[9.5px] text-[#6a5628]">
          {tag}
        </span>
      )}
    </motion.aside>
  );
}

/**
 * Lightweight cotton-twine red yarn connecting pinned pairs diagonally across the cork.
 * Uses a secondary translucent stroke for contact shadow (zero SVG blur filter cost).
 */
function YarnConnector({ fromLeftToRight = true }) {
  const path = fromLeftToRight
    ? "M 180 0 C 180 68, 820 42, 820 112"
    : "M 820 0 C 820 68, 180 42, 180 112";
  const startX = fromLeftToRight ? 180 : 820;
  const endX = fromLeftToRight ? 820 : 180;

  return (
    <div
      aria-hidden="true"
      className="w-full h-24 my-[-14px] pointer-events-none relative z-0 hidden lg:block overflow-visible"
    >
      <svg
        className="w-full h-full overflow-visible"
        preserveAspectRatio="none"
        viewBox="0 0 1000 112"
      >
        {/* Soft cast shadow on cork */}
        <path
          d={path}
          transform="translate(2, 5)"
          fill="none"
          stroke="rgba(22, 12, 6, 0.34)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Cotton red twine */}
        <path
          d={path}
          fill="none"
          stroke="#9e2f24"
          strokeWidth="2.8"
          strokeDasharray="7 5"
          strokeLinecap="round"
        />
        <circle cx={startX} cy="0" r="4" fill="#6b1d15" />
        <circle cx={endX} cy="112" r="4" fill="#6b1d15" />
      </svg>
    </div>
  );
}

/**
 * Cork Tagboard Experience Section honoring Mayank's exact hand-drawn draft sketch:
 * - Authentic cork photo texture inside a walnut frame
 * - Top navigation bar ONLY (Book Cover left, Projects Desk right, no bottom strip)
 * - Alternating staggered pairs: tight Landscape Polaroid + Story Card connected by curved red yarn
 * - Organic side memo slips balancing opposing space
 * - Realistic enamel pushpins anchored directly into paper
 * - Zero fake HUD overlays on Polaroids, zero Node.js claims
 */
export default function ExperienceSection({
  onBackToCover,
  onGoToProjects,
  expImages = {},
}) {
  const experiences = [
    {
      id: "codefiesta",
      title: "Codefiesta 5.0 · GIT Jaipur",
      role: "Hackathon team sprint",
      badge: "7th / 250 teams",
      period: "2026 · Jaipur",
      summary:
        "Road trip with the squad from Udaipur to GIT Jaipur. Over 250 teams showed up—we pulled an all-nighter on chai and snacks, debugged until the final buzzer, and finished 7th overall with a 5,000 INR prize cheque.",
      tags: ["Jaipur trip", "Codefiesta 5.0", "Top 7", "All-nighter"],
      imageKey: "codefiesta",
      polaroidLabel: "Codefiesta 5.0, Jaipur",
      polaroidSubtitle: "Top 7 of 250 teams · 5,000 INR",
      pinColor: "red",
      polaroidTilt: "-3.5deg",
      noteTilt: "1.2deg",
      boxOnLeft: true,
      memoTitle: "Road trip notes",
      memoText: "Udaipur to Jaipur with the team. Long night on chai, last-minute fixes, and one unforgettable morning.",
      memoTag: "5,000 INR cheque",
      memoTilt: "3.2deg",
    },
    {
      id: "sih-2nd-year",
      title: "Smart India Hackathon — 2nd Year",
      role: "Team build · Omnitrix",
      badge: "National hackathon",
      period: "2026 · 2nd year",
      summary:
        "Returned to SIH with our team project Omnitrix, designed for organizations that can't leak confidential documents to public cloud AI. Multiple local Ollama models run offline on private hardware with a router picking the right model per task.",
      tags: ["SIH", "Offline Ollama", "Private intranet", "Teamwork"],
      imageKey: "sih2",
      polaroidLabel: "SIH · Omnitrix",
      polaroidSubtitle: "Offline multi-model workbench",
      pinColor: "sage",
      polaroidTilt: "4deg",
      noteTilt: "-1.5deg",
      boxOnLeft: false,
      memoTitle: "Zero cloud egress",
      memoText: "Local models running strictly inside a private network—routing code, summaries, and sheets offline.",
      memoTag: "Ollama sprint",
      memoTilt: "-2.8deg",
    },
    {
      id: "busbuddy",
      title: "BusBuddy Campus Transit",
      role: "Idea, full-stack & Docker setup",
      badge: "Campus project",
      period: "2025–26",
      summary:
        "Got tired of students guessing whether the college bus had already left. Sketched out the data flow from scratch and built the live WebSocket relay, PostgreSQL schedules, Android driver GPS app, and student web map.",
      tags: ["Transit", "WebSockets", "PostgreSQL", "Kotlin", "Docker"],
      imageKey: "busbuddy",
      polaroidLabel: "BusBuddy mornings",
      polaroidSubtitle: "Live GPS tracking for campus",
      pinColor: "slate",
      polaroidTilt: "-3.8deg",
      noteTilt: "1.6deg",
      boxOnLeft: true,
      memoTitle: "Built from annoyance",
      memoText: "Students kept missing buses or waiting blindly outside. Sketching the route flow on paper made the whole build click.",
      memoTag: "live map",
      memoTilt: "2.8deg",
    },
    {
      id: "xr-vr-workshop",
      title: "XR / VR Workshop & Build",
      role: "Spatial tech competitor",
      badge: "1st place",
      period: "2025 · Workshop",
      summary:
        "Jumped into a hands-on XR / VR workshop with my teammate exploring spatial interfaces, 3D interaction, and headsets. We put together a working concept for the final challenge and walked away with 1st place.",
      tags: ["XR / VR", "1st place", "3D interaction"],
      imageKey: "xrvr",
      polaroidLabel: "XR / VR Workshop",
      polaroidSubtitle: "1st place with my teammate",
      pinColor: "plum",
      polaroidTilt: "3.6deg",
      noteTilt: "-1.8deg",
      boxOnLeft: false,
      memoTitle: "Playing in 3D",
      memoText: "First real chance to think about depth, reach, and interfaces outside a flat browser window.",
      memoTag: "1st place",
      memoTilt: "-3.2deg",
    },
    {
      id: "figma-workshop",
      title: "Figma UI/UX Design Sprint",
      role: "Design & prototyping",
      badge: "1st position",
      period: "2025 · Sprint",
      summary:
        "Fast-paced campus sprint focused on component systems, wireframes, and smoother user journeys. We targeted real friction points instead of flashy decoration and took 1st position.",
      tags: ["Figma", "Wireframing", "UI/UX", "Team win"],
      imageKey: "figma",
      polaroidLabel: "Figma Design Sprint",
      polaroidSubtitle: "1st position prototype",
      pinColor: "rose",
      polaroidTilt: "-3.2deg",
      noteTilt: "1.2deg",
      boxOnLeft: true,
      memoTitle: "Flows before polish",
      memoText: "Cutting out the confusing steps beat adding extra animations every time.",
      memoTag: "design sprint",
      memoTilt: "2.5deg",
    },
    {
      id: "sih-1st-year",
      title: "Smart India Hackathon — 1st Year",
      role: "First-year participant",
      badge: "First hackathon",
      period: "2024 · 1st year",
      summary:
        "My first national hackathon right in 1st year at Techno NJR. Solving a big problem alongside seniors felt intimidating at first, though building under the clock hooked me for good.",
      tags: ["1st year", "SIH", "Learning", "Teamwork"],
      imageKey: "sih1",
      polaroidLabel: "SIH Year 1",
      polaroidSubtitle: "Where the hackathon bug started",
      pinColor: "teal",
      polaroidTilt: "4deg",
      noteTilt: "-1.4deg",
      boxOnLeft: false,
      memoTitle: "Where it started",
      memoText: "Diving in head-first as a fresher. Confused for the first two hours, hooked for the next two years.",
      memoTag: "2024",
      memoTilt: "-2.8deg",
    },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#2b1c12] flex flex-col">
      {/* Top walnut header bar — BOTH buttons live here, zero bottom strip */}
      <header className="sticky top-0 z-40 px-4 sm:px-8 py-2.5 walnut-bar border-b-2 border-[#170e08] shadow-md flex items-center justify-between gap-3">
        <button
          onClick={onBackToCover}
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#f4ebd0] hover:bg-[#e8dcb8] text-[#1d1a16] border border-[#170e08]/50 rounded-[2px] font-mono text-xs transition-colors cursor-pointer"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          <span>Book Cover</span>
        </button>

        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#e5d5b6] hidden sm:inline">
          Experience Pinboard
        </span>

        <button
          onClick={onGoToProjects}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#e6c46a] hover:bg-[#dcb553] text-[#1d1a16] border border-[#170e08]/50 rounded-[2px] font-mono text-xs font-medium transition-colors cursor-pointer"
        >
          <span>Projects Desk</span>
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </button>
      </header>

      {/* Real cork bulletin board framed in walnut */}
      <main
        style={{ backgroundImage: `url(${corkBoard})` }}
        className="relative flex-1 surface-cork border-x-[10px] sm:border-x-[14px] border-b-[14px] border-[#422a19] shadow-[inset_0_0_80px_rgba(24,12,4,0.48)] px-4 sm:px-8 lg:px-12 py-10 sm:py-12"
      >
        <div className="max-w-6xl mx-auto">
          {/* Pinned intro sheet */}
          <div
            style={{ backgroundImage: `url(${paperCream})` }}
            className="relative surface-paper max-w-3xl mx-auto mb-14 p-6 sm:p-7 rounded-[2px] border border-[#221f1c]/20 shadow-paper-lg -rotate-[0.8deg]"
          >
            <PushPin color="red" tilt={-5} className="absolute -top-2.5 left-7 z-20" />
            <PushPin color="brass" tilt={5} className="absolute -top-2.5 right-7 z-20" />
            <TapeStrip
              className="absolute -top-3 left-1/2 -translate-x-1/2"
              width="w-24"
              height="h-5"
              rotation={1.5}
            />

            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#221f1c]/14">
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1c1916] tracking-[-0.02em]">
                Hackathons, Trips &amp; Builds
              </h1>
              <span className="font-mono text-[11px] text-[#6d645a]">
                2024 – present
              </span>
            </div>
            <p className="mt-3 font-sans text-[14.5px] text-[#3a342e] leading-[1.66]">
              Notes and snapshots pinned along the way—road-tripping to Jaipur for Codefiesta, returning to SIH, building campus software, and winning a couple of workshops.
            </p>
            <p className="mt-2 font-hand text-[13.5px] text-[#786b5c]">
              (illustrated placeholder snapshots until I swap in the real camera photos)
            </p>
          </div>

          {/* Alternating staggered pairs following Mayank's exact sketch */}
          <div className="space-y-8 lg:space-y-4">
            {experiences.map((exp, index) => {
              const isLeft = exp.boxOnLeft;
              const nextExp = experiences[index + 1];
              const imgSrc = expImages[exp.imageKey];

              return (
                <React.Fragment key={exp.id}>
                  <div className="relative">
                    <div
                      className={`flex flex-col lg:flex-row items-center gap-6 lg:gap-10 relative z-10 ${
                        isLeft ? "lg:justify-start" : "lg:justify-end"
                      }`}
                    >
                      {/* Tight pair unit: Landscape Polaroid + Story Card */}
                      <div
                        className={`flex flex-col sm:flex-row items-center sm:items-stretch gap-5 w-full lg:w-auto ${
                          isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                        }`}
                      >
                        {/* Landscape Polaroid */}
                        <motion.figure
                          whileHover={{ rotate: 0, y: -3 }}
                          transition={{ duration: 0.16 }}
                          style={{ transform: `rotate(${exp.polaroidTilt})` }}
                          className="relative w-full sm:w-[270px] lg:w-[292px] bg-[#fcfaf4] p-3 pb-4 rounded-[2px] border border-[#221f1c]/16 shadow-paper-lg shrink-0 flex flex-col justify-between"
                        >
                          <PushPin
                            color={exp.pinColor}
                            className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-30"
                          />
                          <PaperClip className="absolute -top-2 left-4 z-20 opacity-85" />
                          <TapeStrip
                            className="absolute -top-2 right-2 z-20"
                            width="w-14"
                            height="h-4"
                            rotation={isLeft ? 7 : -7}
                          />

                          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f2ece0] border border-[#221f1c]/15">
                            {imgSrc ? (
                              <img
                                src={imgSrc}
                                alt={exp.polaroidLabel}
                                className={
                                  exp.imageKey === "sih2"
                                    ? "w-full h-full object-contain bg-[#f2ece0] p-1"
                                    : "w-full h-full object-cover"
                                }
                                loading="lazy"
                              />
                            ) : (
                              <PolaroidSketch kind={exp.imageKey} />
                            )}
                          </div>

                          <figcaption className="mt-2.5 px-0.5">
                            <p className="font-hand text-[19px] font-bold text-[#1d1a16] leading-tight">
                              {exp.polaroidLabel}
                            </p>
                            <p className="font-mono text-[10px] text-[#6d645a] mt-0.5">
                              {exp.polaroidSubtitle}
                            </p>
                          </figcaption>
                        </motion.figure>

                        {/* Story Card */}
                        <motion.article
                          whileHover={{ rotate: 0, y: -2 }}
                          transition={{ duration: 0.16 }}
                          style={{
                            transform: `rotate(${exp.noteTilt})`,
                            backgroundImage: `url(${paperCream})`,
                          }}
                          className="relative flex-1 w-full sm:w-[340px] lg:w-[390px] surface-paper p-5 pt-6 rounded-[2px] border border-[#221f1c]/20 shadow-paper-lg flex flex-col justify-between gap-3"
                        >
                          <PushPin
                            color={exp.pinColor}
                            className={`absolute -top-2.5 ${
                              isLeft ? "right-5" : "left-5"
                            } z-20`}
                          />

                          <div className="space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#221f1c]/12 font-mono text-[10.5px]">
                              <span className="uppercase tracking-[0.08em] text-[#8c5723] font-medium">
                                {exp.badge}
                              </span>
                              <span className="text-[#6d645a]">{exp.period}</span>
                            </div>

                            <div>
                              <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold text-[#1c1916] leading-[1.15]">
                                {exp.title}
                              </h2>
                              <p className="font-mono text-[11px] text-[#2d4b6b] mt-1">
                                {exp.role}
                              </p>
                            </div>

                            <p className="font-sans text-[13.5px] text-[#352f29] leading-[1.64]">
                              {exp.summary}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-x-2.5 gap-y-1 pt-2 border-t border-dashed border-[#221f1c]/15 font-mono text-[10px] text-[#5c554d]">
                            {exp.tags.map((t) => (
                              <span key={t}>#{t}</span>
                            ))}
                          </div>
                        </motion.article>
                      </div>

                      {/* Side memo slip filling opposite gap organically */}
                      <div
                        className={`hidden xl:flex items-center ${
                          isLeft ? "ml-auto mr-2" : "mr-auto ml-2 order-first"
                        }`}
                      >
                        <SideMemoNote
                          pinColor={exp.pinColor}
                          title={exp.memoTitle}
                          text={exp.memoText}
                          tag={exp.memoTag}
                          tilt={exp.memoTilt}
                        />
                      </div>
                    </div>

                    {nextExp && <YarnConnector fromLeftToRight={isLeft} />}
                  </div>
                </React.Fragment>
              );
            })}
          </div>

          {/* Closing pinned note */}
          <div className="pt-14 pb-8 flex justify-center">
            <motion.div
              whileHover={{ rotate: 0, y: -2 }}
              transition={{ duration: 0.16 }}
              className="relative bg-[#f2e29d] p-6 pt-7 rounded-[2px] border border-[#221f1c]/22 shadow-paper-lg max-w-md -rotate-[1.6deg]"
            >
              <PushPin color="red" className="absolute -top-2.5 left-7 z-20" />
              <PushPin color="brass" className="absolute -top-2.5 right-7 z-20" />
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5f4717]">
                Still growing
              </p>
              <p className="mt-1.5 font-hand text-[22px] font-bold text-[#1d1a16] leading-snug">
                More hackathons, late-night bugs, and trips to pin up here soon.
              </p>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
