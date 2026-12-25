import React from "react";

/**
 * Tactile 3.5" charcoal-matte floppy diskette for Noicee Dashboard.
 */
export default function FloppyDiskItem({ imageSrc }) {
  return (
    <div className="relative w-[212px] h-[218px] select-none group">
      <div className="relative w-full h-full rounded-[6px] bg-gradient-to-br from-[#2d2b31] via-[#222026] to-[#17151a] border border-[#0f0e11] shadow-obj-rest group-hover:shadow-obj-lift transition-shadow duration-200 overflow-hidden">
        {/* Subtle cut corner illusion */}
        <div
          aria-hidden="true"
          className="absolute -top-3 -right-3 w-7 h-7 bg-[#21342d] rotate-45 border-b border-l border-[#0f0e11]"
        />

        {/* Brushed aluminum shutter slider */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-[44px] w-[104px] h-[64px] rounded-b-[4px] border-x border-b border-[#4c4d52]"
          style={{
            background:
              "linear-gradient(115deg, #c9ced2 0%, #8f959a 38%, #d7dbde 68%, #777d82 100%)",
          }}
        >
          <div className="absolute top-[11px] left-[22px] w-[18px] h-[42px] rounded-[2px] bg-[#17151a] border border-[#3e4044]" />
        </div>

        {/* Cream paper adhesive label */}
        <div className="absolute left-[18px] right-[18px] top-[76px] bottom-[16px] rounded-[3px] bg-[#f5efe2] border border-[#221f1c]/25 overflow-hidden flex flex-col">
          {/* Muted plum header strip */}
          <div className="h-[18px] bg-[#4b3f63] px-2 flex items-center justify-between">
            <span className="font-mono text-[8.5px] tracking-[0.1em] uppercase text-[#ebe5f2]">
              Noicee · Study Hub
            </span>
            <span className="font-mono text-[8.5px] text-[#d2c7e0]">03</span>
          </div>

          {/* Cozy study desk artwork strip */}
          <div className="flex-1 overflow-hidden bg-[#221f2b] border-b border-[#221f1c]/15">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt="Evening developer desk study corner illustration"
                className="w-full h-full object-cover"
                draggable="false"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-hand text-sm text-[#cfc6df]">
                study hub
              </div>
            )}
          </div>

          {/* Label caption */}
          <div className="px-2 py-1.5 bg-[#f5efe2]">
            <p className="font-hand text-[16px] font-bold text-[#1d1a16] leading-none">
              Noicee Dashboard
            </p>
            <p className="font-mono text-[8.5px] text-[#6a6258] mt-0.5 truncate">
              Flask · Gemini · Ollama
            </p>
          </div>
        </div>

        {/* Write-protect notch */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2 w-[8px] h-[8px] rounded-[1px] bg-[#0f0d12] border border-[#45414c]"
        />
      </div>
    </div>
  );
}
