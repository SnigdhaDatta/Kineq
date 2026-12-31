"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Copy, Folder, Play, Share2, Sparkles, X } from "lucide-react";

type StickerId = "ongoing" | "folders" | "ai" | "share" | null;

const FOLDER_DATA = [
  {
    name: "Hollywood",
    count: 21,
    shows: ["Interstellar", "Dune: Part Two", "The Bear"],
  },
  {
    name: "Anime",
    count: 24,
    shows: ["Attack on Titan", "Frieren", "Jujutsu Kaisen"],
  },
  {
    name: "K-Drama",
    count: 18,
    shows: ["Goblin", "Reply 1988", "Crash Landing on You"],
  },
];

const AI_RECS = [
  {
    q: "Sci-fi series?",
    a: "Try Severance or Dark — tight mysteries, zero filler.",
  },
  {
    q: "Comfort binge?",
    a: "Ted Lasso or Spy × Family — warm pacing start to finish.",
  },
  {
    q: "Thriller movie?",
    a: "Parasite or Prisoners — gripping from the first scene.",
  },
];

export function KineqHeroStickers() {
  const prefersReduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  const [openId, setOpenId] = useState<StickerId>(null);
  const [epCount, setEpCount] = useState(6);
  const [folderIdx, setFolderIdx] = useState(0);
  const [aiIdx, setAiIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!openId) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpenId(null);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [openId]);

  const floatAnim = (dy: number[], rot: number, dur: number, paused: boolean) =>
    prefersReduced || paused
      ? { y: 0, rotate: paused ? 0 : rot }
      : {
          y: dy,
          rotate: [rot, rot + 1, rot - 0.8, rot],
          transition: {
            duration: dur,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };

  const toggleSticker = (id: Exclude<StickerId, null>) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText("https://kin-eq.snowpie.me/share/hollywood/k9x2m")
        .catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div
      ref={rootRef}
      aria-label="Interactive Kineq floating stickers"
      className="pointer-events-none absolute inset-0 z-30 hidden overflow-visible xl:block"
    >
      {/* UPPER LEFT: Ongoing Show Sticker + Popover */}
      <div className="pointer-events-auto absolute left-8 top-[17%] 2xl:left-14">
        <motion.button
          type="button"
          onClick={() => toggleSticker("ongoing")}
          animate={floatAnim([0, -7, 3, 0], -3, 7.2, openId === "ongoing")}
          whileHover={{ scale: 1.05, rotate: 0 }}
          whileTap={{ scale: 0.96 }}
          className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-black bg-[#FCE7F3] px-3.5 py-2 shadow-[3px_3px_0px_#000] transition-shadow hover:shadow-[5px_5px_0px_#000]"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-black bg-white">
            <Play className="h-3 w-3 fill-black text-black" />
          </span>
          <span className="font-mono text-xs font-extrabold text-black">
            Severance · Ep {epCount}/10
          </span>
        </motion.button>

        {openId === "ongoing" ? (
          <div className="mt-2.5 w-[228px] rounded-2xl border-2 border-black bg-white p-3 text-left shadow-[5px_5px_0px_#000]">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase text-black/60">
                Currently Watching
              </span>
              <button
                type="button"
                onClick={() => setOpenId(null)}
                aria-label="Close ongoing sticker"
                className="cursor-pointer rounded p-0.5 text-black/60 hover:text-black"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="text-sm font-black text-black">Severance S2</p>
            <p className="mt-0.5 font-mono text-[11px] text-gray-600">
              Episode {epCount} of 10
            </p>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setEpCount((e) => (e >= 10 ? 1 : e + 1))}
                className="cursor-pointer rounded-xl border-2 border-black bg-[#FCE7F3] px-2.5 py-1 font-mono text-[11px] font-bold text-black hover:bg-black hover:text-white"
              >
                +1 Episode
              </button>
              <span className="font-mono text-[10px] text-gray-500">
                Hollywood · Sci-Fi
              </span>
            </div>
          </div>
        ) : null}
      </div>

      {/* LOWER LEFT: Folders Sticker + Popover (Hollywood, Anime, K-Drama) */}
      <div className="pointer-events-auto absolute left-10 top-[42%] 2xl:left-16">
        <motion.button
          type="button"
          onClick={() => toggleSticker("folders")}
          animate={floatAnim([0, 7, -4, 0], 2.5, 7.8, openId === "folders")}
          whileHover={{ scale: 1.05, rotate: 0 }}
          whileTap={{ scale: 0.96 }}
          className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-black bg-[#D1FAE5] px-3.5 py-2 shadow-[3px_3px_0px_#000] transition-shadow hover:shadow-[5px_5px_0px_#000]"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-black bg-white">
            <Folder className="h-3.5 w-3.5 text-black" />
          </span>
          <span className="font-mono text-xs font-extrabold text-black">
            {FOLDER_DATA[folderIdx].name} ({FOLDER_DATA[folderIdx].count})
          </span>
        </motion.button>

        {openId === "folders" ? (
          <div className="mt-2.5 w-[236px] rounded-2xl border-2 border-black bg-white p-3 text-left shadow-[5px_5px_0px_#000]">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase text-black/60">
                Completed Folders
              </span>
              <button
                type="button"
                onClick={() => setOpenId(null)}
                aria-label="Close folders sticker"
                className="cursor-pointer rounded p-0.5 text-black/60 hover:text-black"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mb-2 flex flex-wrap gap-1">
              {FOLDER_DATA.map((f, idx) => (
                <button
                  key={f.name}
                  type="button"
                  onClick={() => setFolderIdx(idx)}
                  className={`cursor-pointer rounded-lg border border-black px-2 py-0.5 font-mono text-[10px] font-bold ${
                    folderIdx === idx
                      ? "bg-black text-white"
                      : "bg-[#FAF9F5] text-black"
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
            <ul className="space-y-1 font-mono text-[11px] text-black">
              {FOLDER_DATA[folderIdx].shows.map((show) => (
                <li
                  key={show}
                  className="rounded-lg border border-black/15 bg-[#FAF9F5] px-2 py-1 font-semibold"
                >
                  {show}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      {/* UPPER RIGHT: AI Picks Sticker + Popover */}
      <div className="pointer-events-auto absolute right-8 top-[17%] flex flex-col items-end 2xl:right-14">
        <motion.button
          type="button"
          onClick={() => toggleSticker("ai")}
          animate={floatAnim([0, 8, -4, 0], 3, 7.4, openId === "ai")}
          whileHover={{ scale: 1.05, rotate: 0 }}
          whileTap={{ scale: 0.96 }}
          className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-black bg-[#EDE9FE] px-3.5 py-2 shadow-[3px_3px_0px_#000] transition-shadow hover:shadow-[5px_5px_0px_#000]"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-black bg-white">
            <Sparkles className="h-3.5 w-3.5 text-black" />
          </span>
          <span className="font-mono text-xs font-extrabold text-black">
            Ask AI Picks
          </span>
        </motion.button>

        {openId === "ai" ? (
          <div className="mt-2.5 w-[240px] rounded-2xl border-2 border-black bg-white p-3 text-left shadow-[5px_5px_0px_#000]">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase text-black/60">
                Kineq AI Buddy
              </span>
              <button
                type="button"
                onClick={() => setOpenId(null)}
                aria-label="Close AI sticker"
                className="cursor-pointer rounded p-0.5 text-black/60 hover:text-black"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mb-2 flex flex-wrap gap-1">
              {AI_RECS.map((rec, idx) => (
                <button
                  key={rec.q}
                  type="button"
                  onClick={() => setAiIdx(idx)}
                  className={`cursor-pointer rounded-lg border border-black px-2 py-0.5 font-mono text-[9.5px] font-bold ${
                    aiIdx === idx
                      ? "bg-black text-white"
                      : "bg-[#FAF9F5] text-black"
                  }`}
                >
                  {rec.q}
                </button>
              ))}
            </div>
            <p className="rounded-xl border border-black bg-[#FEF3C7] p-2 font-mono text-[11px] leading-snug text-black">
              {AI_RECS[aiIdx].a}
            </p>
          </div>
        ) : null}
      </div>

      {/* LOWER RIGHT: Share Link Sticker + Popover */}
      <div className="pointer-events-auto absolute right-10 top-[42%] flex flex-col items-end 2xl:right-16">
        <motion.button
          type="button"
          onClick={() => toggleSticker("share")}
          animate={floatAnim([0, -7, 4, 0], -2.5, 6.8, openId === "share")}
          whileHover={{ scale: 1.05, rotate: 0 }}
          whileTap={{ scale: 0.96 }}
          className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-black bg-[#FEF3C7] px-3.5 py-2 shadow-[3px_3px_0px_#000] transition-shadow hover:shadow-[5px_5px_0px_#000]"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-black bg-white">
            <Share2 className="h-3.5 w-3.5 text-black" />
          </span>
          <span className="font-mono text-xs font-extrabold text-black">
            Share list
          </span>
        </motion.button>

        {openId === "share" ? (
          <div className="mt-2.5 w-[236px] rounded-2xl border-2 border-black bg-white p-3 text-left shadow-[5px_5px_0px_#000]">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase text-black/60">
                Public Watchlist URL
              </span>
              <button
                type="button"
                onClick={() => setOpenId(null)}
                aria-label="Close share sticker"
                className="cursor-pointer rounded p-0.5 text-black/60 hover:text-black"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border-2 border-black bg-[#FAF9F5] px-2.5 py-1.5">
              <span className="flex-1 truncate font-mono text-[10.5px] text-black">
                kin-eq.snowpie.me/share/hollywood
              </span>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy public link"
                className="cursor-pointer rounded-md border border-black bg-white p-1 text-black hover:bg-black hover:text-white"
              >
                {copied ? (
                  <Check className="h-3 w-3 text-emerald-600" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </button>
            </div>
            <p className="mt-1.5 font-mono text-[10px] text-gray-600">
              {copied ? "Link copied! Ready to send ✓" : "Anyone with the link can view."}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
