import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  SparkleStarIcon,
  BookOpenIcon,
  CodeIcon,
  TargetIcon,
} from "../ui/Icons";
import AvatarDoodle from "../character/AvatarDoodle";

/* Compact custom SVG icons for Quest Log (zero emojis) */
function QuillIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
      <line x1="16" y1="8" x2="2" y2="22" />
      <line x1="17.5" y1="15" x2="9" y2="15" />
    </svg>
  );
}

function GamepadIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="20" height="12" rx="4" />
      <line x1="6" y1="12" x2="10" y2="12" />
      <line x1="8" y1="10" x2="8" y2="14" />
      <circle cx="15.5" cy="11" r="0.8" fill="currentColor" />
      <circle cx="17.5" cy="13" r="0.8" fill="currentColor" />
    </svg>
  );
}

function PencilIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

/**
 * Redacted sharpie marker bar that lifts on hover (or tap on mobile).
 */
function RedactedBar({ text, declassified = false, tilt = -0.6 }) {
  const [revealed, setRevealed] = useState(false);
  const isOpen = declassified || revealed;

  return (
    <button
      type="button"
      onClick={() => setRevealed((prev) => !prev)}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      className="relative inline-flex items-baseline align-baseline mx-0.5 px-1.5 py-0 cursor-pointer focus:outline-none"
      title={isOpen ? "Move away to re-redact" : "Hover or tap to lift redaction"}
    >
      <span
        className={`relative z-0 font-mono text-[11px] sm:text-[11.5px] font-bold px-0.5 rounded-sm transition-colors duration-200 ${
          isOpen
            ? "bg-amber-200/85 text-slate-950 underline decoration-dotted decoration-amber-700"
            : "text-transparent"
        }`}
      >
        {text}
      </span>

      <span
        aria-hidden="true"
        style={{
          transform: isOpen
            ? `translateY(-92%) rotate(${tilt * 2.5}deg) scaleY(0.28)`
            : `rotate(${tilt}deg)`,
          opacity: isOpen ? 0 : 1,
        }}
        className="absolute inset-0 z-10 rounded-[2px] bg-[#141414] shadow-[0_1px_2px_rgba(0,0,0,0.45)] transition-all duration-200 ease-out pointer-events-none flex items-center justify-center"
      >
        <span className="w-full h-[1px] bg-white/10" />
      </span>
    </button>
  );
}

const LANGUAGES = [
  { name: "C", level: 3, tag: "fundamentals" },
  { name: "Cpp", level: 3, tag: "problem solving" },
  { name: "Python", level: 4, tag: "daily driver" },
  { name: "HTML", level: 4, tag: "markup" },
  { name: "CSS", level: 3, tag: "styling & quirks" },
  { name: "Javascript", level: 3, tag: "interactive UI" },
  { name: "PostgreSQL", level: 4, tag: "schemas & logs" },
];

const WORKFLOW_STEPS = [
  {
    id: 1,
    x: 38,
    y: 72,
    w: 146,
    h: 58,
    title: "1. Spot Pain",
    sub: "real annoyance",
    note: "Spot something broken in real life — like college buses running completely blind every morning.",
  },
  {
    id: 2,
    x: 210,
    y: 72,
    w: 146,
    h: 58,
    title: "2. Sketch Flow",
    sub: "pen & notebook",
    note: "Grab a pen before touching a keyboard. Draw boxes, data arrows, and where state actually lives.",
  },
  {
    id: 3,
    x: 382,
    y: 72,
    w: 148,
    h: 58,
    title: "3. Find Flaws",
    sub: "spaghetti check",
    note: "Notice the first sketch looks messy, cross it out, flip back to Step 2, and redraw it cleaner.",
  },
  {
    id: 4,
    x: 382,
    y: 186,
    w: 148,
    h: 58,
    title: "4. Core Backend",
    sub: "Python / PG / WS",
    note: "Once the arrows feel honest, build the API routes, WebSockets, and normalized database tables.",
  },
  {
    id: 5,
    x: 210,
    y: 186,
    w: 146,
    h: 58,
    title: "5. Wire Client",
    sub: "tactile UI",
    note: "Connect a playful frontend (React, maps, state) so real humans actually enjoy clicking around.",
  },
  {
    id: 6,
    x: 38,
    y: 186,
    w: 146,
    h: 58,
    title: "6. Box & Ship",
    sub: "Docker Compose",
    note: "Wrap it in containers so spinning up the stack takes one command — then learn from real bugs.",
  },
];

const PACKET_NODES = [
  {
    id: "client",
    x: 12,
    y: 54,
    w: 102,
    h: 56,
    label: "Driver App",
    sub: "GPS client",
    color: "#fef08a",
    note: "Driver's phone sends live lat/lng ticks every few seconds along the bus route.",
  },
  {
    id: "server",
    x: 154,
    y: 54,
    w: 108,
    h: 56,
    label: "WS Server",
    sub: "Python core",
    color: "#bfdbfe",
    note: "Validates payloads, writes history, and fans updates out over WebSockets.",
  },
  {
    id: "db",
    x: 300,
    y: 18,
    w: 108,
    h: 52,
    label: "PostgreSQL",
    sub: "routes & logs",
    color: "#bbf7d0",
    note: "Normalized tables for buses, stops, schedules, and driver location history.",
  },
  {
    id: "students",
    x: 420,
    y: 86,
    w: 108,
    h: 56,
    label: "Student Map",
    sub: "live riders",
    color: "#fed7aa",
    note: "Every open campus map updates instantly — no more squinting at timetables.",
  },
];

const PING_SEGMENTS = [
  {
    from: { x: 114, y: 82 },
    to: { x: 154, y: 82 },
    activeNode: "server",
    label: "1/4: Driver GPS ping → WS Server",
    ms: 14,
  },
  {
    from: { x: 262, y: 70 },
    to: { x: 300, y: 44 },
    activeNode: "db",
    label: "2/4: INSERT bus_coords → PostgreSQL",
    ms: 23,
  },
  {
    from: { x: 300, y: 56 },
    to: { x: 262, y: 84 },
    activeNode: "server",
    label: "3/4: ACK row committed ← PostgreSQL",
    ms: 31,
  },
  {
    from: { x: 262, y: 96 },
    cx: 340,
    cy: 126,
    to: { x: 420, y: 114 },
    activeNode: "students",
    label: "4/4: WS broadcast → Student Map!",
    ms: 42,
  },
];

const BOOKMARK_TABS = [
  { id: 0, page: 0, spread: 0, label: "01 Stats", bg: "bg-[#fde68a] hover:bg-[#fef08a]" },
  { id: 1, page: 1, spread: 0, label: "02 Process", bg: "bg-[#bfdbfe] hover:bg-[#dbeafe]" },
  { id: 2, page: 2, spread: 1, label: "03 Builds", bg: "bg-[#bbf7d0] hover:bg-[#dcfce7]" },
  { id: 3, page: 3, spread: 1, label: "04 Quests", bg: "bg-[#fed7aa] hover:bg-[#ffedd5]" },
];

const SIDE_QUESTS = [
  {
    id: "poetry",
    title: "Poetry",
    badge: "LATE NIGHT",
    caption: "Short verses whenever thoughts pile up past midnight.",
    icon: QuillIcon,
    bg: "bg-[#fef9c3]",
    accent: "text-amber-800 border-amber-400 bg-amber-100",
    tilt: -1.4,
  },
  {
    id: "doodles",
    title: "Quick Doodles",
    badge: "SKETCHBOOK",
    caption: "Silly characters and notebook cartoons like the ones here.",
    icon: PencilIcon,
    bg: "bg-[#eff6ff]",
    accent: "text-blue-900 border-blue-300 bg-blue-100",
    tilt: 1.2,
  },
  {
    id: "games",
    title: "Cozy Games",
    badge: "RECHARGE",
    caption: "Peaceful worlds with great game feel and zero stress.",
    games: [
      "Animal Crossing: New Horizons",
      "Pokémon: Let's Go, Pikachu!",
      "Minecraft",
    ],
    icon: GamepadIcon,
    bg: "bg-[#ecfdf5]",
    accent: "text-emerald-900 border-emerald-400 bg-emerald-100",
    tilt: 0.9,
  },
  {
    id: "thrillers",
    title: "Mystery Thrillers",
    badge: "RARE DROP",
    caption: "Gripping detective novels when a quiet weekend opens up.",
    icon: BookOpenIcon,
    bg: "bg-[#f5f3ff]",
    accent: "text-purple-900 border-purple-300 bg-purple-100",
    tilt: -1.1,
  },
];

export default function AboutMeSection({ onBackToCover, onGoToProjects }) {
  const [activeSpread, setActiveSpread] = useState(0); // 0 = P1-2, 1 = P3-4
  const [mobilePage, setMobilePage] = useState(0); // 0..3
  const [direction, setDirection] = useState(1);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );

  // Interactive page states
  const [activeStepId, setActiveStepId] = useState(3);
  const [declassifyAll, setDeclassifyAll] = useState(false);

  // BusBuddy packet ping state
  const [isPinging, setIsPinging] = useState(false);
  const [pingCount, setPingCount] = useState(0);
  const [activePacketNode, setActivePacketNode] = useState("client");
  const [selectedNodeInfo, setSelectedNodeInfo] = useState(PACKET_NODES[0].note);
  const [packetStatus, setPacketStatus] = useState("Idle — click PING BUS to trace a hop");
  const [packetPos, setPacketPos] = useState({ x: 63, y: 82, visible: true });
  const pingTimerRef = useRef(null);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const activeStep =
    WORKFLOW_STEPS.find((s) => s.id === activeStepId) || WORKFLOW_STEPS[2];

  const triggerPing = useCallback(() => {
    if (pingTimerRef.current) {
      window.clearInterval(pingTimerRef.current);
      pingTimerRef.current = null;
    }

    setIsPinging(true);
    setPingCount((c) => c + 1);
    setActivePacketNode("client");
    setPacketPos({ x: 114, y: 82, visible: true });
    setPacketStatus(PING_SEGMENTS[0].label);

    const segDuration = 520;
    const totalDuration = segDuration * PING_SEGMENTS.length;
    const startTime = Date.now();

    pingTimerRef.current = window.setInterval(() => {
      const elapsed = Math.max(0, Date.now() - startTime);
      if (elapsed >= totalDuration) {
        window.clearInterval(pingTimerRef.current);
        pingTimerRef.current = null;
        setPacketPos({ x: 420, y: 114, visible: true });
        setActivePacketNode("students");
        setPacketStatus("Delivered! Round-trip ~42ms (fake campus ping)");
        setIsPinging(false);
        return;
      }

      const segIdx = Math.min(
        PING_SEGMENTS.length - 1,
        Math.floor(elapsed / segDuration)
      );
      const t = (elapsed - segIdx * segDuration) / segDuration;
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const seg = PING_SEGMENTS[segIdx];

      let x;
      let y;
      if (seg.cx !== undefined && seg.cy !== undefined) {
        const inv = 1 - ease;
        x = inv * inv * seg.from.x + 2 * inv * ease * seg.cx + ease * ease * seg.to.x;
        y = inv * inv * seg.from.y + 2 * inv * ease * seg.cy + ease * ease * seg.to.y;
      } else {
        x = seg.from.x + (seg.to.x - seg.from.x) * ease;
        y = seg.from.y + (seg.to.y - seg.from.y) * ease;
      }

      setPacketPos({ x, y, visible: true });
      setActivePacketNode(seg.activeNode);
      const prevMs = segIdx > 0 ? PING_SEGMENTS[segIdx - 1].ms : 0;
      setPacketStatus(`${seg.label} (${Math.round(seg.ms * ease + prevMs * (1 - ease))}ms)`);
    }, 30);
  }, []);

  // Auto-ping once when viewing Spread 2 (Page 3)
  useEffect(() => {
    const viewingBuilds = isDesktop ? activeSpread === 1 : mobilePage === 2;
    if (!viewingBuilds) return undefined;
    const timer = window.setTimeout(() => {
      triggerPing();
    }, 520);
    return () => {
      window.clearTimeout(timer);
      if (pingTimerRef.current) window.clearInterval(pingTimerRef.current);
    };
  }, [isDesktop, activeSpread, mobilePage, triggerPing]);

  useEffect(() => {
    return () => {
      if (pingTimerRef.current) window.clearInterval(pingTimerRef.current);
    };
  }, []);

  const goToTab = useCallback(
    (tab) => {
      if (isDesktop) {
        if (tab.spread !== activeSpread) {
          setDirection(tab.spread > activeSpread ? 1 : -1);
          setActiveSpread(tab.spread);
        }
        setMobilePage(tab.page);
      } else {
        if (tab.page !== mobilePage) {
          setDirection(tab.page > mobilePage ? 1 : -1);
          setMobilePage(tab.page);
          setActiveSpread(tab.spread);
        }
      }
    },
    [isDesktop, activeSpread, mobilePage]
  );

  const handlePrev = useCallback(() => {
    if (isDesktop) {
      if (activeSpread > 0) {
        setDirection(-1);
        setActiveSpread(0);
        setMobilePage(0);
      }
    } else if (mobilePage > 0) {
      setDirection(-1);
      const next = mobilePage - 1;
      setMobilePage(next);
      setActiveSpread(Math.floor(next / 2));
    }
  }, [isDesktop, activeSpread, mobilePage]);

  const handleNext = useCallback(() => {
    if (isDesktop) {
      if (activeSpread < 1) {
        setDirection(1);
        setActiveSpread(1);
        setMobilePage(2);
      }
    } else if (mobilePage < 3) {
      setDirection(1);
      const next = mobilePage + 1;
      setMobilePage(next);
      setActiveSpread(Math.floor(next / 2));
    }
  }, [isDesktop, activeSpread, mobilePage]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handlePrev, handleNext]);

  const canPrev = isDesktop ? activeSpread > 0 : mobilePage > 0;
  const canNext = isDesktop ? activeSpread < 1 : mobilePage < 3;
  const pageLabel = isDesktop
    ? `Pages ${activeSpread * 2 + 1}–${activeSpread * 2 + 2} / 4`
    : `Page ${mobilePage + 1} of 4`;

  /* Page Renderers */
  const renderPage1 = () => (
    <section className="relative flex flex-col justify-between h-full px-6 sm:px-8 lg:px-9 lg:pr-10 py-4 sm:py-5 lg:py-4 xl:py-6 overflow-y-auto custom-scrollbar bg-[#fcf8ee]">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(55, 85, 130, 0.22) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-[10.5px] font-mono font-bold text-slate-500 uppercase tracking-widest border-b border-slate-300/80 pb-1.5">
        <span>Character Sheet // P.01</span>
        <span>Udaipur, RJ</span>
      </div>

      {/* Identity Block */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-center gap-4 my-auto pt-2 pb-2 xl:pt-4 xl:pb-3">
        <div className="relative shrink-0 bg-white p-1.5 xl:p-2 rounded-xl border-[3px] border-slate-900 shadow-[4px_4px_0px_#0f172a] -rotate-2">
          <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-3.5 bg-[#fef08a]/90 border border-amber-300 rotate-2 pointer-events-none" />
          <AvatarDoodle className="w-16 h-16 sm:w-20 sm:h-20 xl:w-24 xl:h-24" />
        </div>

        <div className="text-center sm:text-left min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="px-2.5 py-0.5 bg-slate-950 text-white font-mono text-[10.5px] font-bold rounded">
              @nyren-10
            </span>
            <span className="px-2.5 py-0.5 bg-amber-100 text-amber-950 border border-amber-300 font-mono text-[10.5px] font-bold rounded">
              LVL 2 // B.TECH
            </span>
          </div>
          <h1 className="font-hand text-4xl sm:text-5xl font-extrabold text-slate-950 leading-none">
            Mayank Teli
          </h1>
          <p className="font-sketch text-xl sm:text-2xl text-slate-700 leading-snug">
            &ldquo;Draws boxes &amp; arrows first, panics about syntax later.&rdquo;
          </p>
        </div>
      </div>

      {/* Character Stats Card */}
      <div className="relative z-10 border-[3px] border-slate-950 rounded-xl bg-[#fffdf7] shadow-[4px_4px_0px_#0f172a] p-3.5 sm:p-4 xl:p-5 space-y-2.5 xl:space-y-4 my-auto">
        <div className="flex items-center justify-between border-b-2 border-slate-950/80 pb-2">
          <span className="font-hand text-2xl font-extrabold text-slate-950 leading-none">
            Character Stats
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 bg-emerald-100 text-emerald-900 border border-emerald-400 rounded">
            Techno NJR
          </span>
        </div>

        <div className="space-y-2 xl:space-y-3 text-xs sm:text-sm">
          <div className="flex items-center gap-3 border-b border-dashed border-slate-200 pb-1.5 xl:pb-2">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-amber-900 bg-amber-100 px-2 py-0.5 xl:py-1 rounded shrink-0 w-[86px] text-center border border-amber-300">
              Class
            </span>
            <span className="font-sans font-bold text-slate-900">
              Full-Stack / Aspiring Game Dev
            </span>
          </div>

          <div className="flex items-center gap-3 border-b border-dashed border-slate-200 pb-1.5 xl:pb-2">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-blue-900 bg-blue-100 px-2 py-0.5 xl:py-1 rounded shrink-0 w-[86px] text-center border border-blue-300">
              Passive
            </span>
            <span className="font-sans font-semibold text-slate-800">
              Refuses to code before sketching
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-rose-900 bg-rose-100 px-2 py-0.5 xl:py-1 rounded shrink-0 w-[86px] text-center border border-rose-300">
              Weakness
            </span>
            <span className="font-sans font-semibold text-slate-800">
              Over-engineering side projects
            </span>
          </div>
        </div>

        {/* Languages & XP Bars */}
        <div className="pt-2 xl:pt-3 border-t border-slate-300/80 space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-600">
              Languages &amp; XP Bars
            </span>
            <span className="font-sketch text-base font-bold text-amber-900">
              ...and still learning them!
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {LANGUAGES.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center justify-between gap-2 font-mono text-xs font-bold text-slate-900 bg-[#f6f1e4] px-3 py-1.5 rounded-md border border-slate-400/75"
              >
                <span className="truncate">{lang.name}</span>
                <span className="flex items-center gap-1 shrink-0" aria-label={`${lang.level} of 5`}>
                  {[1, 2, 3, 4, 5].map((pip) => (
                    <span
                      key={pip}
                      className={`w-2 h-3 rounded-[2px] border border-slate-900 ${
                        pip <= lang.level ? "bg-slate-900" : "bg-white/70"
                      }`}
                    />
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-3 text-[10.5px] font-mono text-slate-500">
        <span>turn page →</span>
        <span>01</span>
      </div>
    </section>
  );

  const renderPage2 = () => (
    <section className="relative flex flex-col justify-between h-full px-6 sm:px-8 lg:px-10 lg:pl-11 py-5 sm:py-6 lg:py-7 overflow-y-auto custom-scrollbar bg-[#faf6eb]">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(45, 90, 160, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(45, 90, 160, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-[10.5px] font-mono font-bold text-slate-500 uppercase tracking-widest border-b border-slate-300/80 pb-1.5">
        <span>Workflow Loop // P.02</span>
        <span>Interactive Diagram</span>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 pt-3">
        <div>
          <h2 className="font-hand text-3xl sm:text-4xl font-extrabold text-slate-950 leading-none">
            How I Actually Build Things
          </h2>
          <p className="font-sketch text-lg text-slate-600 mt-0.5">
            Messy drawings first, clean code second.
          </p>
        </div>
        <span className="font-mono text-[10px] font-bold text-rose-800 bg-rose-50 px-2.5 py-1 rounded border border-rose-300 shrink-0">
          tap any step
        </span>
      </div>

      {/* Full-page scaled looping workflow SVG */}
      <div className="relative z-10 my-auto py-2">
        <svg
          viewBox="0 0 560 286"
          className="w-full h-auto max-h-[340px] overflow-visible"
          role="img"
          aria-label="Interactive looping 6-step development workflow flowchart"
        >
          <defs>
            <marker
              id="inkArrowLg"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0f172a" />
            </marker>
            <marker
              id="redArrowLg"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#be123c" />
            </marker>
          </defs>

          {/* Forward arrows */}
          <path d="M 184 101 Q 197 97, 208 101" stroke="#0f172a" strokeWidth="2.6" fill="none" markerEnd="url(#inkArrowLg)" />
          <path d="M 356 101 Q 369 105, 380 101" stroke="#0f172a" strokeWidth="2.6" fill="none" markerEnd="url(#inkArrowLg)" />
          <path d="M 456 130 Q 460 158, 456 184" stroke="#0f172a" strokeWidth="2.6" fill="none" markerEnd="url(#inkArrowLg)" />
          <path d="M 382 215 Q 369 219, 358 215" stroke="#0f172a" strokeWidth="2.6" fill="none" markerEnd="url(#inkArrowLg)" />
          <path d="M 210 215 Q 197 211, 186 215" stroke="#0f172a" strokeWidth="2.6" fill="none" markerEnd="url(#inkArrowLg)" />

          {/* RED DASHED FEEDBACK LOOP */}
          <path
            d="M 456 72 C 448 18, 294 18, 283 70"
            stroke="#be123c"
            strokeWidth="2.5"
            strokeDasharray="7 5"
            fill="none"
            markerEnd="url(#redArrowLg)"
          />
          <rect
            x="320"
            y="10"
            width="104"
            height="23"
            rx="5"
            fill="#fff1f2"
            stroke="#fb7185"
            strokeWidth="1.4"
          />
          <text
            x="372"
            y="26"
            textAnchor="middle"
            fill="#be123c"
            fontFamily="'Caveat', cursive"
            fontSize="17"
            fontWeight="700"
          >
            messy, redraw!
          </text>

          {/* RETURN LOOP: Step 6 -> Step 1 */}
          <path
            d="M 38 215 C 6 215, 6 101, 36 101"
            stroke="#64748b"
            strokeWidth="2.2"
            strokeDasharray="6 4"
            fill="none"
            markerEnd="url(#inkArrowLg)"
          />
          <path
            d="M 111 246 C 111 268, 128 268, 152 268"
            stroke="#94a3b8"
            strokeWidth="1.4"
            strokeDasharray="3 3"
            fill="none"
          />
          <text
            x="292"
            y="272"
            textAnchor="middle"
            fill="#475569"
            fontFamily="'Caveat', cursive"
            fontSize="17.5"
            fontWeight="700"
          >
            real users break stuff → back to step 1 &amp; iterate
          </text>

          {/* Nodes */}
          {WORKFLOW_STEPS.map((step) => {
            const isActive = activeStepId === step.id;
            const isFlaw = step.id === 3;
            return (
              <g
                key={step.id}
                transform={`translate(${step.x}, ${step.y})`}
                onClick={() => setActiveStepId(step.id)}
                onMouseEnter={() => setActiveStepId(step.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveStepId(step.id);
                  }
                }}
              >
                <rect
                  x="3.5"
                  y="3.5"
                  width={step.w}
                  height={step.h}
                  rx="8"
                  fill="#0f172a"
                  opacity={isActive ? "1" : "0.2"}
                />
                <rect
                  x="0"
                  y="0"
                  width={step.w}
                  height={step.h}
                  rx="8"
                  fill={isActive ? "#fef08a" : isFlaw ? "#fff1f2" : "#ffffff"}
                  stroke={isFlaw ? "#9f1239" : "#0f172a"}
                  strokeWidth={isActive ? "3" : "2.2"}
                />
                <text
                  x={step.w / 2}
                  y="26"
                  textAnchor="middle"
                  fill="#0f172a"
                  fontFamily="'Patrick Hand', cursive"
                  fontSize="18"
                  fontWeight="700"
                >
                  {step.title}
                </text>
                <text
                  x={step.w / 2}
                  y="45"
                  textAnchor="middle"
                  fill="#475569"
                  fontFamily="'Space Mono', monospace"
                  fontSize="10"
                  fontWeight="700"
                >
                  {step.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Unclipped Interactive Step Detail Card */}
      <motion.div
        key={activeStep.id}
        initial={{ opacity: 0.7, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.16 }}
        className="relative z-10 bg-[#fef9c3] border-[2.5px] border-slate-950 rounded-xl p-4 shadow-[3px_3px_0px_#0f172a]"
      >
        <span className="absolute -top-2.5 right-6 w-14 h-3.5 bg-white/80 border border-amber-300 rotate-2 pointer-events-none" />
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-amber-950">
            Step {activeStep.id} of 6 // {activeStep.sub}
          </span>
          <span className="font-hand text-lg font-extrabold text-slate-950">
            {activeStep.title}
          </span>
        </div>
        <p className="font-sans text-xs sm:text-sm text-slate-900 leading-relaxed">
          {activeStep.note}
        </p>
      </motion.div>

      <div className="relative z-10 flex items-center justify-between pt-3 text-[10.5px] font-mono text-slate-500">
        <span>02</span>
        <span>next spread: builds →</span>
      </div>
    </section>
  );

  const renderPage3 = () => (
    <section className="relative flex flex-col justify-between h-full px-6 sm:px-8 lg:px-9 lg:pr-10 py-4 sm:py-5 lg:py-4 xl:py-6 overflow-y-auto custom-scrollbar bg-[#fcf8ee]">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(transparent 23px, rgba(160, 145, 118, 0.28) 24px)",
          backgroundSize: "100% 24px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-[10.5px] font-mono font-bold text-slate-500 uppercase tracking-widest border-b border-slate-300/80 pb-1.5">
        <span>Field Artifacts // P.03</span>
        <span>Interactive Paper</span>
      </div>

      <div className="relative z-10 flex flex-col justify-center gap-3 xl:gap-5 my-auto py-2">
        {/* Artifact 1: Omnitrix Redacted Dossier */}
        <article className="relative bg-[#efe6d0] border-[2.5px] border-slate-900 rounded-md p-3 xl:p-4 shadow-[4px_4px_0px_rgba(15,23,42,0.85)] -rotate-[0.4deg]">
          <svg
            className="absolute -top-3.5 left-5 w-7 h-9 text-slate-700 pointer-events-none drop-shadow-sm"
            viewBox="0 0 28 38"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path d="M9 12V28C9 32 19 32 19 28V8C19 4 11 4 11 8V25C11 27 16 27 16 25V12" />
          </svg>

          <span className="hidden sm:inline-block absolute -top-2.5 right-3 px-2 py-0.5 border-2 border-rose-800 text-rose-800 font-mono text-[9.5px] font-extrabold uppercase tracking-widest rotate-6 bg-[#efe6d0]/95 rounded-sm pointer-events-none">
            OFFLINE · SIH
          </span>

          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-900/75 pb-2 mb-2.5 pt-1">
            <div>
              <span className="font-mono text-[9.5px] font-bold text-slate-700 block uppercase tracking-wider">
                FILE #SIH-OMNI // CLASSIFIED BRIEF
              </span>
              <h2 className="font-hand text-2xl sm:text-[26px] font-extrabold text-slate-950 leading-none">
                Omnitrix Intranet LLM
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setDeclassifyAll((prev) => !prev)}
              className={`px-2.5 py-1 rounded font-mono text-[10px] font-extrabold uppercase border-2 border-slate-950 shadow-[2px_2px_0px_#0f172a] transition-all cursor-pointer active:scale-95 ${
                declassifyAll
                  ? "bg-amber-200 text-slate-950"
                  : "bg-slate-950 text-amber-200 hover:bg-slate-800"
              }`}
            >
              {declassifyAll ? "RE-REDACT" : "DECLASSIFY ALL"}
            </button>
          </div>

          <div className="space-y-2 font-sans text-xs sm:text-[13px] text-slate-900 leading-relaxed">
            <p>
              Confidential teams can&apos;t leak files to public APIs, so we deployed{" "}
              <RedactedBar text="multiple local Ollama models" declassified={declassifyAll} tilt={-0.7} />{" "}
              inside an{" "}
              <RedactedBar text="air-gapped private intranet" declassified={declassifyAll} tilt={0.8} />{" "}
              with{" "}
              <RedactedBar text="zero cloud egress" declassified={declassifyAll} tilt={-0.5} />.
            </p>
            <p>
              An{" "}
              <RedactedBar text="orchestrator model" declassified={declassifyAll} tilt={0.6} />{" "}
              routes prompts to local specialists — code, summaries, or{" "}
              <RedactedBar text=".docx / .xlsx / .pdf" declassified={declassifyAll} tilt={-0.9} />{" "}
              analysis. Hybrid sandbox:{" "}
              <RedactedBar text="Noicee (Gemini + Ollama)" declassified={declassifyAll} tilt={0.5} />.
            </p>
          </div>

          <div className="mt-2.5 pt-1.5 border-t border-dashed border-slate-600/40 flex items-center justify-between text-[10px] font-mono text-slate-700">
            <span>Hover or tap marker bars to peek</span>
            <span className="font-bold text-rose-800">EYES ONLY</span>
          </div>
        </article>

        {/* Artifact 2: BusBuddy Ping Sketch */}
        <article className="relative bg-[#f7fbff] border-[2.5px] border-slate-900 rounded-md p-3 xl:p-4 shadow-[4px_4px_0px_rgba(15,23,42,0.85)] rotate-[0.35deg]">
          <span className="absolute -top-2.5 right-10 w-16 h-4 bg-[#fef08a]/85 border border-amber-300 -rotate-3 pointer-events-none" />

          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div>
              <span className="font-mono text-[9.5px] font-bold text-blue-800 block uppercase tracking-wider">
                BUSBUDDY // LIVE TRANSIT FLOW
              </span>
              <h2 className="font-hand text-2xl sm:text-[26px] font-extrabold text-slate-950 leading-none">
                Backend Ping Sketch
              </h2>
            </div>

            <button
              type="button"
              onClick={triggerPing}
              className="px-3 py-1 bg-[#facc15] hover:bg-[#fde047] text-slate-950 border-2 border-slate-950 rounded font-mono text-[10.5px] font-extrabold shadow-[2px_2px_0px_#0f172a] transition-all cursor-pointer active:scale-95 flex items-center gap-1.5"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isPinging ? "bg-rose-600 animate-ping" : "bg-emerald-600"
                }`}
              />
              <span>{isPinging ? "PINGING..." : "PING BUS"}</span>
            </button>
          </div>

          <svg
            viewBox="0 0 540 156"
            className="w-full h-auto max-h-[138px] xl:max-h-[168px] rounded border border-blue-200/90 bg-white/85 cursor-pointer"
            onClick={triggerPing}
            style={{
              backgroundImage:
                "linear-gradient(rgba(59,130,246,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.08) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          >
            <defs>
              <marker
                id="blueArrowP3"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#1e3a8a" />
              </marker>
            </defs>

            <path d="M 114 82 L 152 82" stroke="#1e3a8a" strokeWidth="2.2" fill="none" markerEnd="url(#blueArrowP3)" />
            <path d="M 262 70 L 298 46" stroke="#1e3a8a" strokeWidth="2.2" fill="none" markerEnd="url(#blueArrowP3)" />
            <path d="M 300 56 L 264 82" stroke="#15803d" strokeWidth="1.8" strokeDasharray="4 3" fill="none" markerEnd="url(#blueArrowP3)" />
            <path d="M 262 96 Q 340 126, 418 114" stroke="#c2410c" strokeWidth="2.2" fill="none" markerEnd="url(#blueArrowP3)" />

            <text x="133" y="75" textAnchor="middle" fill="#1e3a8a" fontFamily="'Space Mono', monospace" fontSize="8.5" fontWeight="700">GPS</text>
            <text x="276" y="48" textAnchor="middle" fill="#1e3a8a" fontFamily="'Space Mono', monospace" fontSize="8" fontWeight="700">SQL</text>
            <text x="342" y="136" textAnchor="middle" fill="#9a3412" fontFamily="'Space Mono', monospace" fontSize="8.5" fontWeight="700">WS broadcast</text>

            {PACKET_NODES.map((node) => {
              const isLit = activePacketNode === node.id;
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePacketNode(node.id);
                    setSelectedNodeInfo(node.note);
                    triggerPing();
                  }}
                  className="cursor-pointer"
                >
                  <rect x="2.5" y="2.5" width={node.w} height={node.h} rx="7" fill="#0f172a" opacity={isLit ? "0.95" : "0.18"} />
                  <rect x="0" y="0" width={node.w} height={node.h} rx="7" fill={isLit ? node.color : "#ffffff"} stroke="#0f172a" strokeWidth={isLit ? "2.8" : "2"} />
                  <text x={node.w / 2} y="24" textAnchor="middle" fill="#0f172a" fontFamily="'Patrick Hand', cursive" fontSize="16" fontWeight="700">{node.label}</text>
                  <text x={node.w / 2} y="41" textAnchor="middle" fill="#475569" fontFamily="'Space Mono', monospace" fontSize="9" fontWeight="700">{node.sub}</text>
                </g>
              );
            })}

            {packetPos.visible && (
              <g transform={`translate(${packetPos.x}, ${packetPos.y})`}>
                <circle r="11" fill="#ef4444" opacity="0.26" />
                <circle r="6.5" fill="#facc15" stroke="#0f172a" strokeWidth="2.2" />
                <circle r="2.2" fill="#dc2626" />
              </g>
            )}
          </svg>

          <div className="mt-2 px-2.5 py-1.5 rounded bg-slate-950 text-emerald-300 font-mono text-[10.5px] flex items-center justify-between gap-2">
            <span className="truncate">{packetStatus}</span>
            <span className="text-amber-300 shrink-0 font-bold">ping #{pingCount}</span>
          </div>
          <p className="font-sans text-xs text-slate-700 mt-1.5 leading-snug">
            {selectedNodeInfo}
          </p>
        </article>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-2 text-[10.5px] font-mono text-slate-500">
        <span>← spread 1</span>
        <span>03</span>
      </div>
    </section>
  );

  const renderPage4 = () => (
    <section className="relative flex flex-col justify-between h-full px-6 sm:px-8 lg:px-10 lg:pl-11 py-5 sm:py-6 lg:py-7 overflow-y-auto custom-scrollbar bg-[#faf5e8]">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(rgba(120, 82, 34, 0.22) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-[10.5px] font-mono font-bold text-slate-500 uppercase tracking-widest border-b border-slate-300/80 pb-1.5">
        <span>Side Quest Log // P.04</span>
        <span>Off-Screen Inventory</span>
      </div>

      <div className="relative z-10 pt-3 flex items-start justify-between gap-3">
        <div>
          <h2 className="font-hand text-3xl sm:text-4xl font-extrabold text-slate-950 leading-none">
            My Side Quests
          </h2>
          <p className="font-sketch text-lg text-slate-600 mt-0.5">
            What keeps me inspired away from terminal logs.
          </p>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-100 border border-amber-300 rounded font-mono text-[10px] font-bold text-amber-950 shrink-0">
          <SparkleStarIcon className="w-3 h-3 text-amber-600" />
          <span>4/4 ACTIVE</span>
        </span>
      </div>

      {/* 2x2 Visual RPG Quest Cards */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 my-auto py-3">
        {SIDE_QUESTS.map((quest) => {
          const Icon = quest.icon;
          return (
            <motion.div
              key={quest.id}
              whileHover={{ rotate: 0, scale: 1.03, y: -2 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              style={{ rotate: `${quest.tilt}deg` }}
              className={`relative ${quest.bg} border-[2.5px] border-slate-950 rounded-xl p-4 shadow-[3px_4px_0px_#0f172a] flex flex-col gap-2`}
            >
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3 bg-white/75 border border-slate-300/80 pointer-events-none" />

              <div className="flex items-center justify-between gap-2">
                <div className="w-8 h-8 rounded-lg bg-white border-2 border-slate-900 flex items-center justify-center shadow-[1px_2px_0px_#0f172a] shrink-0">
                  <Icon className="w-4 h-4 text-slate-900" />
                </div>
                <span className={`px-2 py-0.5 rounded border font-mono text-[9px] font-extrabold tracking-wider ${quest.accent}`}>
                  {quest.badge}
                </span>
              </div>

              <h3 className="font-hand text-2xl font-extrabold text-slate-950 leading-none pt-0.5">
                {quest.title}
              </h3>

              <p className="font-sans text-xs text-slate-800 leading-snug">
                {quest.caption}
              </p>

              {quest.games && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {quest.games.map((g) => (
                    <span
                      key={g}
                      className="px-2 py-0.5 bg-white border border-emerald-700/60 rounded font-mono text-[9.5px] font-bold text-emerald-950"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Main Quest Strip + Bottom-Right Desk CTA */}
      <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t-2 border-dashed border-slate-300/90">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 border-2 border-emerald-900 flex items-center justify-center shrink-0">
            <TargetIcon className="w-4 h-4 text-emerald-900" />
          </div>
          <div className="min-w-0">
            <span className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-emerald-800">
              Main Quest
            </span>
            <span className="block font-hand text-xl font-extrabold text-slate-950 leading-tight truncate">
              Game Developer &amp; Designer
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onGoToProjects}
          className="shrink-0 px-5 py-2.5 bg-slate-950 hover:bg-slate-800 text-white font-mono text-xs font-bold rounded-lg shadow-[3px_3px_0px_rgba(0,0,0,0.45)] transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Explore My Desk</span>
          <ArrowRightIcon className="w-4 h-4 text-yellow-300" />
        </button>
      </div>
    </section>
  );

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-desk-wood flex flex-col items-center justify-between p-2.5 sm:p-4 lg:p-5 select-none">
      {/* Warm desk lamp ambience */}
      <div className="absolute inset-0 lamp-glow pointer-events-none z-10" />

      {/* Top Bar: single Book Cover button only */}
      <header className="relative z-30 w-full max-w-[1260px] flex items-center justify-between mb-2 shrink-0">
        <button
          type="button"
          onClick={onBackToCover}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#fbf7ee] hover:bg-amber-100 text-slate-950 border-2 border-slate-950 rounded-lg font-mono text-xs font-bold shadow-[3px_3px_0px_rgba(0,0,0,0.75)] transition-all active:scale-95 cursor-pointer"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          <span>Book Cover</span>
        </button>

        <span className="font-mono text-[11px] font-bold text-amber-100/90 bg-[#1a110b]/85 border border-amber-700/40 px-3 py-1 rounded shadow-md tracking-wider">
          CHAPTER 01 // RPG SKETCHBOOK
        </span>

        <span className="font-mono text-[10.5px] sm:text-[11px] font-bold text-amber-200/90 bg-[#1a110b]/80 border border-amber-700/40 px-2 sm:px-2.5 py-1 rounded inline-flex items-center gap-1.5">
          <CodeIcon className="w-3.5 h-3.5 text-amber-400 hidden sm:inline" />
          <span>{pageLabel}</span>
        </span>
      </header>

      {/* Center Book Wrapper with Protruding Right-Edge Bookmark Tabs */}
      <div className="relative z-20 w-full max-w-[1260px] flex-1 min-h-0 flex lg:pr-24">
        <div className="relative w-full h-full flex">
          {/* Desktop Paper Bookmark Tabs sticking out right edge */}
          <nav
            aria-label="About flipbook page bookmarks"
            className="hidden lg:flex flex-col justify-center gap-3 absolute -right-[94px] top-8 bottom-8 z-[15] pointer-events-none"
          >
            {BOOKMARK_TABS.map((tab) => {
              const isActive = activeSpread === tab.spread;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  onClick={() => goToTab(tab)}
                  animate={{ x: isActive ? 10 : 0 }}
                  whileHover={{ x: 14 }}
                  whileTap={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className={`pointer-events-auto relative w-[104px] py-2.5 pl-3.5 pr-2.5 rounded-r-lg border-2 border-l-0 border-slate-950 font-mono text-[10.5px] font-extrabold text-slate-950 text-left shadow-[4px_4px_0px_rgba(0,0,0,0.6),inset_8px_0_12px_-6px_rgba(0,0,0,0.28)] cursor-pointer ${tab.bg} ${
                    isActive ? "ring-1 ring-amber-100/60" : "opacity-85"
                  }`}
                >
                  {tab.label}
                </motion.button>
              );
            })}
          </nav>

          {/* Leather Hardcover Spread */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative z-20 w-full h-full bg-leather-cover p-2 sm:p-3 rounded-2xl border-[4px] border-[#4a2b1c] shadow-[0_28px_70px_rgba(0,0,0,0.92),0_10px_24px_rgba(0,0,0,0.7)] flex"
          >
            {/* Left stacked page edge */}
            <div
              aria-hidden="true"
              className="hidden sm:block w-2 my-1 rounded-l-sm bg-gradient-to-r from-[#b8ab92] via-[#e9e1cf] to-[#d6cab2] border-r border-[#9a8b70] shrink-0"
            />

            {/* Open Pages Frame */}
            <div
              className="relative flex-1 min-h-0 bg-[#fbf7ee] rounded-lg border border-[#cfc3aa] shadow-[inset_0_0_40px_rgba(48,28,12,0.12)] overflow-hidden"
              style={{ perspective: "1800px" }}
            >
              {/* Center Spine Gutter Shadow & Stitched Binding Loops (desktop) */}
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-14 z-30"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(40,22,10,0) 0%, rgba(40,22,10,0.12) 28%, rgba(28,14,6,0.34) 48%, rgba(15,7,2,0.5) 50%, rgba(28,14,6,0.34) 52%, rgba(40,22,10,0.12) 72%, rgba(40,22,10,0) 100%)",
                }}
              >
                <div className="h-full flex flex-col justify-evenly items-center py-8">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="w-7 h-1.5 rounded-full bg-gradient-to-r from-[#6b5340] via-[#b89a7a] to-[#6b5340] border border-[#2d1a0d]/80 shadow-sm opacity-80"
                    />
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {isDesktop ? (
                  <motion.div
                    key={`spread-${activeSpread}`}
                    initial={{ opacity: 0, x: direction * 28, rotateY: direction * -3 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    exit={{ opacity: 0, x: direction * -28, rotateY: direction * 3 }}
                    transition={{ duration: 0.24, ease: "easeOut" }}
                    className="w-full h-full grid grid-cols-2"
                  >
                    {activeSpread === 0 ? (
                      <>
                        {renderPage1()}
                        {renderPage2()}
                      </>
                    ) : (
                      <>
                        {renderPage3()}
                        {renderPage4()}
                      </>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key={`mobile-page-${mobilePage}`}
                    initial={{ opacity: 0, x: direction * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -24 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="w-full h-full"
                  >
                    {mobilePage === 0 && renderPage1()}
                    {mobilePage === 1 && renderPage2()}
                    {mobilePage === 2 && renderPage3()}
                    {mobilePage === 3 && renderPage4()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right stacked page edge */}
            <div
              aria-hidden="true"
              className="hidden sm:block w-2 my-1 rounded-r-sm bg-gradient-to-l from-[#b8ab92] via-[#e9e1cf] to-[#d6cab2] border-l border-[#9a8b70] shrink-0"
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom Tactile Spread Turn Controls */}
      <footer className="relative z-30 w-full max-w-[1260px] flex items-center justify-between gap-2 mt-2 shrink-0 lg:pr-24">
        <button
          type="button"
          onClick={handlePrev}
          disabled={!canPrev}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border-2 font-mono text-xs font-bold transition-all ${
            canPrev
              ? "bg-[#fbf7ee] hover:bg-amber-100 text-slate-950 border-slate-950 shadow-[2px_2px_0px_rgba(0,0,0,0.75)] cursor-pointer active:scale-95"
              : "bg-[#2a1f18]/70 text-amber-200/35 border-amber-900/40 cursor-not-allowed"
          }`}
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          <span>{isDesktop ? "Prev Pages" : "Prev"}</span>
        </button>

        {/* Mobile mini tab dots / Desktop spread indicator */}
        <div className="flex items-center gap-2">
          <div className="hidden lg:flex items-center gap-1.5 bg-[#1a110b]/85 border border-amber-700/40 px-3 py-1 rounded-lg">
            {[0, 1].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  if (s !== activeSpread) {
                    setDirection(s > activeSpread ? 1 : -1);
                    setActiveSpread(s);
                    setMobilePage(s * 2);
                  }
                }}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeSpread === s ? "w-6 bg-amber-400" : "w-2 bg-amber-200/40 hover:bg-amber-200/70"
                }`}
                aria-label={`Jump to spread ${s + 1}`}
              />
            ))}
            <span className="ml-2 font-mono text-[11px] font-bold text-amber-100">
              {pageLabel}
            </span>
          </div>

          <div className="flex lg:hidden items-center gap-1">
            {BOOKMARK_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => goToTab(tab)}
                className={`px-2 py-1 rounded font-mono text-[10px] font-bold border transition-all ${
                  mobilePage === tab.page
                    ? `${tab.bg} border-slate-950 text-slate-950`
                    : "bg-[#1a110b]/80 border-amber-800/50 text-amber-200/80"
                }`}
              >
                {tab.id + 1}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleNext}
          disabled={!canNext}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border-2 font-mono text-xs font-bold transition-all ${
            canNext
              ? "bg-[#facc15] hover:bg-[#fde047] text-slate-950 border-slate-950 shadow-[2px_2px_0px_rgba(0,0,0,0.75)] cursor-pointer active:scale-95"
              : "bg-[#2a1f18]/70 text-amber-200/35 border-amber-900/40 cursor-not-allowed"
          }`}
        >
          <span>{isDesktop ? "Next Pages" : "Next"}</span>
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </button>
      </footer>
    </div>
  );
}
