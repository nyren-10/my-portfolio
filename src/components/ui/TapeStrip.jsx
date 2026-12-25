import React from "react";

/**
 * Translucent torn-edge masking tape strip (lightweight CSS, zero blur filters).
 */
export default function TapeStrip({
  className = "",
  rotation = -2,
  width = "w-20",
  height = "h-5",
  tone = "cream",
}) {
  const toneStyle =
    tone === "sage"
      ? {
          background:
            "linear-gradient(180deg, rgba(196, 210, 198, 0.72) 0%, rgba(176, 194, 180, 0.66) 100%)",
        }
      : tone === "blue"
      ? {
          background:
            "linear-gradient(180deg, rgba(198, 212, 224, 0.72) 0%, rgba(178, 196, 212, 0.66) 100%)",
        }
      : undefined;

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `rotate(${rotation}deg)`,
        ...toneStyle,
      }}
      className={`masking-tape pointer-events-none select-none ${width} ${height} ${className}`}
    />
  );
}
