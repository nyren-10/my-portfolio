import React from "react";
import TapeStrip from "../ui/TapeStrip";

/**
 * Quarter-folded archival field survey map for the FloodSafe Map Simulation.
 */
export default function MapSimulationItem({ imageSrc }) {
  return (
    <div className="relative w-[244px] select-none group">
      {/* Underlying folded edge peeking behind */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#1e3734] border border-[#0f2220] rounded-[2px] rotate-[3deg] translate-x-[4px] translate-y-[4px] shadow-sm"
      />

      {/* Main map sheet */}
      <div className="relative bg-[#eae2cf] p-[6px] rounded-[2px] border border-[#221f1c]/25 shadow-obj-rest group-hover:shadow-obj-lift transition-shadow duration-200">
        <TapeStrip
          className="absolute -top-2.5 right-6 z-20"
          width="w-16"
          height="h-4"
          rotation={3.5}
        />

        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1e3b38] border border-[#221f1c]/20">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt="Cartographic flood evacuation topographic map illustration"
              className="w-full h-full object-cover"
              draggable="false"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-hand text-sm text-[#d4e6e3]">
              evacuation map
            </div>
          )}

          {/* Realistic vertical & horizontal fold crease shading (pure CSS gradients) */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[10px] pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.16) 46%, rgba(255,255,255,0.22) 52%, transparent 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[10px] pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.14) 46%, rgba(255,255,255,0.18) 52%, transparent 100%)",
            }}
          />
        </div>

        {/* Map legend footer */}
        <div className="mt-2 px-0.5 flex items-baseline justify-between gap-2">
          <div>
            <h3 className="font-hand text-[19px] font-bold text-[#1d1a16] leading-none">
              FloodSafe Map Sim
            </h3>
            <p className="font-mono text-[8.5px] text-[#245e5b] mt-0.5">
              H3 cells · OSM routing · live
            </p>
          </div>
          <span className="font-mono text-[9.5px] text-[#7c7368]">08</span>
        </div>
      </div>
    </div>
  );
}
