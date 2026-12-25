import React, { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import paperCream from "../../assets/paper-cream.jpg";
import {
  FALLBACK_GITHUB_REPOS,
  GITHUB_PROFILE_URL,
  REPO_DESK_MAP,
} from "../../data/githubRepos";
import TapeStrip from "../ui/TapeStrip";
import { CloseIcon, ExternalLinkIcon, GitHubIcon } from "../ui/Icons";

const LANG_COLORS = {
  Python: "#37658d",
  JavaScript: "#b88a22",
  TypeScript: "#2c5f8d",
  HTML: "#a64a35",
  Kotlin: "#694d80",
  CSS: "#495d82",
};

function formatRelativeMonth(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  } catch {
    return "";
  }
}

/**
 * Clean, truthful GitHub archive drawer/sheet.
 * Pulls live public repos from GitHub API when available, falling back to verified static snapshot.
 * Zero fake star counts, zero fake commit hashes, zero gimmicky fake terminal.
 */
export default function GitHubDevHub({ isOpen, onClose, onSelectProject }) {
  const [repos, setRepos] = useState(FALLBACK_GITHUB_REPOS);
  const [isLive, setIsLive] = useState(false);
  const [langFilter, setLangFilter] = useState("All");

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    let cancelled = false;
    fetch("https://api.github.com/users/nyren-10/repos?sort=updated&per_page=20")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !Array.isArray(data) || data.length === 0) return;
        const mapped = data.map((r) => ({
          name: r.name,
          description: r.description || "",
          language: r.language || null,
          url: r.html_url,
          homepage: r.homepage || "",
          updatedAt: r.updated_at,
          isFork: Boolean(r.fork),
          stars: r.stargazers_count || 0,
          forks: r.forks_count || 0,
          deskProjectId: REPO_DESK_MAP[r.name] || null,
        }));
        setRepos(mapped);
        setIsLive(true);
      })
      .catch(() => {
        // Keep verified fallback snapshot quietly.
      });

    return () => {
      cancelled = true;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  const languageTabs = useMemo(() => {
    const counts = {};
    repos.forEach((r) => {
      if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
    });
    return ["All", ...Object.keys(counts).sort((a, b) => counts[b] - counts[a])];
  }, [repos]);

  const filtered =
    langFilter === "All"
      ? repos
      : repos.filter((r) => r.language === langFilter);

  if (!isOpen) return null;

  const content = (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-6 bg-[#140e0a]/75 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="github-ledger-title"
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.985 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{ backgroundImage: `url(${paperCream})` }}
        className="relative w-full max-w-4xl surface-paper shadow-book border border-[#221f1c]/20 rounded-[2px] text-[#221f1c] my-auto max-h-[90vh] flex flex-col"
      >
        <TapeStrip
          className="absolute -top-3 left-14 z-20"
          width="w-24"
          height="h-5"
          rotation={-2}
        />

        {/* Header */}
        <div className="px-6 sm:px-9 pt-7 pb-5 border-b border-[#221f1c]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#221f1c] text-[#f6f0e4] flex items-center justify-center shrink-0">
              <GitHubIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#6a6258]">
                <span>@nyren-10</span>
                <span aria-hidden="true">·</span>
                <span>{repos.length} public repositories</span>
                {isLive && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#245e5b]">synced live</span>
                  </>
                )}
              </div>
              <h2
                id="github-ledger-title"
                className="font-serif text-3xl sm:text-[34px] font-semibold tracking-[-0.02em] text-[#1c1916] leading-tight"
              >
                Code Log &amp; Repositories
              </h2>
              <p className="font-sans text-sm text-[#5c554d] mt-0.5">
                Every public repo as it actually sits on GitHub—unfinished experiments included.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#221f1c] text-[#f6f0e4] hover:bg-[#38322c] font-sans text-xs font-medium rounded-[2px] transition-colors"
            >
              <span>Visit GitHub</span>
              <ExternalLinkIcon className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-mono text-[#4a443d] hover:text-[#1c1916] hover:bg-[#221f1c]/5 border border-[#221f1c]/20 rounded-[2px] cursor-pointer"
              aria-label="Close repositories"
            >
              <CloseIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Esc</span>
            </button>
          </div>
        </div>

        {/* Language filter strip */}
        <div className="px-6 sm:px-9 py-3 border-b border-[#221f1c]/12 flex flex-wrap items-center gap-1.5 bg-[#efe7d6]/45">
          {languageTabs.map((lang) => {
            const active = langFilter === lang;
            return (
              <button
                key={lang}
                onClick={() => setLangFilter(lang)}
                className={`px-2.5 py-1 text-[11.5px] font-mono rounded-[2px] border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#221f1c] text-[#f6f0e4] border-[#221f1c]"
                    : "bg-transparent text-[#4e4740] border-[#221f1c]/15 hover:border-[#221f1c]/40 hover:text-[#1c1916]"
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>

        {/* Ledger list — clean editorial index rows instead of rainbow card bloat */}
        <div className="overflow-y-auto studio-scroll px-6 sm:px-9 py-4 divide-y divide-[#221f1c]/12">
          {filtered.map((repo) => (
            <div
              key={repo.name}
              className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 group"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-[19px] font-semibold text-[#1c1916] hover:text-[#245e5b] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{repo.name}</span>
                  </a>
                  {repo.isFork && (
                    <span className="font-mono text-[10px] text-[#6d645a] border border-[#221f1c]/18 px-1.5 py-0.5 rounded-[2px]">
                      fork
                    </span>
                  )}
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#4e4740]">
                      <span
                        className="w-2 h-2 rounded-full inline-block"
                        style={{ backgroundColor: LANG_COLORS[repo.language] || "#6d645a" }}
                      />
                      {repo.language}
                    </span>
                  )}
                  {repo.updatedAt && (
                    <span className="font-mono text-[11px] text-[#7c7368]">
                      updated {formatRelativeMonth(repo.updatedAt)}
                    </span>
                  )}
                </div>

                {repo.description ? (
                  <p className="font-sans text-[13.5px] text-[#49423b] leading-relaxed max-w-2xl">
                    {repo.description}
                  </p>
                ) : (
                  <p className="font-sans text-[13px] italic text-[#7f766b]">
                    No description added on GitHub yet.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0 sm:pt-1">
                {repo.deskProjectId && onSelectProject && (
                  <button
                    onClick={() => {
                      onClose();
                      onSelectProject(repo.deskProjectId);
                    }}
                    className="font-mono text-[11px] px-2.5 py-1 border border-[#245e5b]/35 text-[#245e5b] hover:bg-[#245e5b]/10 rounded-[2px] cursor-pointer transition-colors"
                  >
                    Open on desk
                  </button>
                )}
                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] px-2.5 py-1 border border-[#221f1c]/20 text-[#221f1c] hover:bg-[#ece4d2] rounded-[2px] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Live</span>
                    <ExternalLinkIcon className="w-3 h-3" />
                  </a>
                )}
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] px-2.5 py-1 border border-[#221f1c]/20 text-[#4e4740] hover:text-[#1c1916] hover:bg-[#ece4d2] rounded-[2px] inline-flex items-center gap-1 transition-colors"
                >
                  <span>Code</span>
                  <ExternalLinkIcon className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Quiet footer note */}
        <div className="px-6 sm:px-9 py-3 border-t border-[#221f1c]/12 flex items-center justify-between text-[11px] font-mono text-[#7c7368] bg-[#efe7d6]/35">
          <span>Source: github.com/nyren-10</span>
          <span className="font-hand text-[14px] text-[#5c554d]">still building &amp; learning</span>
        </div>
      </motion.div>
    </motion.div>
  );

  return createPortal(content, document.body);
}
