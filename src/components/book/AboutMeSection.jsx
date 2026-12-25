import React from "react";
import { motion } from "framer-motion";
import woodDesk from "../../assets/wood-desk.jpg";
import paperCream from "../../assets/paper-cream.jpg";
import TapeStrip from "../ui/TapeStrip";
import AvatarDoodle from "../character/AvatarDoodle";
import { ArrowLeftIcon, ArrowRightIcon } from "../ui/Icons";

/**
 * Chapter 01 — About Mayank Teli.
 * Structured like an open personal notebook spread (editorial serif + humanist body + quiet pen notes).
 * Preserves the exact navigation requested:
 *   - Top bar: single "← Book Cover" button on the left (no duplicate desk button up top)
 *   - Bottom band: single dark "Explore My Desk →" button inside the game-dev dream note
 *   - Languages explicitly listed as Mayank wrote them: C, Cpp, Python, HTML, CSS, Javascript, PostgreSQL
 */
export default function AboutMeSection({ onBackToCover, onGoToProjects, avatarSrc }) {
  const languages = [
    "C",
    "Cpp",
    "Python",
    "HTML",
    "CSS",
    "Javascript",
    "PostgreSQL",
  ];

  const hobbies = [
    {
      title: "Writing Poetry",
      note: "Whenever thoughts pile up or a line sticks in my head. My favorite way to write outside pure logic.",
    },
    {
      title: "Quick Doodles",
      note: "Grabbing a pen and sketching silly characters, faces, and margin cartoons when I'm thinking through an idea.",
    },
    {
      title: "Cozy Games",
      note: "Slow games where you can admire thoughtful design: Animal Crossing: New Horizons, Pokémon: Let's Go, Pikachu!, and Minecraft.",
    },
    {
      title: "Mystery Novels",
      note: "Not often—only when I actually have a quiet stretch—but a good detective thriller pulls me right in.",
    },
  ];

  return (
    <div
      style={{ backgroundImage: `url(${woodDesk})` }}
      className="relative min-h-screen w-full surface-wood flex flex-col"
    >
      <div className="fixed inset-0 studio-vignette z-0" />

      {/* Quiet top bar — only "Book Cover" on left, chapter label centered */}
      <header className="sticky top-0 z-30 px-4 sm:px-8 py-3 bg-[#f6f0e4]/95 border-b border-[#221f1c]/15 backdrop-blur-sm flex items-center justify-between">
        <button
          onClick={onBackToCover}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-[#221f1c] hover:bg-[#221f1c]/6 font-mono text-xs border border-[#221f1c]/22 rounded-[2px] transition-colors cursor-pointer"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          <span>Book Cover</span>
        </button>

        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6d645a]">
          Chapter 01 · About Me
        </span>

        <div className="w-[100px] hidden sm:block" aria-hidden="true" />
      </header>

      {/* Open notebook page resting on the wooden desk */}
      <main className="relative z-10 flex-1 px-3 sm:px-8 py-8 sm:py-12">
        <motion.article
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ backgroundImage: `url(${paperCream})` }}
          className="relative max-w-4xl mx-auto surface-paper shadow-book border border-[#221f1c]/15 px-6 sm:px-12 md:px-16 py-10 sm:py-14 space-y-12 text-[#221f1c]"
        >
          <TapeStrip
            className="absolute -top-3 left-10"
            width="w-24"
            height="h-6"
            rotation={-2.5}
          />
          <TapeStrip
            className="absolute -top-3 right-12 hidden sm:block"
            width="w-20"
            height="h-5"
            rotation={3}
          />

          {/* 1. Opening intro — editorial asymmetry */}
          <section className="flex flex-col sm:flex-row items-center sm:items-start gap-7 sm:gap-10 pb-10 border-b border-[#221f1c]/15">
            <div className="shrink-0 flex flex-col items-center">
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 bg-[#fcf8ef] p-1.5 border border-[#221f1c]/18 shadow-paper -rotate-[2deg]">
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt="Sketch portrait of Mayank Teli"
                    className="w-full h-full object-cover ink-blend"
                  />
                ) : (
                  <AvatarDoodle className="w-full h-full" />
                )}
              </div>
              <span className="mt-2 font-hand text-sm text-[#6d645a]">
                self-sketch, Udaipur
              </span>
            </div>

            <div className="flex-1 text-center sm:text-left space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8c5723]">
                Mayank Teli · @nyren-10 · Techno NJR, Udaipur
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.025em] text-[#1c1916] leading-[1.06]">
                Hey, I&rsquo;m Mayank.
              </h1>
              <p className="font-sans text-[15.5px] sm:text-base text-[#2f2a25] leading-[1.72] max-w-2xl">
                I&rsquo;m a B.Tech computer science student from Udaipur, Rajasthan. My long-term dream is to become a <strong className="font-semibold text-[#1c1916]">game developer and game designer</strong>, though right now I spend most of my time exploring web applications, Python backends, databases, and figuring out how systems actually stay standing.
              </p>
              <p className="font-sans text-[15px] text-[#49423b] leading-[1.72] max-w-2xl">
                I rarely jump straight into writing code. I&rsquo;d much rather open a paper notebook, sketch out where the data flows, notice the messy parts, cross half of it out, and redraw it until the design stops fighting me.
              </p>
            </div>
          </section>

          {/* 2. Languages + How I work (two-column editorial layout, no heavy boxed cards) */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#221f1c]/15">
            <div className="md:col-span-5 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#1c1916] tracking-[-0.015em]">
                Languages I know
              </h2>
              <p className="font-sans text-sm text-[#4f4840] leading-relaxed">
                Still learning these properly every week—building small things to see what actually breaks.
              </p>
              <ul className="space-y-1.5 font-mono text-[13px] text-[#221f1c] pt-1">
                {languages.map((lang, idx) => (
                  <li
                    key={lang}
                    className="flex items-baseline justify-between py-1.5 border-b border-dashed border-[#221f1c]/18"
                  >
                    <span>{lang}</span>
                    <span className="text-[10.5px] text-[#847a6e]">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="font-hand text-[15px] text-[#8c5723] pt-1">
                &hellip;and still learning them!
              </p>
            </div>

            <div className="md:col-span-7 space-y-4 md:pl-4 md:border-l border-[#221f1c]/12">
              <h2 className="font-serif text-2xl font-semibold text-[#1c1916] tracking-[-0.015em]">
                How I usually build
              </h2>
              <p className="font-sans text-[14.5px] text-[#3a342e] leading-[1.72]">
                Half the time my first diagram looks like a plate of spaghetti. That trial-and-error phase is honestly where I learn the most—seeing where requests enter, where state lives, what PostgreSQL should store, and what happens if something disconnects mid-way.
              </p>

              <ol className="space-y-2.5 pt-2 font-sans text-[14px] text-[#332e29]">
                {[
                  "Spot an everyday annoyance (like college buses arriving blind).",
                  "Grab a notebook and sketch out how data ought to move.",
                  "Find the holes in draft one, scribble over it, and simplify.",
                  "Build the core Python backend, database tables, or live sockets.",
                  "Put a clean interface in front of it and ship something people can actually click.",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="font-mono text-[11px] text-[#8c5723] pt-1 shrink-0 w-5">
                      {i + 1}.
                    </span>
                    <span className="leading-[1.6]">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="pt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11.5px] text-[#5c554d]">
                <span>Also tinkering with:</span>
                <span className="text-[#221f1c]">React 19</span>
                <span className="text-[#221f1c]">Flask</span>
                <span className="text-[#221f1c]">WebSockets</span>
                <span className="text-[#221f1c]">Docker basics</span>
                <span className="text-[#221f1c]">Gemini &amp; Ollama</span>
              </div>
            </div>
          </section>

          {/* 3. What I've been building lately */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10 border-b border-[#221f1c]/15">
            <div className="space-y-2.5">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#2d4b6b]">
                Real-time systems &amp; maps
              </span>
              <h3 className="font-serif text-[22px] font-semibold text-[#1c1916]">
                Backends &amp; spatial tinkering
              </h3>
              <p className="font-sans text-[14px] text-[#3a342e] leading-[1.68]">
                With <strong className="font-medium text-[#1c1916]">BusBuddy</strong>, I built a live bus tracking setup for students tired of guessing arrival times—streaming GPS pings over WebSockets and storing schedules in PostgreSQL. More recently, <strong className="font-medium text-[#1c1916]">FloodSafe</strong> got me digging into OpenStreetMap road graphs, NetworkX routing, and Uber H3 hexagonal cells.
              </p>
            </div>

            <div className="space-y-2.5">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#245e5b]">
                Constrained AI
              </span>
              <h3 className="font-serif text-[22px] font-semibold text-[#1c1916]">
                LLMs &amp; offline intranets
              </h3>
              <p className="font-sans text-[14px] text-[#3a342e] leading-[1.68]">
                For Smart India Hackathon, our team built <strong className="font-medium text-[#1c1916]">Omnitrix</strong>—an offline multi-model workbench using Ollama so organizations with confidential files don&rsquo;t have to ping cloud APIs. On the personal side, <strong className="font-medium text-[#1c1916]">Noicee</strong> pairs Gemini for cloud lookups with local Ollama models.
              </p>
            </div>
          </section>

          {/* 4. Off-screen life */}
          <section className="space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-2xl font-semibold text-[#1c1916] tracking-[-0.015em]">
                When I&rsquo;m away from the keyboard
              </h2>
              <span className="font-hand text-base text-[#6d645a]">
                the quieter side
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {hobbies.map((item) => (
                <div key={item.title} className="space-y-1.5 pt-3 border-t border-[#221f1c]/20">
                  <h3 className="font-hand text-[19px] font-bold text-[#1c1916] leading-tight">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[13px] text-[#4e4740] leading-[1.6]">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Single bottom band with the ONE "Explore My Desk" button */}
          <section className="pt-8 border-t border-[#221f1c]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1 max-w-xl">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#245e5b]">
                The long-term goal
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#1c1916]">
                Making calm, memorable games.
              </h3>
              <p className="font-sans text-[13.5px] text-[#4e4740] leading-relaxed">
                Everything I&rsquo;m picking up right now—state, sockets, layout, flow diagrams—is practice toward building interactive worlds that feel warm and alive.
              </p>
            </div>

            <button
              onClick={onGoToProjects}
              className="shrink-0 self-start sm:self-center inline-flex items-center gap-2 px-5 py-2.5 bg-[#221f1c] hover:bg-[#36312b] text-[#f6f0e4] font-sans text-sm font-medium rounded-[2px] shadow-paper transition-colors cursor-pointer"
            >
              <span>Explore My Desk</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </section>
        </motion.article>
      </main>
    </div>
  );
}
