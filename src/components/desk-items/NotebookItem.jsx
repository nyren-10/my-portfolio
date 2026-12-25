import React from "react";
import paperCream from "../../assets/paper-cream.jpg";
import TapeStrip from "../ui/TapeStrip";

/**
 * Physical spiral Field Notes notebook holding the BusBuddy postcard illustration.
 * Zero tacky buttons baked into the object — reads like an actual desk artifact.
 */
export default function NotebookItem({ imageSrc }) {
  return (
    <div className="relative w-[224px] select-none group">
      {/* Underlying cover board peeking out for physical thickness */}
      <div
        aria-hidden="true"
        className="absolute inset-y-[4px] -right-[4px] left-[10px] rounded-r-[4px] bg-[#2a3136] shadow-obj-rest group-hover:shadow-obj-lift transition-shadow duration-200"
      />

      {/* Main cream notebook sheet */}
      <div
        style={{ backgroundImage: `url(${paperCream})` }}
        className="relative surface-paper rounded-r-[4px] rounded-l-[2px] border border-[#221f1c]/22 pl-8 pr-3.5 pt-3.5 pb-4"
      >
        {/* Subtle margin ruling & graph texture */}
        <div className="absolute inset-0 paper-lines opacity-75 pointer-events-none rounded-r-[4px]" />
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-[26px] w-px bg-[#b85a4d]/45 pointer-events-none"
        />

        {/* Wire spiral binding along the left spine */}
        <div
          aria-hidden="true"
          className="absolute -left-[6px] top-3 bottom-3 w-6 flex flex-col justify-between pointer-events-none"
        >
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div key={i} className="relative flex items-center">
              <span className="w-[18px] h-[7px] rounded-full border-[2px] border-[#6b7075] border-r-transparent bg-transparent block -rotate-[6deg] shadow-[0_1px_1px_rgba(0,0,0,0.28)]" />
              <span className="w-[5px] h-[5px] rounded-full bg-[#241c17] -ml-[4px] shrink-0" />
            </div>
          ))}
        </div>

        {/* Taped Udaipur campus bus illustration */}
        <div className="relative bg-[#fcfaf4] p-1 border border-[#221f1c]/15 shadow-sm">
          <TapeStrip
            className="absolute -top-2 right-2 z-10"
            width="w-12"
            height="h-3.5"
            rotation={7}
          />
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#2b3030]">
            {imageSrc && (
              <img
                src={imageSrc}
                alt="Yellow college bus driving along Udaipur lake hills"
                className="w-full h-full object-cover"
                draggable="false"
              />
            )}
          </div>
        </div>

        {/* Quiet handwritten caption */}
        <div className="relative mt-3 space-y-0.5">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-hand text-[22px] font-bold text-[#1d1a16] leading-none">
              BusBuddy
            </h3>
            <span className="font-mono text-[9.5px] text-[#7c7368]">01</span>
          </div>
          <p className="font-sans text-[11px] text-[#575048] leading-snug">
            Live campus bus tracker · WebSockets &amp; Postgres
          </p>
        </div>
      </div>
    </div>
  );
}
