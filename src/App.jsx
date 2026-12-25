import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "./data/projects";

// Surface textures (bundled via Vite)
import woodDesk from "./assets/wood-desk.jpg";
import cuttingMat from "./assets/cutting-mat.jpg";

// Generated bespoke illustrations
import artBusbuddy from "./assets/art-busbuddy.jpg";
import artHanoi from "./assets/art-hanoi.jpg";
import artFloodsafeMap from "./assets/art-floodsafe-map.jpg";
import artNoicee from "./assets/art-noicee.jpg";
import artFloodsafePortal from "./assets/art-floodsafe-portal.jpg";
import artOmnitrix from "./assets/art-omnitrix.jpg";
import expCodefiesta from "./assets/exp-codefiesta.jpg";
import avatarPortrait from "./assets/avatar-portrait.jpg";
import heroCharacter from "./assets/hero-character.png";

// Views & modals
import BookCoverLanding from "./components/book/BookCoverLanding";
import AboutMeSection from "./components/book/AboutMeSection";
import ExperienceSection from "./components/book/ExperienceSection";
import Modal from "./components/Modal";
import GitHubDevHub from "./components/github/GitHubDevHub";

// Tactile physical desk artifacts
import NotebookItem from "./components/desk-items/NotebookItem";
import OmnitrixItem from "./components/desk-items/OmnitrixItem";
import FloppyDiskItem from "./components/desk-items/FloppyDiskItem";
import PolaroidItem from "./components/desk-items/PolaroidItem";
import CassetteItem from "./components/desk-items/CassetteItem";
import CoffeeMugItem from "./components/desk-items/CoffeeMugItem";
import FloodSafeOverviewItem from "./components/desk-items/FloodSafeOverviewItem";
import MapSimulationItem from "./components/desk-items/MapSimulationItem";
import {
  CoffeeStain,
  DraggablePencil,
  DeskHintNote,
} from "./components/desk-items/Decorations";
import {
  BookOpenIcon,
  UserIcon,
  BriefcaseIcon,
  GitHubIcon,
  ExternalLinkIcon,
} from "./components/ui/Icons";

/**
 * Central art map — swap in real photos or new illustrations in one place.
 */
const PROJECT_ART = {
  busbuddy: artBusbuddy,
  "visual-hanoi": artHanoi,
  omnitrix: artOmnitrix,
  "noicee-dashboard": artNoicee,
  "speech-recognition": null,
  "coffee-about": null,
  "floodsafe-overview": artFloodsafePortal,
  "map-simulation": artFloodsafeMap,
};

const EXP_IMAGES = {
  codefiesta: expCodefiesta,
  sih2: artOmnitrix,
  busbuddy: artBusbuddy,
  xrvr: null,
  figma: null,
  sih1: null,
};

const HERO_ASSETS = {
  avatar: avatarPortrait,
  character: heroCharacter,
};

/**
 * Draggable desk object with reliable click-vs-drag detection (GPU-only transforms).
 */
function DraggableDeskArtifact({
  project,
  initialPos,
  zIndex,
  bringToFront,
  onOpenModal,
  deskRef,
  renderGraphic,
}) {
  const isDraggingRef = useRef(false);
  const pointerStartRef = useRef({ x: 0, y: 0 });

  return (
    <motion.div
      drag
      dragConstraints={deskRef}
      dragElastic={0.08}
      dragMomentum={true}
      onPointerDown={(e) => {
        isDraggingRef.current = false;
        pointerStartRef.current = { x: e.clientX, y: e.clientY };
      }}
      onDragStart={() => {
        isDraggingRef.current = true;
        bringToFront(project.id);
      }}
      onDrag={() => {
        isDraggingRef.current = true;
      }}
      onDragEnd={() => {
        setTimeout(() => {
          isDraggingRef.current = false;
        }, 160);
      }}
      onTap={(e) => {
        const dx = e.clientX - pointerStartRef.current.x;
        const dy = e.clientY - pointerStartRef.current.y;
        if (isDraggingRef.current || Math.hypot(dx, dy) > 6) return;
        bringToFront(project.id);
        onOpenModal(project);
      }}
      onClick={(e) => {
        if (isDraggingRef.current) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      initial={{
        x: initialPos.x,
        y: initialPos.y,
        rotate: project.rotation,
      }}
      whileHover={{
        y: -4,
        scale: 1.025,
        cursor: "grab",
        transition: { duration: 0.16, ease: "easeOut" },
      }}
      whileTap={{
        scale: 0.99,
        cursor: "grabbing",
      }}
      style={{ zIndex: zIndex || 10 }}
      className="absolute cursor-grab touch-none select-none transform-gpu will-change-transform"
      role="button"
      tabIndex={0}
      aria-label={`Open project notes for ${project.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenModal(project);
        }
      }}
    >
      {renderGraphic(project.type)}
    </motion.div>
  );
}

/**
 * Computes well-spaced, non-overlapping 4x2 studio layout across desktop viewports.
 */
function computeDeskLayout(width, height) {
  const isCompactH = height <= 760;
  const matPadX = 28;
  const topSafe = isCompactH ? 88 : 104;
  const bottomSafe = isCompactH ? 18 : 28;
  const usableW = Math.max(960, width - matPadX * 2);
  const usableH = Math.max(520, height - topSafe - bottomSafe);

  const colW = usableW / 4;
  const row1Y = topSafe + (isCompactH ? 4 : Math.max(8, Math.round(usableH * 0.03)));
  const row2Y = isCompactH
    ? Math.min(height - 308, topSafe + 296)
    : topSafe + Math.max(276, Math.round(usableH * 0.51));

  const centerCol = (colIndex, itemW, nudge = 0) =>
    Math.round(matPadX + colW * colIndex + (colW - itemW) / 2 + nudge);

  return {
    busbuddy: { x: centerCol(0, 224, -6), y: row1Y },
    omnitrix: { x: centerCol(1, 224, 4), y: row1Y + (isCompactH ? 2 : 12) },
    "noicee-dashboard": { x: centerCol(2, 212, -2), y: row1Y + 6 },
    "visual-hanoi": { x: centerCol(3, 224, -12), y: row1Y + (isCompactH ? 6 : 16) },

    "coffee-about": { x: centerCol(0, 206, 8), y: row2Y + (isCompactH ? 38 : 20) },
    "speech-recognition": { x: centerCol(1, 238, -6), y: row2Y + (isCompactH ? 64 : 36) },
    "floodsafe-overview": { x: centerCol(2, 224, 4), y: row2Y - (isCompactH ? 12 : 4) },
    "map-simulation": { x: centerCol(3, 244, -10), y: row2Y + (isCompactH ? 26 : 16) },

    pencil: {
      x: Math.min(width - 52, Math.round(matPadX + usableW - 22)),
      y: Math.round(topSafe + 8),
    },
  };
}

export default function App() {
  const [activeView, setActiveView] = useState(() => {
    if (typeof window !== "undefined") {
      const v = new URLSearchParams(window.location.search).get("view");
      if (v === "cover" || v === "about" || v === "experience" || v === "projects") {
        return v;
      }
    }
    return "cover";
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [isGitHubHubOpen, setIsGitHubHubOpen] = useState(false);
  const [topZIndex, setTopZIndex] = useState(20);
  const [zIndexes, setZIndexes] = useState(() => {
    const init = {};
    projects.forEach((p, idx) => {
      init[p.id] = 10 + idx;
    });
    return init;
  });
  const [positionsKey, setPositionsKey] = useState(0);

  const deskRef = useRef(null);

  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== "undefined" ? window.innerWidth : 1440,
    height: typeof window !== "undefined" ? window.innerHeight : 820,
  }));

  useEffect(() => {
    const onResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isDesktopDesk = viewport.width >= 1024;
  const spreadPositions = computeDeskLayout(viewport.width, viewport.height);

  const bringToFront = useCallback((id) => {
    setTopZIndex((prev) => {
      const next = prev >= 50 ? 20 : prev + 1;
      setZIndexes((curr) => ({ ...curr, [id]: next }));
      return next;
    });
  }, []);

  const renderItemGraphic = (type) => {
    switch (type) {
      case "notebook":
        return <NotebookItem imageSrc={PROJECT_ART.busbuddy} />;
      case "omnitrix":
        return <OmnitrixItem imageSrc={PROJECT_ART.omnitrix} />;
      case "floppy":
        return <FloppyDiskItem imageSrc={PROJECT_ART["noicee-dashboard"]} />;
      case "polaroid":
        return <PolaroidItem imageSrc={PROJECT_ART["visual-hanoi"]} />;
      case "coffee":
        return <CoffeeMugItem imageSrc={PROJECT_ART["coffee-about"]} />;
      case "cassette":
        return <CassetteItem imageSrc={PROJECT_ART["speech-recognition"]} />;
      case "clipboard":
        return <FloodSafeOverviewItem imageSrc={PROJECT_ART["floodsafe-overview"]} />;
      case "map":
        return <MapSimulationItem imageSrc={PROJECT_ART["map-simulation"]} />;
      default:
        return null;
    }
  };

  const handleOpenProjectFromGitHub = (projectId) => {
    setActiveView("projects");
    const found = projects.find((p) => p.id === projectId);
    if (found) {
      bringToFront(found.id);
      setSelectedProject(found);
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {activeView === "cover" && (
          <motion.div
            key="view-cover"
            initial={{ opacity: 0.92 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <BookCoverLanding
              onOpenProjects={() => setActiveView("projects")}
              onOpenAboutMe={() => setActiveView("about")}
              onOpenExperience={() => setActiveView("experience")}
              onOpenGitHub={() => setIsGitHubHubOpen(true)}
              avatarSrc={HERO_ASSETS.avatar}
              characterSrc={HERO_ASSETS.character}
            />
          </motion.div>
        )}

        {activeView === "about" && (
          <motion.div
            key="view-about"
            initial={{ opacity: 0.92 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            <AboutMeSection
              onBackToCover={() => setActiveView("cover")}
              onGoToProjects={() => setActiveView("projects")}
              avatarSrc={HERO_ASSETS.avatar}
            />
          </motion.div>
        )}

        {activeView === "experience" && (
          <motion.div
            key="view-experience"
            initial={{ opacity: 0.92 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            <ExperienceSection
              onBackToCover={() => setActiveView("cover")}
              onGoToProjects={() => setActiveView("projects")}
              expImages={EXP_IMAGES}
            />
          </motion.div>
        )}

        {activeView === "projects" && (
          <motion.div
            key="view-projects"
            initial={{ opacity: 0.92 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            ref={deskRef}
            style={{ backgroundImage: `url(${woodDesk})` }}
            className={`relative w-full surface-wood ${
              isDesktopDesk ? "h-screen overflow-hidden select-none" : "min-h-screen pb-8"
            }`}
          >
            {/* Sage rubber cutting mat (desktop full-bleed absolute; mobile wraps grid cleanly) */}
            {isDesktopDesk && (
              <div
                style={{ backgroundImage: `url(${cuttingMat})` }}
                className="surface-mat rounded-[10px] border border-[#3a5248]/70 shadow-book overflow-hidden absolute inset-3 sm:inset-4 pointer-events-none"
              >
                <div className="absolute inset-0 mat-grid opacity-90" />
                <div className="hidden md:flex absolute top-1 left-6 right-6 justify-between font-mono text-[9px] text-[#ded6c0]/35">
                  {["0", "10", "20", "30", "40", "50", "60", "70", "80", "90", "100"].map(
                    (cm) => (
                      <span key={cm}>{cm}</span>
                    )
                  )}
                </div>
                <CoffeeStain
                  className="absolute"
                  style={{
                    left: `${spreadPositions["coffee-about"].x + 12}px`,
                    top: `${spreadPositions["coffee-about"].y + 18}px`,
                  }}
                />
              </div>
            )}

            {/* Soft warm studio lamp vignette */}
            <div className="fixed inset-0 studio-vignette z-10 pointer-events-none" />

            {/* Clean minimal desk toolbar */}
            <header className="relative lg:absolute top-0 lg:top-3 left-0 lg:left-6 right-0 lg:right-6 z-30 px-3 pt-3 lg:p-0 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pointer-events-auto">
                <button
                  onClick={() => setActiveView("cover")}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#e6c46a] hover:bg-[#dcb553] text-[#1d1a16] border border-[#1d1a16]/50 rounded-[2px] font-mono text-[11.5px] font-medium shadow-paper transition-colors cursor-pointer"
                >
                  <BookOpenIcon className="w-3.5 h-3.5" />
                  <span>Cover</span>
                </button>

                <button
                  onClick={() => setActiveView("about")}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f6f0e4] hover:bg-[#e9e0cd] text-[#221f1c] border border-[#221f1c]/25 rounded-[2px] font-mono text-[11.5px] shadow-paper transition-colors cursor-pointer"
                >
                  <UserIcon className="w-3.5 h-3.5" />
                  <span>About</span>
                </button>

                <button
                  onClick={() => setActiveView("experience")}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f6f0e4] hover:bg-[#e9e0cd] text-[#221f1c] border border-[#221f1c]/25 rounded-[2px] font-mono text-[11.5px] shadow-paper transition-colors cursor-pointer"
                >
                  <BriefcaseIcon className="w-3.5 h-3.5" />
                  <span>Experience</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 pointer-events-auto">
                <a
                  href="./resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#f6f0e4] hover:bg-[#e9e0cd] text-[#221f1c] border border-[#221f1c]/25 rounded-[2px] font-mono text-[11.5px] shadow-paper transition-colors"
                >
                  <span>Resume</span>
                  <ExternalLinkIcon className="w-3 h-3 opacity-70" />
                </a>

                {isDesktopDesk && (
                  <button
                    onClick={() => setPositionsKey((prev) => prev + 1)}
                    className="px-2.5 py-1.5 bg-[#1b2b25]/85 hover:bg-[#243830] text-[#dfd8c5] border border-[#dfd8c5]/20 rounded-[2px] font-mono text-[11.5px] transition-colors cursor-pointer"
                    title="Tidy artifacts back into place"
                  >
                    Tidy desk
                  </button>
                )}

                <button
                  onClick={() => setIsGitHubHubOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#221f1c] hover:bg-[#38322c] text-[#f6f0e4] border border-[#f6f0e4]/15 rounded-[2px] font-mono text-[11.5px] shadow-paper transition-colors cursor-pointer"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </button>
              </div>
            </header>

            {/* Desktop interactive draggable desk */}
            {isDesktopDesk ? (
              <>
                <div className="absolute top-[60px] left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                  <DeskHintNote />
                </div>

                <React.Fragment key={`desk-${positionsKey}`}>
                  <DraggablePencil
                    initial={spreadPositions.pencil}
                    rotation={20}
                    deskRef={deskRef}
                  />

                  <div className="relative w-full h-full">
                    {projects.map((proj) => (
                      <DraggableDeskArtifact
                        key={proj.id}
                        project={proj}
                        initialPos={spreadPositions[proj.id] || proj.initialPos}
                        zIndex={zIndexes[proj.id]}
                        bringToFront={bringToFront}
                        onOpenModal={(p) => setSelectedProject(p)}
                        deskRef={deskRef}
                        renderGraphic={renderItemGraphic}
                      />
                    ))}
                  </div>
                </React.Fragment>
              </>
            ) : (
              /* Clean scrollable studio mat grid on tablet & mobile */
              <div
                style={{ backgroundImage: `url(${cuttingMat})` }}
                className="relative z-20 mx-3 mt-4 surface-mat rounded-[10px] border border-[#3a5248]/70 shadow-book overflow-hidden px-5 pt-7 pb-12"
              >
                <div className="absolute inset-0 mat-grid opacity-90 pointer-events-none" />
                <p className="relative text-center font-hand text-base text-[#e8dfcb] mb-7">
                  tap any piece to read the notes
                </p>
                <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-8 justify-items-center max-w-2xl mx-auto">
                  {projects.map((proj) => (
                    <button
                      key={proj.id}
                      onClick={() => setSelectedProject(proj)}
                      style={{ transform: `rotate(${proj.rotation * 0.45}deg)` }}
                      className="cursor-pointer transition-transform hover:scale-[1.03] active:scale-[0.98]"
                      aria-label={`Open project notes for ${proj.title}`}
                    >
                      {renderItemGraphic(proj.type)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project dossier modal */}
      <AnimatePresence>
        {selectedProject && (
          <Modal
            project={selectedProject}
            previewImage={PROJECT_ART[selectedProject.id]}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

      {/* Honest live GitHub archive modal */}
      <AnimatePresence>
        {isGitHubHubOpen && (
          <GitHubDevHub
            isOpen={isGitHubHubOpen}
            onClose={() => setIsGitHubHubOpen(false)}
            onSelectProject={handleOpenProjectFromGitHub}
          />
        )}
      </AnimatePresence>
    </>
  );
}
