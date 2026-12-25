import React from "react";

/**
 * Stacked Polaroid instant prints showing the wooden Tower of Hanoi illustration.
 */
export default function PolaroidItem({ imageSrc }) {
  return (
    <div className="relative w-[224px] select-none group">
      {/* Second slightly offset print tucked underneath */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#ebe4d6] border border-[#221f1c]/12 rounded-[2px] rotate-[6deg] translate-x-[5px] translate-y-[4px] shadow-sm"
      />

      {/* Top main Polaroid print */}
      <div className="relative bg-[#fcfaf4] border border-[#221f1c]/14 rounded-[2px] p-2.5 pb-4 shadow-obj-rest group-hover:shadow-obj-lift transition-shadow duration-200">
        {/* Metallic wire paperclip anchored over top-left border */}
        <svg
          aria-hidden="true"
          viewBox="0 0 22 44"
          className="absolute -top-3.5 left-4 w-[18px] h-9 z-20 pointer-events-none"
          fill="none"
          style={{ filter: "drop-shadow(1px 2px 2px rgba(0,0,0,0.28))" }}
        >
          <path
            d="M7 13 L7 33 C7 37 15 37 15 33 L15 7 C15 2 3 2 3 7 L3 31 C3 40 19 40 19 31 L19 11"
            stroke="#595d61"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M7 13 L7 33 C7 37 15 37 15 33 L15 7 C15 2 3 2 3 7 L3 31 C3 40 19 40 19 31 L19 11"
            stroke="#d8dde0"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>

        {/* Photo window */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#232629] border border-[#221f1c]/12">
          {imageSrc && (
            <img
              src={imageSrc}
              alt="Wooden Tower of Hanoi puzzle illustration"
              className="w-full h-full object-cover"
              draggable="false"
            />
          )}
          {/* Subtle instant-film sheen */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(125deg, rgba(255,255,255,0.12) 0%, transparent 38%, rgba(0,0,0,0.08) 100%)",
            }}
          />
        </div>

        {/* Handwritten caption */}
        <div className="mt-2.5 px-0.5 flex items-baseline justify-between gap-2">
          <div>
            <h3 className="font-hand text-[20px] font-bold text-[#1d1a16] leading-none">
              Visual Hanoi
            </h3>
            <p className="font-mono text-[9.5px] text-[#6d645a] mt-1">
              recursion · 2ⁿ − 1 moves
            </p>
          </div>
          <span className="font-mono text-[9.5px] text-[#8a8074]">04</span>
        </div>
      </div>
    </div>
  );
}
