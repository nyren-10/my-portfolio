import React from "react";

/**
 * Overhead ceramic coffee mug on a natural kraft coaster for "How I Like to Build".
 */
export default function CoffeeMugItem({ imageSrc }) {
  return (
    <div className="relative w-[206px] h-[206px] select-none group flex items-center justify-center">
      {/* Round cork/kraft coaster */}
      <div className="relative w-[196px] h-[196px] rounded-full bg-gradient-to-br from-[#c9ab7a] to-[#a98956] border border-[#7c6137]/60 shadow-obj-rest group-hover:shadow-obj-lift transition-shadow duration-200 flex items-center justify-center -rotate-[4deg]">
        {/* Stitched coaster edge ring */}
        <div
          aria-hidden="true"
          className="absolute inset-[8px] rounded-full border border-dashed border-[#6b4f26]/55 pointer-events-none"
        />

        {imageSrc ? (
          <div className="relative w-[150px] h-[150px] rounded-full overflow-hidden border border-[#5e4621]/30 shadow-[0_6px_14px_rgba(0,0,0,0.32)]">
            <img
              src={imageSrc}
              alt="Ceramic coffee mug with minimal node latte art"
              className="w-full h-full object-cover scale-[1.08]"
              draggable="false"
            />
          </div>
        ) : (
          /* Clean ceramic mug fallback */
          <div className="relative w-[124px] h-[124px] rounded-full bg-[#f4efe4] border-[5px] border-[#e2d8c5] shadow-[0_8px_18px_rgba(0,0,0,0.32)] flex items-center justify-center">
            {/* Mug handle */}
            <span
              aria-hidden="true"
              className="absolute -right-[24px] top-1/2 -translate-y-1/2 w-[28px] h-[44px] rounded-r-full border-[8px] border-l-0 border-[#e9e0cf] shadow-sm -z-10"
            />
            {/* Espresso liquid */}
            <div className="w-[100px] h-[100px] rounded-full bg-gradient-to-br from-[#4d2912] via-[#2b1508] to-[#170b04] flex items-center justify-center border border-[#7a4b25]/45">
              {/* Minimal connected-nodes latte doodle */}
              <svg viewBox="0 0 80 80" className="w-14 h-14 opacity-80" fill="none">
                <line x1="25" y1="28" x2="55" y2="28" stroke="#e9d3ad" strokeWidth="2" strokeDasharray="3 3" />
                <line x1="25" y1="28" x2="40" y2="54" stroke="#e9d3ad" strokeWidth="2" />
                <line x1="55" y1="28" x2="40" y2="54" stroke="#e9d3ad" strokeWidth="2" />
                <circle cx="25" cy="28" r="6" fill="#e9d3ad" />
                <circle cx="55" cy="28" r="6" fill="#e9d3ad" />
                <circle cx="40" cy="54" r="6.5" fill="#e9d3ad" />
              </svg>
            </div>
          </div>
        )}

        {/* Quiet curved handwritten rim note */}
        <span className="absolute bottom-[10px] font-hand text-[12px] font-bold text-[#4a3416] bg-[#e6cfa3]/90 px-2 py-0.5 rounded-[2px] border border-[#7a5a2c]/30">
          how i build · 05
        </span>
      </div>
    </div>
  );
}
