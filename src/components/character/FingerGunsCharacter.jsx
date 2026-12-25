import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const TARGET_OFFSETS = {
  idle: { x: 0, y: 0, tilt: 0 },
  projects: { x: 4, y: -1, tilt: 2 },
  experience: { x: 5, y: 0, tilt: 1.5 },
  about: { x: 5, y: 1, tilt: -1 },
  certs: { x: 4, y: -2, tilt: 3 },
  resume: { x: -4, y: 3, tilt: -4 },
  github: { x: -3, y: 1, tilt: -2 },
  sticker: { x: -4, y: -1, tilt: -1.5 },
};

export default function FingerGunsCharacter({
  className = "",
  activeTarget = "idle",
}) {
  const svgRef = useRef(null);
  const headRef = useRef(null);
  const shadesRef = useRef(null);
  const eyesRef = useRef(null);
  const rightEyeRef = useRef(null);
  const glareRef = useRef(null);
  const targetOffsetRef = useRef(TARGET_OFFSETS.idle);

  useEffect(() => {
    targetOffsetRef.current = TARGET_OFFSETS[activeTarget] || TARGET_OFFSETS.idle;
  }, [activeTarget]);

  useEffect(() => {
    let rafId = null;
    const pointer = { x: 0, y: 0 };
    const current = { hx: 0, hy: 0, hr: 0, sx: 0, sy: 0, sr: 0, ex: 0, ey: 0 };

    const handlePointerMove = (e) => {
      const el = svgRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const cx = rect.left + rect.width * 0.52;
      const cy = rect.top + rect.height * 0.34;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.42)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.42)));
      pointer.x = nx;
      pointer.y = ny;
    };

    const handlePointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };

    const tick = () => {
      const bias = targetOffsetRef.current;
      const targetHx = pointer.x * 1.8 + bias.x * 0.25;
      const targetHy = pointer.y * 1.4 + bias.y * 0.25;
      const targetHr = pointer.x * 1.2 + bias.tilt * 0.7;

      const targetSx = pointer.x * 5.0 + bias.x * 0.65;
      const targetSy = pointer.y * 3.4 + bias.y * 0.65;
      const targetSr = pointer.x * 2.2 + bias.tilt * 0.6;

      const targetEx = pointer.x * 7.2 + bias.x * 0.85;
      const targetEy = pointer.y * 4.5 + bias.y * 0.85;

      const ease = 0.14;
      current.hx += (targetHx - current.hx) * ease;
      current.hy += (targetHy - current.hy) * ease;
      current.hr += (targetHr - current.hr) * ease;
      current.sx += (targetSx - current.sx) * ease;
      current.sy += (targetSy - current.sy) * ease;
      current.sr += (targetSr - current.sr) * ease;
      current.ex += (targetEx - current.ex) * ease;
      current.ey += (targetEy - current.ey) * ease;

      if (headRef.current) {
        headRef.current.setAttribute(
          "transform",
          `translate(${current.hx.toFixed(2)}, ${current.hy.toFixed(2)}) rotate(${current.hr.toFixed(2)} 168 112)`
        );
      }
      if (shadesRef.current) {
        shadesRef.current.setAttribute(
          "transform",
          `translate(${current.sx.toFixed(2)}, ${current.sy.toFixed(2)}) rotate(${current.sr.toFixed(2)} 168 114)`
        );
      }
      if (eyesRef.current) {
        eyesRef.current.setAttribute(
          "transform",
          `translate(${(current.ex - current.sx).toFixed(2)}, ${(current.ey - current.sy).toFixed(2)})`
        );
      }
      if (rightEyeRef.current) {
        rightEyeRef.current.setAttribute(
          "transform",
          `translate(${(current.ex - current.sx).toFixed(2)}, ${(current.ey - current.sy).toFixed(2)})`
        );
      }
      if (glareRef.current) {
        glareRef.current.setAttribute(
          "transform",
          `translate(${(-current.sx * 0.35).toFixed(2)}, ${(-current.sy * 0.25).toFixed(2)})`
        );
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{
        y: [-4, 4, -4],
        rotate: activeTarget === "resume" ? -2.5 : activeTarget === "certs" ? 2 : 0,
      }}
      transition={{
        y: { repeat: Infinity, duration: 3.5, ease: "easeInOut" },
        rotate: { type: "spring", stiffness: 220, damping: 18 },
      }}
      className={`relative inline-block select-none ${className}`}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 320 340"
        className="w-full h-full drop-shadow-md overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="starGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="2" floodColor="#facc15" floodOpacity="0.8" />
          </filter>
          <clipPath id="leftLensClip">
            <path d="M 118 108 C 122 95, 145 92, 154 102 C 158 115, 145 138, 125 136 C 115 135, 114 118, 118 108 Z" />
          </clipPath>
          <clipPath id="rightLensClip">
            <path d="M 168 104 C 175 92, 210 88, 222 100 C 226 115, 215 134, 182 134 C 170 134, 164 115, 168 104 Z" />
          </clipPath>
        </defs>

        {/* --- SPARKLE STARS --- */}
        <motion.g
          animate={{ scale: [1, 1.25, 1], rotate: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          transform="translate(68, 48)"
          filter="url(#starGlow)"
        >
          <path d="M -8 -12 Q 10 -22, 34 -14" stroke="#000" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path
            d="M 12 0 Q 12 12, 0 12 Q 12 12, 12 24 Q 12 12, 24 12 Q 12 12, 12 0 Z"
            fill="#facc15"
            stroke="#000"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </motion.g>

        <motion.g
          animate={{ scale: [1.2, 0.95, 1.2], rotate: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut", delay: 0.5 }}
          transform="translate(45, 195)"
          filter="url(#starGlow)"
        >
          <path d="M 8 -8 Q 18 -16, 28 -12" stroke="#000" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path
            d="M 12 0 Q 12 12, 0 12 Q 12 12, 12 24 Q 12 12, 24 12 Q 12 12, 12 0 Z"
            fill="#facc15"
            stroke="#000"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* --- CHARACTER BODY --- */}
        <path
          d="M 235 130 C 275 180, 275 250, 245 320 L 220 320 C 240 250, 235 180, 205 140 Z"
          fill="#f3c2c7"
          opacity="0.85"
        />
        <path
          d="M 148 245 C 130 250, 140 290, 165 315 L 140 320 C 120 280, 120 250, 138 238 Z"
          fill="#f3c2c7"
          opacity="0.6"
        />

        <path
          d="M 150 240 C 135 255, 140 295, 155 330 L 255 330 C 275 270, 265 190, 225 125 C 235 105, 235 70, 205 50 C 165 25, 125 45, 115 80 C 105 120, 125 155, 160 170 C 175 200, 165 220, 150 240 Z"
          fill="#ffffff"
        />

        {/* --- HEAD, SHADES & TRACKING EYES --- */}
        <g ref={headRef}>
          {/* Head Contour */}
          <path
            d="M 135 170 C 95 155, 88 105, 118 65 C 145 28, 205 28, 232 68 C 255 105, 235 160, 185 175 C 170 178, 150 176, 135 170 Z"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Left Ear flap curve */}
          <path
            d="M 112 110 C 102 114, 102 135, 115 142"
            stroke="#000000"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="#ffffff"
          />

          {/* Subtle blush ticks */}
          <path d="M 116 144 L 122 141 M 208 142 L 214 139" stroke="#f3c2c7" strokeWidth="3" strokeLinecap="round" />

          {/* Sunglasses Group (tracks pointer smoothly) */}
          <g ref={shadesRef}>
            {/* Left Sunglass Lens */}
            <path
              d="M 118 108 C 122 95, 145 92, 154 102 C 158 115, 145 138, 125 136 C 115 135, 114 118, 118 108 Z"
              fill="#0a0a0a"
              stroke="#000000"
              strokeWidth="3"
            />
            {/* Right Sunglass Lens */}
            <path
              d="M 168 104 C 175 92, 210 88, 222 100 C 226 115, 215 134, 182 134 C 170 134, 164 115, 168 104 Z"
              fill="#0a0a0a"
              stroke="#000000"
              strokeWidth="3"
            />

            {/* Subtle eyes peeking behind tinted lenses */}
            <g clipPath="url(#leftLensClip)">
              <g ref={eyesRef}>
                <circle cx="137" cy="116" r="5" fill="#1e293b" opacity="0.85" />
                <circle cx="139" cy="114.5" r="2.2" fill="#e2e8f0" opacity="0.7" />
              </g>
            </g>
            <g clipPath="url(#rightLensClip)">
              <g ref={rightEyeRef}>
                <circle cx="195" cy="113" r="5" fill="#1e293b" opacity="0.85" />
                <circle cx="197" cy="111.5" r="2.2" fill="#e2e8f0" opacity="0.7" />
              </g>
            </g>

            {/* Glossy glare reflections shift softly opposite the gaze */}
            <g ref={glareRef}>
              <path
                d="M 124 102 L 138 98"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.92"
              />
              <path
                d="M 176 98 L 202 94"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.92"
              />
            </g>

            {/* Sunglass Bridge */}
            <path
              d="M 152 108 C 158 104, 164 104, 170 108"
              stroke="#000000"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Expression Smile (reacts subtly when hovering Resume vs happy tabs) */}
          <path
            d={
              activeTarget === "resume"
                ? "M 152 145 Q 164 139, 177 146"
                : activeTarget === "certs" || activeTarget === "projects"
                  ? "M 149 137 C 156 151, 174 151, 179 134"
                  : "M 152 138 C 158 148, 172 148, 176 136"
            }
            stroke="#000000"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* --- ARMS DOING FINGER GUNS --- */}
        <g>
          <path
            d="M 188 172 C 215 160, 240 120, 245 80 C 248 50, 235 30, 202 38"
            stroke="#000000"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 204 38 C 195 40, 185 41, 165 42 C 160 42, 155 36, 160 33 C 168 30, 185 30, 195 24 C 198 18, 205 15, 208 24 C 212 32, 212 36, 204 38 Z"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M 194 25 C 196 14, 205 14, 206 24"
            stroke="#000000"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        <g>
          <path
            d="M 158 202 C 135 208, 120 225, 126 250 C 130 268, 138 288, 152 315"
            stroke="#000000"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 126 238 C 115 238, 92 238, 80 238 C 74 238, 72 230, 78 226 C 88 222, 105 224, 114 218 C 118 212, 125 212, 128 220 C 130 228, 130 234, 126 238 Z"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M 112 218 C 110 206, 120 206, 124 218"
            stroke="#000000"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 102 238 C 104 246, 114 246, 118 238"
            stroke="#000000"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 116 238 C 118 246, 126 246, 128 238"
            stroke="#000000"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        <path
          d="M 235 150 C 265 200, 260 270, 245 328"
          stroke="#000000"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </motion.div>
  );
}
