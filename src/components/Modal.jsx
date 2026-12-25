import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import paperCream from "../assets/paper-cream.jpg";
import TapeStrip from "./ui/TapeStrip";
import { CloseIcon, ExternalLinkIcon } from "./ui/Icons";

/**
 * Printed monograph project dossier sheet.
 * Clean archival cream paper, editorial serif heading, restrained hairline rules, zero blur lag.
 */
export default function Modal({ project, onClose, previewImage }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const modalContent = (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-[#140e0a]/72 overflow-y-auto"
      onClick={onClose}
    >
      <motion.article
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.985 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{ backgroundImage: `url(${paperCream})` }}
        className="relative w-full max-w-2xl surface-paper shadow-book border border-[#221f1c]/20 rounded-[2px] text-[#221f1c] my-auto max-h-[90vh] flex flex-col"
      >
        {/* Masking tape holding the top edge */}
        <TapeStrip
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-20"
          width="w-28"
          height="h-6"
          rotation={-1.2}
        />

        {/* Subtle inner margin rule */}
        <div className="overflow-y-auto studio-scroll p-6 sm:p-9">
          {/* Top metadata row */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#221f1c]/15">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#6d645a]">
                <span className="uppercase tracking-[0.12em]">
                  No. {project.catalogNo || "01"}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.kind}</span>
                {project.year && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </>
                )}
              </div>
              <h2
                id="dossier-title"
                className="font-serif text-3xl sm:text-[34px] font-semibold tracking-[-0.02em] text-[#1c1916] leading-[1.08]"
              >
                {project.title}
              </h2>
              <p className="font-sans text-sm text-[#5c554d] leading-snug">
                {project.subtitle}
              </p>
            </div>

            <button
              onClick={onClose}
              className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono text-[#4a443d] hover:text-[#1c1916] hover:bg-[#221f1c]/5 border border-[#221f1c]/20 rounded-[2px] transition-colors cursor-pointer"
              aria-label="Close project notes"
            >
              <CloseIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Esc</span>
            </button>
          </div>

          {/* Optional editorial artwork banner */}
          {previewImage && (
            <div className="mt-5 mb-6 bg-[#fcfaf4] p-2 pb-2.5 border border-[#221f1c]/12 shadow-paper">
              <div
                className={`w-full overflow-hidden flex items-center justify-center ${
                  project.id === "omnitrix"
                    ? "aspect-[16/9] bg-[#f2ece0]"
                    : "aspect-[16/9] bg-[#1e1b18]"
                }`}
              >
                <img
                  src={previewImage}
                  alt={project.title}
                  className={
                    project.id === "omnitrix"
                      ? "h-full w-auto object-contain"
                      : "w-full h-full object-cover"
                  }
                />
              </div>
            </div>
          )}

          {/* Narrative copy */}
          <div className="mt-5 space-y-6">
            <p className="font-sans text-[15px] leading-[1.68] text-[#2d2925]">
              {project.description}
            </p>

            {/* Highlights list */}
            {project.features?.length > 0 && (
              <section className="space-y-2.5">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8c5723]">
                  What went into it
                </h3>
                <ul className="space-y-2 border-l-2 pl-4" style={{ borderColor: project.accentColor || "#8c5723" }}>
                  {project.features.map((feat, idx) => (
                    <li key={idx} className="font-sans text-[13.5px] leading-[1.55] text-[#3a342e]">
                      {feat}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Architecture note */}
            {project.architecture && (
              <section className="bg-[#ece4d2]/75 border border-[#221f1c]/12 p-4 space-y-1.5">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5c554d]">
                  How it fits together
                </h3>
                <p className="font-mono text-[12px] leading-[1.65] text-[#2f2a25]">
                  {project.architecture}
                </p>
              </section>
            )}

            {/* Stack list (quiet inline typographic list, no rainbow pill spam) */}
            {project.tech?.length > 0 && (
              <section className="space-y-2">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5c554d]">
                  Tools &amp; pieces
                </h3>
                <div className="flex flex-wrap gap-x-2 gap-y-1.5">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="font-mono text-[11.5px] text-[#38322c] bg-[#fffdf8]/85 border border-[#221f1c]/18 px-2.5 py-0.5 rounded-[2px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Action footer */}
          <div className="mt-7 pt-4 border-t border-[#221f1c]/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.links?.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#221f1c] text-[#f6f0e4] hover:bg-[#38322c] font-sans text-xs font-medium rounded-[2px] transition-colors"
                >
                  <span>{project.links.demoLabel || "Open live link"}</span>
                  <ExternalLinkIcon className="w-3.5 h-3.5" />
                </a>
              )}
              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 px-4 py-2 font-sans text-xs font-medium rounded-[2px] transition-colors ${
                    project.links?.demo
                      ? "bg-[#fffdf8] text-[#221f1c] border border-[#221f1c]/28 hover:bg-[#ede5d5]"
                      : "bg-[#221f1c] text-[#f6f0e4] hover:bg-[#38322c]"
                  }`}
                >
                  <span>{project.links.githubLabel || "View source"}</span>
                  <ExternalLinkIcon className="w-3.5 h-3.5" />
                </a>
              )}
              {project.links?.driver && (
                <a
                  href={project.links.driver}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-transparent text-[#245e5b] border border-[#245e5b]/35 hover:bg-[#245e5b]/8 font-sans text-xs font-medium rounded-[2px] transition-colors"
                >
                  <span>{project.links.driverLabel || "Related link"}</span>
                  <ExternalLinkIcon className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="font-hand text-base text-[#5c554d] hover:text-[#1c1916] cursor-pointer underline underline-offset-4 decoration-[#221f1c]/25"
            >
              close sheet
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );

  return createPortal(modalContent, document.body);
}
