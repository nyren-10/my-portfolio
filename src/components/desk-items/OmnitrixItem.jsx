import React from "react";
import TapeStrip from "../ui/TapeStrip";

/**
 * Tactile matte-slate hardware specimen card for Omnitrix (SIH offline AI project).
 * Replaces neon clipart with industrial-design restraint.
 */
export default function OmnitrixItem({ imageSrc }) {
  return (
    <div className="relative w-[224px] select-none group">
      <div className="relative rounded-[8px] bg-gradient-to-br from-[#232629] via-[#1c1f21] to-[#151719] border border-[#0f1012] p-3 shadow-obj-rest group-hover:shadow-obj-lift transition-shadow duration-200">
        {/* Corner brass fasteners */}
        {[
          "top-2 left-2",
          "top-2 right-2",
          "bottom-2 left-2",
          "bottom-2 right-2",
        ].map((pos, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`absolute ${pos} w-[5px] h-[5px] rounded-full bg-[#9e8049] border border-[#47381c]`}
          />
        ))}

        {/* Small taped label along top edge */}
        <div className="relative -mt-5 mb-2 flex justify-center">
          <div className="relative px-2.5 py-0.5 bg-[#f2e8cf] border border-[#221f1c]/25 -rotate-[2deg] shadow-sm">
            <span className="font-hand text-[12px] font-bold text-[#2b2620] leading-none">
              SIH team build
            </span>
          </div>
        </div>

        {/* Dial artwork window */}
        <div className="relative aspect-square w-full rounded-[4px] overflow-hidden bg-[#f2ece0] border border-[#3d4640]">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt="Matte slate industrial dial illustration representing Omnitrix"
              className="w-full h-full object-cover"
              draggable="false"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              {/* Restrained fallback dial if image is not bundled */}
              <svg viewBox="0 0 120 120" className="w-[74%] h-[74%]" fill="none">
                <circle cx="60" cy="60" r="52" stroke="#5d645f" strokeWidth="5" fill="#1b261f" />
                <circle cx="60" cy="60" r="41" fill="#3a6e4c" stroke="#223b2c" strokeWidth="2" />
                <polygon points="60,58 31,26 89,26" fill="#141816" />
                <polygon points="60,62 31,94 89,94" fill="#141816" />
                <circle cx="60" cy="60" r="4" fill="#89bd97" />
              </svg>
            </div>
          )}
        </div>

        {/* Bottom etched plate */}
        <div className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5">
          <div>
            <h3 className="font-serif text-[17px] font-semibold text-[#ede6d8] leading-none">
              Omnitrix
            </h3>
            <p className="font-mono text-[9px] text-[#9aa89e] mt-1">
              offline intranet · Ollama
            </p>
          </div>
          <span className="font-mono text-[9.5px] text-[#7c8a80]">02</span>
        </div>

        <TapeStrip
          className="hidden"
          width="w-10"
          height="h-3"
        />
      </div>
    </div>
  );
}
