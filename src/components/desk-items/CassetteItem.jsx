import React from "react";

/**
 * Analog audio cassette tape for the Python Basic Speech Recognition project.
 */
export default function CassetteItem({ imageSrc }) {
  return (
    <div className="relative w-[238px] h-[152px] select-none group">
      <div className="relative w-full h-full rounded-[9px] bg-gradient-to-b from-[#2b2e33] to-[#1b1d21] border border-[#101114] shadow-obj-rest group-hover:shadow-obj-lift transition-shadow duration-200 p-[10px]">
        {/* Four tiny corner screws */}
        {[
          "top-[6px] left-[6px]",
          "top-[6px] right-[6px]",
          "bottom-[6px] left-[6px]",
          "bottom-[6px] right-[6px]",
        ].map((pos, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`absolute ${pos} w-[6px] h-[6px] rounded-full bg-[#696e75] border border-[#141619]`}
          />
        ))}

        {/* Paper cassette label */}
        <div className="relative w-full h-[106px] rounded-[3px] bg-[#f4ede0] border border-[#221f1c]/20 overflow-hidden flex flex-col">
          {/* Header band */}
          <div className="h-[16px] bg-[#2d4b6b] border-b-2 border-[#c48a2c] px-2 flex items-center justify-between">
            <span className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-[#eef2f5]">
              Side A · Python Voice
            </span>
            <span className="font-mono text-[7.5px] text-[#dce4ec]">06</span>
          </div>

          {/* Middle label area with subtle hand-inked soundwave motif */}
          <div className="relative flex-1 px-2.5 pt-1 overflow-hidden">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt="Analog microphone and soundwave illustration"
                className="absolute inset-0 w-full h-full object-cover opacity-55"
                draggable="false"
              />
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 210 90"
                className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
                fill="none"
              >
                <path
                  d="M0 44 Q 14 26, 26 44 T 52 44 T 78 30 T 104 54 T 130 34 T 156 50 T 182 40 T 210 44"
                  stroke="#2d4b6b"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M0 50 Q 18 62, 34 48 T 68 52 T 102 42 T 136 56 T 172 44 T 210 50"
                  stroke="#c48a2c"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            )}
            <div className="relative z-10 flex items-baseline justify-between">
              <h3 className="font-hand text-[17px] font-bold text-[#1d1a16] leading-tight">
                Speech Recognition
              </h3>
            </div>
            <p className="relative z-10 font-mono text-[8.5px] text-[#3a342e] leading-none">
              SpeechRecognition · pyttsx3
            </p>

            {/* Twin spool cutout window */}
            <div className="relative z-10 mx-auto mt-1.5 w-[124px] h-[34px] rounded-[17px] bg-[#16181c] border border-[#474c54] flex items-center justify-between px-2.5">
              {/* Left spool */}
              <div className="w-[24px] h-[24px] rounded-full bg-[#e8e0cf] border-[3px] border-[#3d3832] flex items-center justify-center">
                <div className="w-[8px] h-[8px] rounded-full bg-[#16181c]" />
              </div>
              {/* Magnetic tape bridge */}
              <div className="flex-1 h-[10px] mx-1.5 bg-[#3a2618] border-y border-[#1e150e]" />
              {/* Right spool */}
              <div className="w-[24px] h-[24px] rounded-full bg-[#e8e0cf] border-[3px] border-[#3d3832] flex items-center justify-center">
                <div className="w-[8px] h-[8px] rounded-full bg-[#16181c]" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom trapezoid guide ridge */}
        <div
          aria-hidden="true"
          className="mx-auto mt-[5px] w-[148px] h-[18px] bg-[#14161a] border border-[#32363c]"
          style={{ clipPath: "polygon(6% 0%, 94% 0%, 100% 100%, 0% 100%)" }}
        >
          <div className="flex items-center justify-around h-full px-6">
            <span className="w-[7px] h-[7px] rounded-full bg-[#2b2e33] border border-[#494e56]" />
            <span className="w-[7px] h-[7px] rounded-full bg-[#2b2e33] border border-[#494e56]" />
          </div>
        </div>
      </div>
    </div>
  );
}
