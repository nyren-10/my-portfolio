import React from "react";
import paperCream from "../../assets/paper-cream.jpg";

/**
 * Walnut masonite mini-clipboard holding the FloodSafe Overview Portal sheet.
 */
export default function FloodSafeOverviewItem({ imageSrc }) {
  return (
    <div className="relative w-[224px] select-none group pt-2.5">
      {/* Spring metal clamp resting above top edge */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
      >
        <div
          className="w-[26px] h-[11px] rounded-t-[5px] border border-[#44484d] flex items-center justify-center"
          style={{
            background: "linear-gradient(180deg, #e2e6e9 0%, #8f959b 100%)",
          }}
        >
          <span className="w-[7px] h-[7px] rounded-full bg-[#2b241d]" />
        </div>
        <div
          className="w-[82px] h-[18px] rounded-[2px] border border-[#3d4146] shadow-sm -mt-[2px] flex items-center justify-around px-3"
          style={{
            background: "linear-gradient(180deg, #d7dce0 0%, #8e949a 62%, #686d73 100%)",
          }}
        >
          <span className="w-[5px] h-[5px] rounded-full bg-[#474b50]" />
          <span className="w-[5px] h-[5px] rounded-full bg-[#474b50]" />
        </div>
      </div>

      {/* Masonite board */}
      <div className="relative bg-gradient-to-br from-[#5d3c23] via-[#4a2e1a] to-[#341f11] rounded-[8px] border border-[#24150a] p-2 pt-3 shadow-obj-rest group-hover:shadow-obj-lift transition-shadow duration-200">
        {/* Pinned briefing sheet */}
        <div
          style={{ backgroundImage: `url(${paperCream})` }}
          className="relative surface-paper rounded-[2px] border border-[#221f1c]/22 p-2.5 pt-3.5 text-[#221f1c]"
        >
          {/* Thin architectural header bar */}
          <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-[#221f1c]/15">
            <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#2d5d7b]">
              Relief portal
            </span>
            <span className="font-mono text-[8.5px] text-[#7c7368]">07</span>
          </div>

          {/* Elevation artwork */}
          <div className="mt-2 aspect-[4/3] w-full overflow-hidden bg-[#dfe8ec] border border-[#221f1c]/14">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt="Architectural flood relief shelter cross-section illustration"
                className="w-full h-full object-cover"
                draggable="false"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-hand text-sm text-[#395569]">
                shelter briefing
              </div>
            )}
          </div>

          <div className="mt-2 space-y-0.5">
            <h3 className="font-serif text-[17px] font-semibold text-[#1c1916] leading-tight">
              FloodSafe Overview
            </h3>
            <p className="font-mono text-[8.5px] text-[#2d5d7b] truncate">
              floodsafe-overview.vercel.app
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
