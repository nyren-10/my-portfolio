import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FingerGunsCharacter from "../character/FingerGunsCharacter";
import AvatarDoodle from "../character/AvatarDoodle";
import {
  BriefcaseIcon,
  CertificateIcon,
  UserIcon,
  ArrowRightIcon,
  CloseIcon,
  SparkleStarIcon,
  BusIcon,
  GitHubIcon,
  ExternalLinkIcon,
  TerminalIcon,
  CpuIcon,
  CodeIcon,
} from "../ui/Icons";
import {
  PythonLogo,
  ReactLogo,
  PostgresLogo,
  DockerLogo,
  GeminiLogo,
} from "../ui/TechLogos";

function BrassCorner({ position = "top-left" }) {
  const classes = {
    "top-left": "top-1 left-1",
    "top-right": "top-1 right-1 -scale-x-100",
    "bottom-left": "bottom-1 left-1 -scale-y-100",
    "bottom-right": "bottom-1 right-1 -scale-x-100 -scale-y-100",
  }[position];

  return (
    <div className={`absolute ${classes} w-9 sm:w-12 h-9 sm:h-12 pointer-events-none z-30 drop-shadow-md`}>
      <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="brassGradCover" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="30%" stopColor="#eab308" />
            <stop offset="65%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
        </defs>
        <path
          d="M 4 4 L 54 4 C 54 18, 46 24, 36 24 L 24 24 C 24 36, 18 46, 4 54 Z"
          fill="url(#brassGradCover)"
          stroke="#451a03"
          strokeWidth="1.5"
        />
        <path
          d="M 8 8 L 44 8 C 40 16, 34 20, 26 20 L 20 20 C 20 26, 16 34, 8 44 Z"
          stroke="#fef08a"
          strokeWidth="1"
          opacity="0.8"
        />
        <circle cx="12" cy="12" r="2.5" fill="#2e1002" stroke="#fde047" strokeWidth="0.8" />
        <circle cx="42" cy="10" r="2" fill="#2e1002" stroke="#fde047" strokeWidth="0.6" />
        <circle cx="10" cy="42" r="2" fill="#2e1002" stroke="#fde047" strokeWidth="0.6" />
      </svg>
    </div>
  );
}

function TapeStrip({ className = "", rotation = "-2deg" }) {
  return (
    <div
      style={{ transform: `rotate(${rotation})` }}
      className={`h-5 w-24 bg-[#fef08a]/85 border-t border-b border-amber-300 shadow-sm pointer-events-none ${className}`}
    />
  );
}

/**
 * Tactile die-cut peelable sticker with a curling corner flap.
 * Hover curls the corner; clicking a stack sticker toggles it peeled to expose the ink note underneath.
 */
function PeelableSticker({
  label,
  subNote,
  icon,
  bgClass = "bg-white",
  textClass = "text-slate-950",
  accentClass = "border-slate-900",
  rotation = 0,
  peeled = false,
  onTogglePeel,
  onHoverStart,
  onHoverEnd,
  href,
  onClick,
  isLink = false,
  sizeClass = "",
}) {
  const [hovered, setHovered] = useState(false);
  const isCurled = hovered || peeled;

  const content = (
    <div className="relative inline-block group" style={{ transform: `rotate(${rotation}deg)` }}>
      {/* Revealed ink mark underneath the sticker on the cream paper */}
      <div
        className={`relative rounded-lg border border-dashed border-amber-900/35 bg-[#f2ead7]/70 px-3 py-1.5 min-w-[112px] ${sizeClass}`}
      >
        <div className="font-sketch text-sm font-bold text-amber-950/80 leading-tight whitespace-nowrap pr-2">
          {subNote}
        </div>

        {/* Top Peelable Vinyl Sticker Layer */}
        <motion.div
          animate={
            peeled
              ? { x: -4, y: -22, rotate: -5, scale: 1.03, opacity: 0.94 }
              : hovered
                ? { x: -1, y: -3, rotate: rotation < 0 ? 1.5 : -1.5, scale: 1.04 }
                : { x: 0, y: 0, rotate: 0, scale: 1 }
          }
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className={`absolute -inset-[2px] flex items-center gap-2 px-3 py-1.5 rounded-lg border-2 ${accentClass} ${bgClass} ${textClass} shadow-[2px_3px_0px_rgba(15,23,42,0.85)] overflow-hidden`}
          style={{
            clipPath: isCurled
              ? "polygon(0 0, 100% 0, 100% 54%, calc(100% - 17px) 100%, 0 100%)"
              : "polygon(0 0, 100% 0, 100% 82%, calc(100% - 7px) 100%, 0 100%)",
            transition: "clip-path 180ms ease",
          }}
        >
          {/* Die-cut inner gloss edge */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-black/5 pointer-events-none" />
          <span className="shrink-0 relative z-10">{icon}</span>
          <span
            className={`relative z-10 font-mono font-bold tracking-tight whitespace-nowrap ${
              isLink ? "text-xs sm:text-[13px]" : "text-xs"
            }`}
          >
            {label}
          </span>
        </motion.div>

        {/* Curled-Back Sticker Corner Flap */}
        <span
          className="pointer-events-none absolute -bottom-[2px] -right-[2px] z-20 transition-all duration-200 origin-top-left"
          style={{
            width: isCurled ? "17px" : "8px",
            height: isCurled ? "17px" : "8px",
            transform: peeled ? "translate(-4px, -22px) rotate(-5deg)" : hovered ? "translate(-1px, -3px)" : "none",
            background: "linear-gradient(135deg, #fffdf6 0%, #e5dcc9 55%, #b8ad96 100%)",
            clipPath: "polygon(0 0, 100% 0, 0 100%)",
            boxShadow: "-2px -2px 4px rgba(15,23,42,0.28)",
            borderTopLeftRadius: "2px",
          }}
        />
      </div>
    </div>
  );

  const handleEnter = () => {
    setHovered(true);
    if (onHoverStart) onHoverStart();
  };

  const handleLeave = () => {
    setHovered(false);
    if (onHoverEnd) onHoverEnd();
  };

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onFocus={handleEnter}
        onBlur={handleLeave}
        className="inline-block cursor-pointer focus:outline-none"
        title={label}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick || onTogglePeel}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      className="inline-block cursor-pointer text-left focus:outline-none"
      title={isLink ? label : peeled ? "Click to stick back down" : "Click to peel sticker"}
    >
      {content}
    </button>
  );
}

const DIVIDER_TABS = [
  {
    id: "projects",
    label: "PROJECTS",
    sub: "2D desk",
    icon: BusIcon,
    bg: "bg-[#facc15] hover:bg-[#fde047]",
    text: "text-slate-950",
    quote: "Touch literally everything on my desk",
    rotate: -0.9,
    offsetRight: "translate-x-2",
  },
  {
    id: "experience",
    label: "EXPERIENCE",
    sub: "tagboard",
    icon: BriefcaseIcon,
    bg: "bg-[#93c5fd] hover:bg-[#bfdbfe]",
    text: "text-slate-950",
    quote: "Road trips, chai & questionable sleep",
    rotate: 0.8,
    offsetRight: "translate-x-0",
  },
  {
    id: "about",
    label: "ABOUT",
    sub: "RPG sheet",
    icon: UserIcon,
    bg: "bg-[#fdba74] hover:bg-[#fed7aa]",
    text: "text-slate-950",
    quote: "Warning: RPG stats & redraws ahead",
    rotate: -0.6,
    offsetRight: "translate-x-1",
  },
  {
    id: "certs",
    label: "CERTS",
    sub: "proof!",
    icon: CertificateIcon,
    bg: "bg-[#86efac] hover:bg-[#bbf7d0]",
    text: "text-slate-950",
    quote: "Proof I actually finished something",
    rotate: 0.9,
    offsetRight: "-translate-x-0.5",
  },
];

const STACK_STICKERS = [
  {
    id: "python",
    label: "Python",
    subNote: "my go-to glue",
    icon: <PythonLogo className="w-4 h-4" />,
    bgClass: "bg-[#eff6ff]",
    rotation: -2.8,
    quote: "Python: readable until I get clever",
  },
  {
    id: "flask",
    label: "Flask",
    subNote: "tiny APIs",
    icon: <TerminalIcon className="w-4 h-4 text-slate-900" />,
    bgClass: "bg-[#f8fafc]",
    rotation: 2.2,
    quote: "Flask keeps backend drama minimal",
  },
  {
    id: "react",
    label: "React 19",
    subNote: "state chaos",
    icon: <ReactLogo className="w-4 h-4" />,
    bgClass: "bg-[#ecfeff]",
    rotation: -1.4,
    quote: "Making cardboard desks draggable",
  },
  {
    id: "postgres",
    label: "PostgreSQL",
    subNote: "bus tables",
    icon: <PostgresLogo className="w-4 h-4" />,
    bgClass: "bg-[#eef2ff]",
    rotation: 3.1,
    quote: "Normalized stops, schedules & logs",
  },
  {
    id: "docker",
    label: "Docker",
    subNote: "1-cmd boot",
    icon: <DockerLogo className="w-4 h-4" />,
    bgClass: "bg-[#f0f9ff]",
    rotation: -2.2,
    quote: "Worked on my laptop, so I boxed it",
  },
  {
    id: "gemini",
    label: "Gemini",
    subNote: "cloud brain",
    icon: <GeminiLogo className="w-4 h-4" />,
    bgClass: "bg-[#f5f3ff]",
    rotation: 1.8,
    quote: "Cloud research wingman for Noicee",
  },
  {
    id: "ollama",
    label: "Ollama",
    subNote: "no wifi needed",
    icon: <CpuIcon className="w-4 h-4 text-emerald-700" />,
    bgClass: "bg-[#ecfdf5]",
    rotation: -3.2,
    quote: "Air-gapped intranet AI vibes",
  },
  {
    id: "cpp",
    label: "C / C++",
    subNote: "still grinding",
    icon: <CodeIcon className="w-4 h-4 text-amber-800" />,
    bgClass: "bg-[#fffbeb]",
    rotation: 2.5,
    quote: "Segfaults build character, right?",
  },
];

const IDLE_QUOTES = [
  "Hover a divider tab on the right, or peel a sticker!",
  "I explore architectures first... though I redraw a lot!",
  "Aspiring game designer, messing with full-stack & DevOps.",
  "BusBuddy exists because our college bus timings were pure chaos.",
  "Omnitrix SIH: offline AI models on a private intranet.",
  "Codefiesta 5.0 Jaipur — 7th rank out of 250 teams!",
  "Animal Crossing, Pokémon, Minecraft & late-night bugs.",
];

export default function BookCoverLanding({
  onOpenProjects,
  onOpenAboutMe,
  onOpenExperience,
  onOpenSection,
  onOpenGitHub,
}) {
  const [idleQuoteIndex, setIdleQuoteIndex] = useState(0);
  const [hoverTarget, setHoverTarget] = useState("idle");
  const [hoverQuote, setHoverQuote] = useState(null);
  const [peeledStickers, setPeeledStickers] = useState({});
  const [activeModalSection, setActiveModalSection] = useState(null);

  const displayedQuote = hoverQuote || IDLE_QUOTES[idleQuoteIndex];

  const handleCharacterClick = () => {
    setHoverQuote(null);
    setHoverTarget("idle");
    setIdleQuoteIndex((prev) => (prev + 1) % IDLE_QUOTES.length);
  };

  const handleTabClick = (section) => {
    if (section === "projects") {
      onOpenProjects();
    } else if (section === "about") {
      if (onOpenAboutMe) onOpenAboutMe();
    } else if (section === "experience") {
      if (onOpenExperience) onOpenExperience();
    } else if (section === "certs") {
      setActiveModalSection("certificates");
      if (onOpenSection) onOpenSection("certificates");
    }
  };

  const toggleStickerPeel = (id) => {
    setPeeledStickers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setReaction = (target, quote) => {
    setHoverTarget(target);
    setHoverQuote(quote);
  };

  const clearReaction = () => {
    setHoverTarget("idle");
    setHoverQuote(null);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-desk-wood flex items-center justify-center p-2 sm:p-4 lg:p-6 md:pr-36 lg:pr-44 select-none">
      {/* Warm desk lamp glow */}
      <div className="absolute inset-0 lamp-glow pointer-events-none z-10" />

      {/* ======================================================== */}
      {/* LANDSCAPE SKETCHBOOK HARDCOVER WITH PROTRUDING TABS      */}
      {/* ======================================================== */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="relative w-full max-w-[1040px] h-[95vh] sm:h-[90vh] overflow-visible z-20 flex"
      >
        {/* Stacked creamy page edges peeking out the right edge behind the tabs */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute -right-[5px] top-3 bottom-3 w-3 rounded-r-md bg-gradient-to-r from-[#dfd6c3] via-[#f4ede0] to-[#cfc4ae] border-r border-[#8d7d63] shadow-[3px_0_10px_rgba(0,0,0,0.45)] z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute -right-[9px] top-4 bottom-4 w-2 rounded-r-md bg-[#dfd5c1] border-r border-[#7c6d56] z-[9] pointer-events-none"
        />

        {/* ======================================================== */}
        {/* PHYSICAL PAPER DIVIDER TABS (Desktop right edge)         */}
        {/* ======================================================== */}
        <nav
          aria-label="Sketchbook divider tabs"
          className="hidden md:flex flex-col justify-center gap-4 absolute -right-[134px] lg:-right-[142px] top-8 bottom-8 z-[15] pointer-events-none"
        >
          {DIVIDER_TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                type="button"
                onClick={() => handleTabClick(tab.id)}
                onMouseEnter={() => setReaction(tab.id, tab.quote)}
                onMouseLeave={clearReaction}
                onFocus={() => setReaction(tab.id, tab.quote)}
                onBlur={clearReaction}
                whileHover={{ x: 14, rotate: 0, scale: 1.03 }}
                whileTap={{ x: 6, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                style={{ rotate: `${tab.rotate}deg` }}
                className={`pointer-events-auto relative w-[144px] lg:w-[154px] py-3.5 pl-4 pr-5 rounded-r-xl border-2 border-l-0 border-slate-950 shadow-[5px_5px_0px_rgba(0,0,0,0.65),inset_10px_0_14px_-8px_rgba(0,0,0,0.3)] ${tab.bg} ${tab.text} ${tab.offsetRight} text-left cursor-pointer group focus:outline-none`}
              >
                {/* Tiny stitched cardstock edge line */}
                <div className="absolute top-1 bottom-1 left-2 w-[1px] border-l border-dashed border-slate-950/30 pointer-events-none" />
                <div className="flex items-center gap-1.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="font-hand text-[19px] font-extrabold tracking-wide leading-none whitespace-nowrap">
                    {tab.label}
                  </span>
                </div>
                <span className="block font-mono text-[9.5px] font-bold opacity-75 mt-1 pl-5 tracking-wider uppercase whitespace-nowrap">
                  {tab.sub}
                </span>
                {/* Small index punch hole near right tip */}
                <span className="absolute right-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-slate-950/20 group-hover:bg-slate-950/45 transition-colors" />
              </motion.button>
            );
          })}
        </nav>

        {/* Leather Hardcover Body */}
        <div className="relative w-full h-full bg-leather-cover p-2.5 sm:p-3.5 rounded-r-2xl rounded-l-lg shadow-[0_25px_65px_rgba(0,0,0,0.9),0_10px_25px_rgba(0,0,0,0.7)] border-[4px] border-[#4a2b1c] flex items-stretch z-20 overflow-hidden">
          {/* Landscape Spine on Left with Brass Rivets & Stitched Loops */}
          <div className="w-8 sm:w-11 bg-[#1a0e08] border-r-2 border-[#381e11] rounded-l flex flex-col justify-between items-center py-6 shadow-[inset_-4px_0_8px_rgba(0,0,0,0.8)] shrink-0 z-30 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="w-2.5 h-2.5 rounded-full bg-[#0d0603] border border-[#a16207]" />
                <div className="w-0.5 h-5 bg-[#eab308]/60" />
              </div>
            ))}
          </div>

          {/* 4 Ornate Brass Corners */}
          <BrassCorner position="top-left" />
          <BrassCorner position="top-right" />
          <BrassCorner position="bottom-left" />
          <BrassCorner position="bottom-right" />

          {/* Vintage Bookmark Ribbon at Top */}
          <div className="absolute -top-1 right-12 sm:right-auto sm:left-24 w-7 h-14 sm:h-16 bg-gradient-to-b from-[#b91c1c] to-[#991b1b] shadow-md border-b-4 border-[#7f1d1d] z-30 pointer-events-none" />

          {/* ======================================================== */}
          {/* INNER WARM CREAM SKETCHBOOK PAGE                         */}
          {/* ======================================================== */}
          <div className="relative flex-1 bg-[#fbf7ee] rounded-r-xl rounded-l-sm border border-[#dfd5c2] shadow-[inset_0_0_35px_rgba(50,30,15,0.06),-5px_0_15px_rgba(0,0,0,0.25)] flex flex-col justify-between overflow-y-auto custom-scrollbar z-20 px-4 sm:px-7 lg:px-9 py-3 sm:py-4">
            {/* Drafting Tape Strips */}
            <TapeStrip className="absolute top-2 left-6 sm:left-10" rotation="-2deg" />
            <TapeStrip className="absolute top-2 right-6 sm:right-10" rotation="2deg" />

            {/* TOP HEADER: Avatar + Yo Wassup!! */}
            <div className="pt-1 sm:pt-2">
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="flex flex-col items-center shrink-0">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.06, rotate: -2.5 }}
                    whileTap={{ scale: 0.96 }}
                    className="bg-white p-2 rounded-xl border-[3px] border-slate-900 shadow-[4px_4px_0px_#0f172a] cursor-pointer"
                    onClick={() => handleTabClick("about")}
                    onMouseEnter={() => setReaction("about", "Warning: RPG stats & redraws ahead")}
                    onMouseLeave={clearReaction}
                    title="Open About Me RPG sketchbook"
                  >
                    <AvatarDoodle className="w-20 h-20 sm:w-[88px] sm:h-[88px]" />
                  </motion.button>
                  <span className="mt-1.5 font-sketch text-sm font-bold text-slate-600 -rotate-2">
                    @nyren-10
                  </span>
                </div>

                <div className="flex-1 mt-1 sm:mt-0">
                  <div className="inline-block">
                    <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-hand tracking-tight text-slate-950 leading-none">
                      Yo Wassup!!
                    </h1>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full mt-1 rotate-[-0.5deg]" />
                  </div>

                  <div className="mt-2 sm:mt-2.5">
                    <div className="inline-block relative">
                      <p className="font-sketch text-2xl sm:text-4xl text-slate-800 font-extrabold tracking-wide">
                        I create blunders
                      </p>
                      <div className="w-full h-1 bg-slate-950 rounded-full mt-1" />
                      <div className="w-4/5 h-0.5 bg-slate-700 rounded-full mt-0.5" />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="text-xs sm:text-sm font-mono text-slate-900 font-bold bg-amber-100/90 px-2 py-0.5 rounded border border-amber-300">
                        Mayank Teli
                      </span>
                      <span className="text-xs sm:text-sm font-mono text-slate-700 font-medium">
                        B.Tech at Techno NJR, Udaipur
                      </span>
                      <span className="text-xs font-mono text-slate-500 hidden lg:inline">
                        • Aspiring Game Dev & Designer
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ======================================================== */}
            {/* MIDDLE: Left Peelable Stickers + Right Reactive Mascot   */}
            {/* ======================================================== */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center my-auto py-1 sm:py-2">
              {/* LEFT: Peelable Stack Stickers & Link Stickers pasted directly on the cover */}
              <div className="md:col-span-6 lg:col-span-7 flex flex-col gap-5">
                {/* Quick mobile divider tabs strip (since right-edge tabs hide on < md) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:hidden">
                  {DIVIDER_TABS.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => handleTabClick(tab.id)}
                        className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_#0f172a] font-hand text-base font-extrabold ${tab.bg} ${tab.text}`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Stack Sticker Sheet */}
                <div className="relative">
                  <div className="flex items-center gap-2 mb-5">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-slate-600 bg-[#efe8d5] px-2 py-0.5 rounded border border-[#d6ccb4]">
                      Tools & Stack Stickers
                    </span>
                    <span className="font-sketch text-base text-slate-500">
                      (hover to curl, click to peel!)
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-4 sm:gap-y-5 pl-1 pt-1">
                    {STACK_STICKERS.map((sticker) => (
                      <PeelableSticker
                        key={sticker.id}
                        label={sticker.label}
                        subNote={sticker.subNote}
                        icon={sticker.icon}
                        bgClass={sticker.bgClass}
                        rotation={sticker.rotation}
                        peeled={Boolean(peeledStickers[sticker.id])}
                        onTogglePeel={() => toggleStickerPeel(sticker.id)}
                        onHoverStart={() => setReaction("sticker", sticker.quote)}
                        onHoverEnd={clearReaction}
                      />
                    ))}
                  </div>
                </div>

                {/* Link Stickers (Resume PDF + GitHub Hub) */}
                <div className="relative pt-2 border-t border-dashed border-slate-300/90">
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-slate-600 bg-[#efe8d5] px-2 py-0.5 rounded border border-[#d6ccb4]">
                      Pinned Link Stickers
                    </span>
                    <span className="hidden md:inline font-sketch text-base text-slate-500">
                      ← tabs on the right open chapters
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-1 pl-1">
                    <PeelableSticker
                      isLink
                      href="./resume.html"
                      label="Resume PDF"
                      subNote="yes, the boring pdf"
                      icon={<ExternalLinkIcon className="w-4 h-4 text-slate-900" />}
                      bgClass="bg-[#fef08a]"
                      accentClass="border-slate-950"
                      rotation={-2.4}
                      sizeClass="min-w-[148px] py-2"
                      onHoverStart={() => setReaction("resume", "Ugh, fine, the boring PDF")}
                      onHoverEnd={clearReaction}
                    />

                    <PeelableSticker
                      isLink
                      onClick={() => {
                        if (onOpenGitHub) {
                          onOpenGitHub();
                        } else {
                          window.open("https://github.com/nyren-10", "_blank");
                        }
                      }}
                      label="GitHub @nyren-10"
                      subNote="open dev hub"
                      icon={<GitHubIcon className="w-4 h-4 fill-current text-emerald-400" />}
                      bgClass="bg-slate-950"
                      textClass="text-white"
                      accentClass="border-slate-950"
                      rotation={1.8}
                      sizeClass="min-w-[172px] py-2"
                      onHoverStart={() => setReaction("github", "Where half-finished ideas go to nap")}
                      onHoverEnd={clearReaction}
                    />
                  </div>
                </div>
              </div>

              {/* RIGHT: Cursor-Tracking Reactive Sunglasses Mascot */}
              <div className="md:col-span-6 lg:col-span-5 flex flex-col items-center justify-center relative">
                {/* Dynamic Reactive Speech Bubble */}
                <motion.div
                  key={displayedQuote}
                  initial={{ opacity: 0, scale: 0.9, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="relative bg-white border-[3px] border-slate-950 rounded-xl px-3.5 py-2.5 shadow-[4px_4px_0px_#0f172a] text-center max-w-[290px] sm:max-w-xs mb-2 z-30 cursor-pointer"
                  onClick={handleCharacterClick}
                  title="Tap character for another thought!"
                >
                  <p className="font-hand text-base sm:text-xl font-extrabold text-slate-950 leading-snug">
                    "{displayedQuote}"
                  </p>
                  <span className="text-[9.5px] font-mono text-slate-500 block mt-0.5 font-semibold">
                    {hoverTarget === "idle" ? "(Move cursor or tap me)" : `[ reacting: ${hoverTarget} ]`}
                  </span>
                  <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-r-[3px] border-b-[3px] border-slate-950 rotate-45" />
                </motion.div>

                {/* Hand-drawn Dashed Circle Stage */}
                <div className="relative w-48 sm:w-56 lg:w-64 h-48 sm:h-56 lg:h-64 flex items-center justify-center">
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                    viewBox="0 0 300 300"
                  >
                    <circle
                      cx="150"
                      cy="150"
                      r="140"
                      fill="#fefce8"
                      stroke="#0f172a"
                      strokeWidth="3.5"
                      strokeDasharray="9 4"
                      opacity="0.9"
                    />
                    <circle
                      cx="150"
                      cy="150"
                      r="134"
                      fill="none"
                      stroke="#334155"
                      strokeWidth="1.5"
                      opacity="0.45"
                    />
                  </svg>

                  <div
                    className="cursor-pointer hover:scale-[1.03] transition-transform w-44 sm:w-48 lg:w-56 h-44 sm:h-48 lg:h-56 z-20"
                    onClick={handleCharacterClick}
                  >
                    <FingerGunsCharacter className="w-full h-full" activeTarget={hoverTarget} />
                  </div>
                </div>

                {/* Subtitle Pill */}
                <div className="font-mono text-[11px] font-bold text-slate-700 mt-1.5 bg-white/90 px-3 py-1 rounded-full border-2 border-slate-900 shadow-sm flex items-center gap-1.5">
                  <SparkleStarIcon className="w-3.5 h-3.5 text-amber-500" />
                  <span>Full-Stack • DevOps • Aspiring Game Dev</span>
                </div>
              </div>
            </div>

            {/* Slim Bottom Footer Strip */}
            <div className="pt-2 border-t-[3px] border-slate-950 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-700">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
                <span className="font-bold text-slate-950">MAYANK TELI // SKETCHBOOK</span>
                <span className="text-slate-400 hidden sm:inline">•</span>
                <span className="hidden sm:inline text-slate-600">
                  Techno NJR Institute of Technology, Udaipur
                </span>
              </div>

              <span className="font-sketch text-base text-slate-600 hidden sm:inline">
                Pick a divider tab on the right edge →
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ======================================================== */}
      {/* CERTIFICATES MODAL (Honest coursework summary)           */}
      {/* ======================================================== */}
      <AnimatePresence>
        {activeModalSection === "certificates" && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            onClick={() => setActiveModalSection(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              className="relative w-full max-w-xl bg-[#fffef8] rounded-xl p-6 sm:p-8 border-4 border-slate-950 shadow-2xl text-slate-900 max-h-[90vh] overflow-y-auto custom-scrollbar"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveModalSection(null)}
                className="absolute top-4 right-4 px-3 py-1 bg-white border-2 border-slate-900 rounded font-mono text-xs font-bold hover:bg-rose-50 hover:text-rose-700 cursor-pointer flex items-center gap-1"
              >
                <CloseIcon className="w-3.5 h-3.5" />
                <span>CLOSE</span>
              </button>

              <div className="space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-emerald-800">
                  <CertificateIcon className="w-4 h-4" />
                  <span>CHAPTER 03 // LEARNING & CREDENTIALS</span>
                </div>

                <h3 className="font-hand text-3xl sm:text-4xl font-extrabold text-slate-950">
                  Certificates & Studies
                </h3>

                <div className="bg-white p-5 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-bold text-slate-950 text-base">
                      Full Stack Open
                    </span>
                    <span className="font-mono text-[10px] font-bold bg-blue-100 text-blue-900 px-2 py-0.5 rounded border border-blue-200">
                      UNIV OF HELSINKI
                    </span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Self-paced coursework exploring modern full-stack web fundamentals: React state management, REST APIs, database persistence with PostgreSQL, and TypeScript basics.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
                    <span className="bg-slate-100 px-2 py-0.5 rounded border">React</span>
                    <span className="bg-slate-100 px-2 py-0.5 rounded border">REST APIs</span>
                    <span className="bg-slate-100 px-2 py-0.5 rounded border">PostgreSQL</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveModalSection(null);
                    onOpenProjects();
                  }}
                  className="w-full py-3 bg-slate-950 text-white font-mono text-xs font-bold rounded-lg hover:bg-slate-800 flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Explore My Desk</span>
                  <ArrowRightIcon className="w-4 h-4 text-yellow-300" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
