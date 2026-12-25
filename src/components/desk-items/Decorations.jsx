import React from "react";
import { motion } from "framer-motion";
import TapeStrip from "../ui/TapeStrip";

/**
 * Faint dried espresso ring left on the cutting mat (lightweight SVG, zero blur filters).
 */
export function CoffeeStain({ className = "", style = {} }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 160"
      style={style}
      className={`w-36 h-36 opacity-[0.18] pointer-events-none select-none ${className}`}
      fill="none"
    >
      <circle
        cx="80"
        cy="80"
        r="64"
        stroke="#0f0a06"
        strokeWidth="5"
        strokeDasharray="48 9 76 11 38 14"
        strokeLinecap="round"
      />
      <circle
        cx="79"
        cy="81"
        r="60"
        stroke="#3b2210"
        strokeWidth="2"
        strokeDasharray="18 22 40 16"
        opacity="0.7"
      />
      <circle cx="80" cy="80" r="56" fill="#1d1007" opacity="0.18" />
      <circle cx="148" cy="72" r="2.5" fill="#140b06" opacity="0.6" />
      <circle cx="22" cy="92" r="2" fill="#140b06" opacity="0.5" />
    </svg>
  );
}

/**
 * Draggable matte-ochre wooden drafting pencil (no neon colors, crisp shadow).
 */
export function DraggablePencil({ initial = { x: 1180, y: 120 }, rotation = 24, deskRef = null }) {
  return (
    <motion.div
      drag
      dragConstraints={deskRef}
      dragElastic={0.08}
      dragMomentum={true}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 1.01, cursor: "grabbing" }}
      initial={{ x: initial.x, y: initial.y, rotate: rotation }}
      className="absolute cursor-grab z-10 select-none w-8 h-52 pointer-events-auto transform-gpu"
      style={{ filter: "drop-shadow(2px 6px 8px rgba(0,0,0,0.45))" }}
      aria-label="Drafting pencil prop"
    >
      <svg viewBox="0 0 36 260" className="w-full h-full" fill="none">
        {/* Worn rosewood eraser */}
        <rect x="12" y="4" width="12" height="19" rx="3.5" fill="#c98982" stroke="#8a524c" strokeWidth="0.75" />
        {/* Brushed brass ferrule */}
        <rect x="11.5" y="21" width="13" height="20" fill="#b89a56" stroke="#755f2e" strokeWidth="0.75" />
        <line x1="11.5" y1="26" x2="24.5" y2="26" stroke="#634f24" strokeWidth="1" />
        <line x1="11.5" y1="30" x2="24.5" y2="30" stroke="#e4d098" strokeWidth="0.8" />
        <line x1="11.5" y1="35" x2="24.5" y2="35" stroke="#634f24" strokeWidth="1" />
        {/* Hexagonal ochre lacquer shaft (3 facets for real volume) */}
        <rect x="11.5" y="41" width="4.2" height="170" fill="#d9ab4c" />
        <rect x="15.7" y="41" width="4.6" height="170" fill="#c49133" />
        <rect x="20.3" y="41" width="4.2" height="170" fill="#9f7222" />
        {/* Subtle debossed stamp */}
        <text
          x="18"
          y="112"
          fill="#5c3f0e"
          fontSize="4.6"
          fontFamily="'IBM Plex Mono', monospace"
          textAnchor="middle"
          transform="rotate(-90 18 112)"
          letterSpacing="0.8"
          opacity="0.72"
        >
          HB · 2B DRAFT
        </text>
        {/* Sharpened cedar cone */}
        <polygon points="11.5,211 24.5,211 18,248" fill="#dfc197" />
        <polygon points="18,211 24.5,211 18,248" fill="#c4a272" opacity="0.55" />
        {/* Graphite tip */}
        <polygon points="16.1,237 19.9,237 18,250" fill="#2c2a28" />
      </svg>
    </motion.div>
  );
}

/**
 * Small torn cream masking-tape desk note reminding visitors objects can be moved.
 */
export function DeskHintNote({ className = "" }) {
  return (
    <div
      className={`pointer-events-none select-none z-20 inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#f4ede0] border border-[#221f1c]/22 shadow-paper -rotate-[1deg] relative ${className}`}
    >
      <TapeStrip className="absolute -top-2.5 left-1/2 -translate-x-1/2" width="w-12" height="h-3.5" rotation={2} />
      <span className="font-hand text-[13px] text-[#3a332b] leading-none">
        drag things around · tap any piece to read the notes
      </span>
    </div>
  );
}
