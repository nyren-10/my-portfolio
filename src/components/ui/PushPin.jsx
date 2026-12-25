import React from "react";

/**
 * Realistic enamel pushpin anchored directly into paper/cork.
 * Uses simple gradients and contact ellipses (zero expensive blur filters).
 */
const PIN_PALETTE = {
  red: { light: "#d96b59", mid: "#a63a2b", dark: "#631e16" },
  brass: { light: "#e5c16c", mid: "#b8872d", dark: "#6d4e14" },
  teal: { light: "#5fa39e", mid: "#245e5b", dark: "#133634" },
  slate: { light: "#7a95b3", mid: "#2d4b6b", dark: "#192b3d" },
  plum: { light: "#9f87b8", mid: "#5c4675", dark: "#322440" },
  sage: { light: "#7eaa89", mid: "#3b6b4a", dark: "#1f3b28" },
  rose: { light: "#d4848c", mid: "#99444e", dark: "#5c252c" },
};

export default function PushPin({ color = "red", className = "", tilt = 0 }) {
  const c = PIN_PALETTE[color] || PIN_PALETTE.red;
  const uid = `epin-${color}`;

  return (
    <div
      aria-hidden="true"
      style={{ transform: `rotate(${tilt}deg)` }}
      className={`w-6 h-8 pointer-events-none select-none ${className}`}
    >
      <svg viewBox="0 0 28 36" className="w-full h-full overflow-visible" fill="none">
        <defs>
          <radialGradient id={`${uid}-head`} cx="35%" cy="28%" r="70%">
            <stop offset="0%" stopColor={c.light} />
            <stop offset="52%" stopColor={c.mid} />
            <stop offset="100%" stopColor={c.dark} />
          </radialGradient>
          <linearGradient id={`${uid}-neck`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={c.dark} />
            <stop offset="42%" stopColor={c.light} />
            <stop offset="100%" stopColor={c.dark} />
          </linearGradient>
        </defs>

        {/* Angled soft drop shadow on the paper surface */}
        <ellipse cx="16.5" cy="31.5" rx="7.5" ry="2.6" fill="rgba(18, 12, 8, 0.34)" />
        {/* Tiny puncture dimple where the needle enters the paper */}
        <ellipse cx="14" cy="30" rx="2.6" ry="1.1" fill="#18120e" opacity="0.85" />
        {/* Steel pin shaft */}
        <path d="M13 23.5 L13.6 30 L14.4 30 L15 23.5 Z" fill="#8b929a" />
        <path d="M13.6 23.5 L13.9 30 L14.2 30 L14.4 23.5 Z" fill="#d8dde2" />
        {/* Lower collar resting above needle */}
        <ellipse cx="14" cy="23.5" rx="6.6" ry="2.1" fill={c.dark} />
        <ellipse cx="14" cy="22.8" rx="6.2" ry="1.8" fill={c.mid} />
        {/* Hourglass grip */}
        <path
          d="M10.4 13.5 C10.4 17.5, 9 20.5, 7.6 22.4 C10.2 23.4, 17.8 23.4, 20.4 22.4 C19 20.5, 17.6 17.5, 17.6 13.5 Z"
          fill={`url(#${uid}-neck)`}
        />
        {/* Enamel cap */}
        <ellipse cx="14" cy="11.2" rx="8.4" ry="6.8" fill={c.dark} />
        <ellipse cx="14" cy="10.2" rx="8" ry="6.4" fill={`url(#${uid}-head)`} />
        {/* Subtle specular glint */}
        <ellipse cx="11.2" cy="7.4" rx="2.8" ry="1.4" fill="#fffaf0" opacity="0.65" />
        <circle cx="9.8" cy="6.6" r="0.9" fill="#ffffff" opacity="0.85" />
      </svg>
    </div>
  );
}
