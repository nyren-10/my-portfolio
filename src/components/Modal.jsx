import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import rough from "roughjs/bin/rough";
import {
  ClipboardIcon,
  GearIcon,
  TargetIcon,
  RulerIcon,
  CloseIcon,
  ExternalLinkIcon,
  CoffeeIcon,
  BoltIcon,
  LayersIcon,
  CodeIcon,
} from "./ui/Icons";

const BRAIN_BLEND = [
  {
    label: "Architecture & Data Flows",
    pct: 90,
    caption: "Sketching clean boxes before typing code.",
    barColor: "bg-amber-700",
  },
  {
    label: "Backend & Real-Time Systems",
    pct: 85,
    caption: "WebSockets, APIs, and normalized Postgres tables.",
    barColor: "bg-sky-700",
  },
  {
    label: "Offline / Air-Gapped LLMs",
    pct: 75,
    caption: "Local Ollama models, zero cloud leaks.",
    barColor: "bg-emerald-700",
  },
  {
    label: "Docker & Shipping to Prod",
    pct: 70,
    caption: "One-command stacks that actually stay up.",
    barColor: "bg-slate-800",
  },
];

const COASTER_CARDS = [
  {
    id: "paper",
    title: "Paper Before Code",
    line: "Map routes and state before touching a keyboard.",
    icon: ClipboardIcon,
    bg: "bg-[#fef9c3]",
  },
  {
    id: "mess",
    title: "Embrace the Mess",
    line: "Cross out spaghetti diagrams and redraw happily.",
    icon: CodeIcon,
    bg: "bg-[#fff1f2]",
  },
  {
    id: "pipes",
    title: "Real-Time Pipes",
    line: "Live WebSockets turn guesswork into instant updates.",
    icon: BoltIcon,
    bg: "bg-[#eff6ff]",
  },
  {
    id: "docker",
    title: "Containerize Everything",
    line: "If it worked once locally, box it up.",
    icon: LayersIcon,
    bg: "bg-[#ecfdf5]",
  },
];

const CLEAN_TOOL_CHIPS = [
  "Python",
  "Flask",
  "PostgreSQL",
  "WebSockets",
  "Docker",
  "Gemini",
  "Ollama",
  "React",
];

const REFILL_QUOTES = [
  "First diagram: 3 boxes. Fifth diagram: a subway map.",
  "Two coffees in and I still trust the whiteboard.",
  "If it works on my laptop, Docker makes it everyone's problem.",
  "Half of debugging is staring quietly at the arrows.",
  "Best architecture ideas show up right after closing the lid.",
];

function CoffeeSlipModal({ onClose }) {
  const [selectedCard, setSelectedCard] = useState("paper");
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [refills, setRefills] = useState(1);

  const handleRefill = () => {
    setQuoteIdx((i) => (i + 1) % REFILL_QUOTES.length);
    setRefills((r) => r + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.93, y: 12, rotate: -0.6 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.93, y: 12 }}
      transition={{ type: "spring", damping: 24, stiffness: 300 }}
      className="relative w-full max-w-[568px] bg-[#fcf7ea] border-[3px] border-slate-950 rounded-xl shadow-[8px_10px_0px_rgba(15,23,42,0.85)] p-4 sm:p-5 text-slate-900 overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Subtle Coffee-Ring Stain SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -top-6 -right-6 w-28 h-28 opacity-20"
        fill="none"
      >
        <circle
          cx="60"
          cy="60"
          r="46"
          stroke="#78350f"
          strokeWidth="6"
          strokeDasharray="34 8 44 10 22 6"
          strokeLinecap="round"
        />
        <circle cx="58" cy="62" r="42" stroke="#b45309" strokeWidth="2" opacity="0.55" />
      </svg>

      {/* Receipt Top Masking Tape */}
      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#fef08a]/85 border border-amber-300 -rotate-1 pointer-events-none" />

      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3.5 right-3.5 z-20 px-2.5 py-1 bg-white border-2 border-slate-900 rounded font-mono text-[10.5px] font-bold text-slate-900 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-700 transition-colors cursor-pointer flex items-center gap-1"
        title="Close (Esc)"
      >
        <CloseIcon className="w-3 h-3" />
        <span>ESC</span>
      </button>

      {/* Compact Café Order Slip Header */}
      <header className="relative z-10 pr-16 pb-2.5 mb-3 border-b-2 border-dashed border-amber-900/35">
        <div className="flex items-center gap-2 mb-1">
          <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-extrabold uppercase tracking-widest bg-amber-100 text-amber-950 border border-amber-400 px-2 py-0.5 rounded">
            <CoffeeIcon className="w-3 h-3 text-amber-800" />
            <span>ORDER #00{refills} // NYREN&apos;S ROAST</span>
          </span>
        </div>
        <h2 className="font-hand text-3xl sm:text-[34px] font-extrabold text-slate-950 leading-none">
          How My Brain Brews
        </h2>
        <p className="font-mono text-[11px] text-amber-900/80 mt-0.5">
          A quick coaster slip of what keeps me tinkering late.
        </p>
      </header>

      {/* Visual "Brain Blend" Ratio Bars */}
      <section className="relative z-10 space-y-2 mb-3.5">
        <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600">
          <span>Brain Blend</span>
          <span>Ratio</span>
        </div>

        <div className="space-y-1.5">
          {BRAIN_BLEND.map((item, idx) => (
            <div key={item.label} className="space-y-0.5">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-sans font-bold text-slate-900 truncate">
                  {item.label}
                </span>
                <span className="font-mono text-[10px] font-bold text-slate-600 shrink-0">
                  {item.pct}%
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-amber-950/10 border border-slate-900/75 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.pct}%` }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" }}
                  className={`h-full rounded-full ${item.barColor}`}
                />
              </div>
              <p className="font-sketch text-[15px] text-slate-600 leading-none pt-0.5">
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 2x2 Coaster Cards */}
      <section className="relative z-10 grid grid-cols-2 gap-2.5 mb-3.5">
        {COASTER_CARDS.map((card) => {
          const Icon = card.icon;
          const isActive = selectedCard === card.id;
          return (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => setSelectedCard(card.id)}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`text-left rounded-lg border-2 p-2.5 transition-all cursor-pointer ${card.bg} ${
                isActive
                  ? "border-slate-950 shadow-[3px_3px_0px_#0f172a]"
                  : "border-slate-700/70 shadow-[1px_2px_0px_rgba(15,23,42,0.28)] opacity-90 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between gap-1.5 mb-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Icon className="w-3.5 h-3.5 text-slate-900 shrink-0" />
                  <span className="font-hand text-base sm:text-[17px] font-extrabold text-slate-950 leading-tight pb-0.5 truncate">
                    {card.title}
                  </span>
                </div>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-amber-700 shrink-0" />
                )}
              </div>
              <p className="font-sans text-[11px] text-slate-800 leading-snug">
                {card.line}
              </p>
            </motion.button>
          );
        })}
      </section>

      {/* Clean Tool Chips (no # hashtags) */}
      <div className="relative z-10 flex flex-wrap items-center gap-1.5 pb-2.5 mb-2 border-b-2 border-dashed border-amber-900/35">
        {CLEAN_TOOL_CHIPS.map((tool) => (
          <span
            key={tool}
            className="px-1.5 py-0.5 rounded bg-white border border-slate-800 font-mono text-[9.5px] font-bold text-slate-900 shadow-[1px_1px_0px_#0f172a]"
          >
            {tool}
          </span>
        ))}
      </div>

      {/* Footer: Playful Refill Cup Quote Cycler */}
      <footer className="relative z-10 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleRefill}
          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#fef08a] hover:bg-[#fde047] border-2 border-slate-950 rounded-lg font-mono text-[11px] font-extrabold text-slate-950 shadow-[2px_2px_0px_#0f172a] transition-all cursor-pointer active:scale-95"
        >
          <CoffeeIcon className="w-3.5 h-3.5 text-amber-900" />
          <span>Refill Cup</span>
        </button>

        <motion.p
          key={quoteIdx}
          initial={{ opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="font-sketch text-base text-slate-700 leading-tight text-right flex-1 min-w-0"
        >
          &ldquo;{REFILL_QUOTES[quoteIdx]}&rdquo;
        </motion.p>
      </footer>
    </motion.div>
  );
}

export default function Modal({ project, onClose }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Redraw rough sketch border when modal mounts or resizes
    const drawRoughBorder = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;

      const rc = rough.canvas(canvas);
      rc.rectangle(4, 4, rect.width - 8, rect.height - 8, {
        roughness: 2.2,
        bowing: 1.5,
        stroke: "#1e293b",
        strokeWidth: 2.5,
      });

      // Second sketchy outline for authentic hand-drawn drafting look
      rc.rectangle(6, 6, rect.width - 12, rect.height - 12, {
        roughness: 1.8,
        bowing: 1.2,
        stroke: "#64748b",
        strokeWidth: 1.2,
      });
    };

    drawRoughBorder();
    window.addEventListener("resize", drawRoughBorder);
    return () => window.removeEventListener("resize", drawRoughBorder);
  }, [project]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  if (project.id === "coffee-about" || project.type === "coffee") {
    return createPortal(
      <AnimatePresence>
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto"
          onClick={onClose}
        >
          <CoffeeSlipModal onClose={onClose} />
        </div>
      </AnimatePresence>,
      document.body
    );
  }

  const modalContent = (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, scale: 0.92, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-graph-paper rounded-sm shadow-gdd p-6 sm:p-8 text-[#181b22] my-auto custom-scrollbar overflow-hidden z-20"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Rough.js Canvas Sketch Border */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none z-10 w-full h-full"
          />

          {/* Masking Tape on Top-Center */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-7 bg-[#fef08a]/80 border-t border-b border-amber-300 transform -rotate-1 shadow-sm z-20 pointer-events-none" />

          {/* Binder Punch Holes on Left Margin */}
          <div className="absolute left-2 top-8 bottom-8 flex flex-col justify-around pointer-events-none z-20 opacity-30">
            <div className="w-3.5 h-3.5 rounded-full bg-slate-900 border border-slate-700 shadow-inner" />
            <div className="w-3.5 h-3.5 rounded-full bg-slate-900 border border-slate-700 shadow-inner" />
            <div className="w-3.5 h-3.5 rounded-full bg-slate-900 border border-slate-700 shadow-inner" />
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 px-3 py-1 bg-white/90 border-2 border-slate-900 rounded font-mono text-xs font-bold text-slate-900 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-700 transition-colors shadow-sm cursor-pointer flex items-center gap-1"
            title="Close GDD (Esc)"
          >
            <CloseIcon className="w-3 h-3" />
            <span>ESC</span>
          </button>

          {/* Header Area */}
          <div className="relative pl-4 pr-12 pb-3 mb-4 border-b-2 border-dashed border-slate-300/90">
            <div className="flex flex-wrap items-center gap-2 mb-1.5 font-mono text-xs">
              <span className="font-bold text-slate-600 bg-slate-200/80 px-2 py-0.5 rounded">
                {project.docNumber || "GDD // ARCHIVE"}
              </span>
              <span className={`border px-2 py-0.5 rounded font-bold uppercase tracking-wider text-[10px] ${project.stampColor || "text-emerald-800 border-emerald-800"}`}>
                {project.stamp || "CONFIDENTIAL"}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-hand tracking-tight text-slate-900 flex items-center gap-2">
              <span>{project.title}</span>
            </h2>

            <p className="text-sm font-mono text-slate-600 mt-0.5">
              {project.subtitle}
            </p>
          </div>

          {/* Content Body */}
          <div className="pl-4 space-y-5 text-sm">
            {/* Overview Section */}
            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 mb-1 flex items-center gap-1.5">
                <ClipboardIcon className="w-3.5 h-3.5 text-slate-700" />
                <span>What This Project Is About</span>
              </h3>
              <p className="text-slate-800 leading-relaxed font-sans text-[13.5px] bg-white/70 p-3 rounded border border-slate-200/80">
                {project.description}
              </p>
            </div>

            {/* Tech Stack Pills */}
            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center gap-1.5">
                <GearIcon className="w-3.5 h-3.5 text-slate-700" />
                <span>Tech Stack & Tools Used</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.tech?.map((t, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center px-2.5 py-1 rounded-sm bg-white border border-slate-800 font-mono text-xs font-bold text-slate-900 shadow-[1px_2px_0px_#1e293b]"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Features / Highlights */}
            {project.features && (
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1.5">
                  <TargetIcon className="w-3.5 h-3.5 text-slate-700" />
                  <span>What I Built & Key Highlights</span>
                </h3>
                <ul className="space-y-1.5 font-sans text-xs bg-white/60 p-3 rounded border border-slate-200/80">
                  {project.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-800">
                      <span className="text-amber-600 font-bold font-mono">▸</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Architecture Notes */}
            {project.architecture && (
              <div className="p-3 bg-amber-50/70 border border-amber-300/80 rounded">
                <div className="text-[11px] font-mono font-bold text-amber-900 mb-1 flex items-center gap-1.5">
                  <RulerIcon className="w-3.5 h-3.5 text-amber-800" />
                  <span>HOW IT'S PUT TOGETHER (ARCHITECTURE)</span>
                </div>
                <p className="text-xs text-amber-950/90 font-mono leading-relaxed">
                  {project.architecture}
                </p>
              </div>
            )}

            {/* Action Bar / Links */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.links?.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 text-white font-mono text-xs font-bold rounded shadow hover:bg-slate-800 active:scale-95 transition-all"
                  >
                    <span>{project.links.githubLabel || "View Repository"}</span>
                    <ExternalLinkIcon className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.links?.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white text-slate-900 border-2 border-slate-900 font-mono text-xs font-bold rounded shadow hover:bg-slate-100 active:scale-95 transition-all"
                  >
                    <span>{project.links.demoLabel || "Interactive Link"}</span>
                    <ExternalLinkIcon className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.links?.driver && (
                  <a
                    href={project.links.driver}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-50 text-slate-900 border-2 border-slate-900 font-mono text-xs font-bold rounded shadow hover:bg-amber-100 active:scale-95 transition-all"
                  >
                    <span>{project.links.driverLabel || "Driver App Repo"}</span>
                    <ExternalLinkIcon className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <span className="text-[11px] font-mono text-slate-400">
                [ Close Document ]
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
