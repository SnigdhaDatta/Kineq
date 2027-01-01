"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Share2,
  Sparkles,
} from "lucide-react";

const ROAD_MARQUEE =
  "ANIME TRACKER   ✦   K-DRAMA READY   ✦   WATCHLIST MANAGER   ✦   FREE FOREVER   ✦   CURATED FOLDERS   ✦   KAWAII STYLE   ✦   ";

const FOLDERS = [
  { name: "Anime", count: "24 shows", color: "#EDE9FE", yLift: -16 },
  { name: "K-Drama", count: "18 shows", color: "#FCE7F3", yLift: -24 },
  { name: "Rewatched", count: "7 shows", color: "#D1FAE5", yLift: -14 },
];

const AI_QA = [
  {
    q: "After Goblin?",
    a: "Try Guardian-style romance: Alchemy of Souls or Tale of the Nine Tailed ✨",
  },
  {
    q: "Cozy anime?",
    a: "Frieren: Beyond Journey's End or Spy × Family — warm pacing, zero filler 🍵",
  },
  {
    q: "Short binge?",
    a: "Death's Game (8 eps) or Erased (12 eps) — tight story start to finish 🎬",
  },
];

const FAQ_DATA = [
  {
    q: "Is Kineq completely free?",
    a: "Yes — 100% free, forever. No hidden plans, no paywalls, no ads. Just your watchlist.",
  },
  {
    q: "Do I need to create an account?",
    a: "You will need a quick signup to save your watchlist across devices, taking under 30 seconds with no credit card required.",
  },
  {
    q: "What are the 3 watchlist categories?",
    a: "Plan to Watch (your queue), Watching (currently ongoing), and Completed (finished shows organized in folders you can rate).",
  },
  {
    q: "Can I add both anime and K-dramas?",
    a: "Absolutely. Kineq supports dramas, anime, movies, and series—just add the title and organize your way.",
  },
  {
    q: "Can I share my watchlist with friends?",
    a: "Yes! Generate a public share link for your Watchlist, Ongoing, or Completed lists without making friends sign up.",
  },
  {
    q: "Is there a mobile app?",
    a: "The web app is fully responsive on mobile and supports web-push & weekly email reminders right out of the box.",
  },
];

/* Continuous Organic Snake Arc Rail aligned 1:1 with 1200px turns (w-[10.333333%] = 124/1200) and 0° vertical join tangents */
function VerticalRoadRail({
  side,
  prefersReduced,
  hideAtIntermediate = false,
}: {
  side: "left" | "right";
  prefersReduced: boolean | null;
  hideAtIntermediate?: boolean;
}) {
  const bowPath =
    side === "left"
      ? "M 62 -4 L 62 0 C 62 84, 28 92, 28 140 C 28 188, 62 196, 62 280 L 62 284"
      : "M 62 -4 L 62 0 C 62 84, 96 92, 96 140 C 96 188, 62 196, 62 280 L 62 284";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 z-0 w-[124px] min-[1200px]:w-[10.333333%] ${
        side === "left"
          ? "left-0"
          : "right-[calc(100%-1200px)] min-[1200px]:right-0"
      } ${hideAtIntermediate ? "hidden min-[1200px]:block" : "block"}`}
    >
      <svg
        viewBox="0 0 124 280"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
      >
        <path
          d={bowPath}
          fill="none"
          stroke="#000000"
          strokeWidth="44"
          strokeLinecap="butt"
        />
        <path
          d={bowPath}
          fill="none"
          stroke="#141414"
          strokeWidth="36"
          strokeLinecap="butt"
        />
        <path
          d={bowPath}
          fill="none"
          stroke="rgba(255,255,255,0.24)"
          strokeWidth="2.2"
          strokeDasharray="12 12"
        >
          {!prefersReduced && (
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-48"
              dur="1.6s"
              repeatCount="indefinite"
            />
          )}
        </path>
      </svg>
    </div>
  );
}

/* Smooth Continuous Round S-Wave Mountain-Valley Road (ZERO boxy straight horizontal segments) */
function RoundedRoadTurn({
  direction,
  label,
  prefersReduced,
}: {
  direction: "left-to-right" | "right-to-left";
  label: string;
  prefersReduced: boolean | null;
}) {
  const [boosted, setBoosted] = useState(false);

  const pathD =
    direction === "left-to-right"
      ? "M 62 0 C 62 125, 240 145, 600 110 S 1138 95, 1138 220"
      : "M 1138 0 C 1138 125, 960 145, 600 110 S 62 95, 62 220";

  const readableTextD =
    direction === "left-to-right"
      ? pathD
      : "M 62 220 C 62 95, 240 75, 600 110 S 1138 125, 1138 0";

  const textPathId = `kineq-turn-${direction}-${label.replace(/\W+/g, "")}`;
  const readableId = `${textPathId}-read`;

  return (
    <div className="relative z-10 block h-[220px] w-full">
      <svg
        viewBox="0 0 1200 220"
        className="block h-[220px] w-[1200px] max-w-none overflow-visible min-[1200px]:h-auto min-[1200px]:w-full"
        role="img"
        aria-label={`Interactive rounded highway bend ${label}`}
      >
        <defs>
          <path id={textPathId} d={pathD} />
          <path id={readableId} d={readableTextD} />
        </defs>
        <use
          href={`#${textPathId}`}
          fill="none"
          stroke="#000000"
          strokeWidth="44"
          strokeLinecap="butt"
        />
        <use
          href={`#${textPathId}`}
          fill="none"
          stroke="#141414"
          strokeWidth="36"
          strokeLinecap="butt"
        />
        <use
          href={`#${textPathId}`}
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="2"
          strokeDasharray="12 12"
        >
          {!prefersReduced && (
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-48"
              dur={boosted ? "0.7s" : "1.6s"}
              repeatCount="indefinite"
            />
          )}
        </use>

        {/* Moving white road text flowing upright around every round S-wave curve */}
        <text
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="800"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="2"
          dy="4"
        >
          <textPath href={`#${readableId}`} startOffset="8%">
            {ROAD_MARQUEE + ROAD_MARQUEE}
            {!prefersReduced && (
              <animate
                attributeName="startOffset"
                from="-25%"
                to="15%"
                dur={boosted ? "8s" : "16s"}
                repeatCount="indefinite"
              />
            )}
          </textPath>
        </text>

        {/* Interactive Clickable Milestone Badge centered on the Snake Curve */}
        <g
          transform="translate(600, 110)"
          onClick={() => setBoosted((b) => !b)}
          className="cursor-pointer"
        >
          <title>Click to boost road speed</title>
          <rect
            x="-76"
            y="-14"
            width="152"
            height="28"
            rx="14"
            fill={boosted ? "#FCE7F3" : "#FEF3C7"}
            stroke="#000"
            strokeWidth="2.4"
          />
          <text
            y="4"
            textAnchor="middle"
            fill="#000"
            fontSize="10.5"
            fontWeight="900"
            fontFamily="JetBrains Mono, monospace"
          >
            {boosted ? "⚡ FAST TRACK" : label}
          </text>
        </g>
      </svg>
    </div>
  );
}

export function KineqRoadShowcase() {
  const prefersReduced = useReducedMotion();
  const [boxEjected, setBoxEjected] = useState(true);
  const [activeFolderIdx, setActiveFolderIdx] = useState(0);
  const [folderDropPhase, setFolderDropPhase] = useState<"hover" | "inside">(
    "hover",
  );
  const [activeAi, setActiveAi] = useState(0);
  const [botSmile, setBotSmile] = useState(0);
  const [shareCopied, setShareCopied] = useState(false);
  const [activeHowStep, setActiveHowStep] = useState(0);
  const [howArrowX, setHowArrowX] = useState(94);
  const [howArrowVisible, setHowArrowVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [reminderDelivered, setReminderDelivered] = useState(false);
  const [categoryPreview, setCategoryPreview] = useState<
    "Watchlist" | "Ongoing" | "Completed"
  >("Watchlist");

  const botFaces = ["◠‿◠", "☆▽☆", "≧◡≦"];

  useEffect(() => {
    if (prefersReduced) return;
    const aiInterval = window.setInterval(() => {
      setActiveAi((prev) => (prev + 1) % AI_QA.length);
      setBotSmile((prev) => (prev + 1) % 3);
    }, 2600);
    return () => window.clearInterval(aiInterval);
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    const order = ["Watchlist", "Ongoing", "Completed"] as const;
    let idx = 0;
    const interval = window.setInterval(() => {
      idx = (idx + 1) % order.length;
      setCategoryPreview(order[idx]);
    }, 1800);
    return () => window.clearInterval(interval);
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    let cancelled = false;
    const timers: number[] = [];

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => resolve(), ms);
        timers.push(id);
      });

    const runHowCycle = async () => {
      while (!cancelled) {
        setActiveHowStep(0);
        setHowArrowVisible(false);
        setHowArrowX(94);
        await wait(950);
        if (cancelled) return;

        setHowArrowVisible(true);
        await wait(60);
        if (cancelled) return;
        setHowArrowX(142);
        await wait(520);
        if (cancelled) return;

        setActiveHowStep(1);
        setHowArrowVisible(false);
        setHowArrowX(218);
        await wait(950);
        if (cancelled) return;

        setHowArrowVisible(true);
        await wait(60);
        if (cancelled) return;
        setHowArrowX(266);
        await wait(520);
        if (cancelled) return;

        setActiveHowStep(2);
        setHowArrowVisible(false);
        await wait(1400);
        if (cancelled) return;
      }
    };

    runHowCycle();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReduced]);

  const handleCopyShare = () => {
    setShareCopied(true);
    window.setTimeout(() => setShareCopied(false), 1800);
  };

  useEffect(() => {
    if (prefersReduced || !boxEjected) return;
    let cancelled = false;
    const timers: number[] = [];

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => resolve(), ms);
        timers.push(id);
      });

    const runFolderCycle = async () => {
      let idx = 0;
      while (!cancelled) {
        setActiveFolderIdx(idx);
        setFolderDropPhase("hover");
        await wait(260);
        if (cancelled) return;

        setFolderDropPhase("inside");
        await wait(1450);
        if (cancelled) return;

        idx = (idx + 1) % FOLDERS.length;
      }
    };

    runFolderCycle();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReduced, boxEjected]);

  const handleSelectFolder = (idx: number) => {
    setActiveFolderIdx(idx);
    setBoxEjected(true);
    setFolderDropPhase("hover");
    window.setTimeout(() => setFolderDropPhase("inside"), 120);
  };

  return (
    <section
      id="road-journey"
      className="relative w-full overflow-clip bg-[#FAF9F5] pb-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 min-[1200px]:px-0">
        {/* ═══════════════════════════════════════════════════════ */}
        {/* BAND 1 · ROAD ON LEFT, FEATURES 01 + 02 ON RIGHT */}
        {/* ═══════════════════════════════════════════════════════ */}
        <div id="road-features" className="relative">
          <VerticalRoadRail side="left" prefersReduced={prefersReduced} />

          <div className="relative z-10 grid grid-cols-1 gap-4 py-2 md:grid-cols-2 lg:pl-[10.5%] lg:pr-6">
            {/* Feature 01: Lifecycle */}
            <article className="flex flex-col justify-between rounded-3xl border-2 border-black bg-white p-4 shadow-[5px_5px_0px_#000] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#000] sm:p-5">
              <div>
                <span className="inline-block rounded-full border-2 border-black bg-[#FEF3C7] px-3 py-0.5 font-mono text-[10px] font-bold uppercase text-black">
                  Feature 01 · Lifecycle
                </span>
                <h3 className="mt-2 text-lg font-black tracking-tight text-black sm:text-xl">
                  Track shows across 3 intentional flows
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:text-sm">
                  Keep upcoming Watchlist picks, Ongoing episodes, and Completed
                  archives neatly separate:
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {(["Watchlist", "Ongoing", "Completed"] as const).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryPreview(cat)}
                        className={`cursor-pointer rounded-xl border-2 border-black px-3 py-1 font-mono text-xs font-bold transition-all ${
                          categoryPreview === cat
                            ? "bg-black text-white shadow-[2px_2px_0px_#555]"
                            : "bg-[#FAF9F5] text-black hover:bg-[#FEF3C7]"
                        }`}
                      >
                        {cat}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <p className="mt-3 truncate rounded-xl border border-dashed border-black/30 bg-[#FAF9F5] px-3 py-2 font-mono text-[11px] leading-relaxed text-black">
                {categoryPreview === "Watchlist" &&
                  "Queue future shows cleanly away from ongoing ones."}
                {categoryPreview === "Ongoing" &&
                  "Log episode counts and move finished shows fast."}
                {categoryPreview === "Completed" &&
                  "Archive finished shows inside your own folders."}
              </p>
            </article>

            {/* Feature 02: Interactive Box Container Archive */}
            <article
              onMouseEnter={() => setBoxEjected(true)}
              className="flex flex-col justify-between rounded-3xl border-2 border-black bg-white p-4 shadow-[5px_5px_0px_#000] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#000] sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border-2 border-black bg-[#D1FAE5] px-3 py-0.5 font-mono text-[10px] font-bold uppercase text-black">
                  Feature 02 · Curated Box
                </span>
                <button
                  type="button"
                  onClick={() => setBoxEjected((o) => !o)}
                  className="cursor-pointer rounded-lg border border-black bg-[#FAF9F5] px-2.5 py-0.5 font-mono text-[10px] font-bold text-black hover:bg-black hover:text-white"
                >
                  {boxEjected ? "Tuck in" : "Pop folders ✦"}
                </button>
              </div>
              <h3 className="mt-2 text-lg font-black tracking-tight text-black sm:text-xl">
                Completed folders sorted your way
              </h3>

              <div className="mt-2.5 flex flex-col items-center justify-between gap-3 rounded-2xl border-2 border-black bg-[#FAF9F5] p-2.5 sm:flex-row">
                <svg
                  viewBox="0 0 320 132"
                  className="h-24 w-44 shrink-0 cursor-pointer overflow-visible"
                  onClick={() => setBoxEjected((o) => !o)}
                  role="img"
                  aria-label="Interactive completed folders box"
                >
                  <ellipse
                    cx="164"
                    cy="120"
                    rx="108"
                    ry="7"
                    fill="rgba(0,0,0,0.12)"
                  />
                  {FOLDERS.map((fold, idx) => {
                    const active = activeFolderIdx === idx;
                    const lift = boxEjected ? fold.yLift - (active ? 8 : 0) : 0;
                    const xOff = 74 + idx * 14;
                    const yOff = 36 + idx * 6 + lift;
                    return (
                      <g key={fold.name}>
                        <g
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectFolder(idx);
                          }}
                          className="cursor-pointer transition-transform duration-300"
                        >
                          <path
                            d={`M ${xOff} ${yOff} H ${xOff + 48} L ${xOff + 58} ${yOff + 10} H ${xOff + 150} V ${yOff + 66} H ${xOff} Z`}
                            fill={fold.color}
                            stroke="#000"
                            strokeWidth={active ? "2.4" : "1.8"}
                            strokeLinejoin="round"
                          />
                          <text
                            x={xOff + 12}
                            y={yOff + 21}
                            fill="#000"
                            fontSize="9.5"
                            fontWeight="800"
                            fontFamily="monospace"
                          >
                            {fold.name}
                          </text>
                        </g>

                        {/* Show file sheet sliding cleanly down inside the active folder */}
                        {active && boxEjected ? (
                          <g
                            style={{
                              transform:
                                folderDropPhase === "inside"
                                  ? `translate(${xOff + 42}px, ${yOff + 24}px)`
                                  : `translate(${xOff + 42}px, ${yOff - 16}px)`,
                              transition:
                                "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
                            }}
                          >
                            <rect
                              x="0"
                              y="0"
                              width="58"
                              height="30"
                              rx="5"
                              fill="#FFFFFF"
                              stroke="#000"
                              strokeWidth="1.8"
                            />
                            <line
                              x1="9"
                              y1="10"
                              x2="46"
                              y2="10"
                              stroke="#000"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                            />
                            <line
                              x1="9"
                              y1="17"
                              x2="36"
                              y2="17"
                              stroke="#6B7280"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                            />
                          </g>
                        ) : null}
                      </g>
                    );
                  })}
                  <path
                    d="M 58 64 L 224 64 L 224 116 L 58 116 Z"
                    fill="#FFFFFF"
                    stroke="#000"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 224 64 L 266 46 L 266 98 L 224 116 Z"
                    fill="#99F6E4"
                    stroke="#000"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="122"
                    y="80"
                    width="38"
                    height="12"
                    rx="6"
                    fill="#FCE7F3"
                    stroke="#000"
                    strokeWidth="2"
                  />
                  <text
                    x="141"
                    y="106"
                    textAnchor="middle"
                    fill="#000"
                    fontSize="8"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    COMPLETED ARCHIVE
                  </text>
                </svg>

                <div className="flex flex-1 flex-wrap justify-center gap-1.5 sm:flex-col sm:items-stretch">
                  {FOLDERS.map((fold, idx) => {
                    const active = activeFolderIdx === idx;
                    return (
                      <button
                        key={fold.name}
                        type="button"
                        onClick={() => handleSelectFolder(idx)}
                        className={`cursor-pointer rounded-xl border-2 border-black px-2.5 py-1 text-left font-mono text-[10px] font-bold text-black transition-all duration-200 ${
                          active
                            ? "-translate-x-0.5 -translate-y-0.5 opacity-100 shadow-[3px_3px_0px_#000]"
                            : "opacity-60 hover:opacity-90"
                        }`}
                        style={{ backgroundColor: fold.color }}
                      >
                        {fold.name} · {fold.count}
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* SWEEP 1: Left -> Right */}
        <RoundedRoadTurn
          direction="left-to-right"
          label="MILE 01 · FEATURES"
          prefersReduced={prefersReduced}
        />

        {/* ═══════════════════════════════════════════════════════ */}
        {/* BAND 2 · FEATURES 03, 04 & 05 ON LEFT, ROAD ON RIGHT */}
        {/* ═══════════════════════════════════════════════════════ */}
        <div className="relative">
          <div className="relative z-10 grid grid-cols-1 gap-4 py-2 md:grid-cols-3 lg:pl-6 lg:pr-[10.5%]">
            {/* Feature 03: Manual + Email Reminder Flying to Your Device */}
            <article className="flex flex-col justify-between gap-3 rounded-3xl border-2 border-black bg-[#FCE7F3] p-4 shadow-[5px_5px_0px_#000] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#000] sm:p-5">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-black/65">
                  Feature 03 · Simple &amp; Manual
                </span>
                <h3 className="mt-2 text-xl font-black text-black">
                  Easy manual tracking with weekly reminders
                </h3>
                <p className="mt-2 text-xs leading-5 text-black/75">
                  No noisy recommendation feeds forcing trends—plus scheduled
                  email and push reminders so Watchlist gems never gather dust.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReminderDelivered((d) => !d)}
                title="Click to preview reminder delivery"
                className="w-full cursor-pointer rounded-2xl border-2 border-black bg-white p-2.5 text-left transition-transform active:scale-[0.99]"
              >
                <svg
                  viewBox="0 0 300 66"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Weekly reminder email flying to your device"
                >
                  {/* Arched flight path from Kineq Mail -> Laptop screen */}
                  <path
                    id="reminder-flight-path"
                    d="M 56 34 Q 148 6, 236 26"
                    fill="none"
                    stroke="rgba(0,0,0,0.22)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />

                  {/* Flying Mini Email Envelope */}
                  {!prefersReduced ? (
                    <g>
                      <animateMotion
                        dur="2.2s"
                        repeatCount="indefinite"
                        rotate="auto"
                      >
                        <mpath href="#reminder-flight-path" />
                      </animateMotion>
                      <rect
                        x="-11"
                        y="-7"
                        width="22"
                        height="14"
                        rx="3"
                        fill="#FEF3C7"
                        stroke="#000"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M -10 -5 L 0 2 L 10 -5"
                        fill="none"
                        stroke="#000"
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                      />
                    </g>
                  ) : null}

                  {/* Left: Kineq Reminder Sender Box */}
                  <rect
                    x="10"
                    y="16"
                    width="48"
                    height="36"
                    rx="7"
                    fill="#FEF3C7"
                    stroke="#000"
                    strokeWidth="2"
                  />
                  <path
                    d="M 12 20 L 34 35 L 56 20"
                    fill="none"
                    stroke="#000"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <text
                    x="34"
                    y="62"
                    textAnchor="middle"
                    fill="#4B5563"
                    fontSize="7.5"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    REMINDER
                  </text>

                  {/* Center caption */}
                  <text
                    x="144"
                    y="52"
                    textAnchor="middle"
                    fill="#000"
                    fontSize="8"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    {reminderDelivered
                      ? "Watchlist ping delivered ✓"
                      : "Weekly Watchlist Email"}
                  </text>

                  {/* Right: Laptop Device Icon receiving the reminder */}
                  <rect
                    x="236"
                    y="10"
                    width="48"
                    height="32"
                    rx="4"
                    fill={reminderDelivered ? "#D1FAE5" : "#FAF9F5"}
                    stroke="#000"
                    strokeWidth="2"
                  />
                  {/* Inner Laptop Display */}
                  <rect
                    x="240"
                    y="14"
                    width="40"
                    height="24"
                    rx="2"
                    fill="#FFFFFF"
                    stroke="#000"
                    strokeWidth="1.3"
                  />
                  {/* Incoming mail snippet on laptop screen */}
                  <rect
                    x="244"
                    y="19"
                    width="13"
                    height="10"
                    rx="2"
                    fill="#FEF3C7"
                    stroke="#000"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M 245 20 L 250.5 24.5 L 256 20"
                    fill="none"
                    stroke="#000"
                    strokeWidth="1.1"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="261"
                    y1="22"
                    x2="276"
                    y2="22"
                    stroke="#000"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <line
                    x1="261"
                    y1="27"
                    x2="272"
                    y2="27"
                    stroke="#6B7280"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  {/* Laptop Base / Keyboard Deck */}
                  <path
                    d="M 230 42 H 290 L 294 48 Q 294 51, 290 51 H 230 Q 226 51, 226 48 Z"
                    fill="#E5E7EB"
                    stroke="#000"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="253"
                    y1="45.5"
                    x2="267"
                    y2="45.5"
                    stroke="#000"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  {/* Notification badge on top-right of laptop */}
                  <rect
                    x="277"
                    y="4"
                    width="13"
                    height="13"
                    rx="4"
                    fill={reminderDelivered ? "#22C55E" : "#F43F5E"}
                    stroke="#000"
                    strokeWidth="1.6"
                  />
                  <text
                    x="283.5"
                    y="13"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="7.5"
                    fontWeight="900"
                    fontFamily="monospace"
                  >
                    1
                  </text>
                  <text
                    x="260"
                    y="63"
                    textAnchor="middle"
                    fill="#4B5563"
                    fontSize="7.5"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    YOUR DEVICE
                  </text>
                </svg>
              </button>
            </article>

            {/* Feature 04: Interactive AI Chatbot Asking & Suggesting SVG */}
            <article className="flex flex-col justify-between gap-3 rounded-3xl border-2 border-black bg-[#EDE9FE] p-4 shadow-[5px_5px_0px_#000] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#000] sm:p-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-white px-3 py-0.5 font-mono text-[10px] font-bold uppercase text-black">
                  <Sparkles className="h-3 w-3" />
                  Feature 04 · AI Buddy
                </span>
                <h3 className="mt-2 text-lg font-black text-black sm:text-xl">
                  Ask Kineq&apos;s AI for your next watch
                </h3>
                <div className="mt-2 flex flex-wrap gap-1">
                  {AI_QA.map((item, idx) => (
                    <button
                      key={item.q}
                      type="button"
                      onClick={() => {
                        setActiveAi(idx);
                        setBotSmile(idx % botFaces.length);
                      }}
                      className={`cursor-pointer rounded-lg border border-black px-2 py-0.5 font-mono text-[9.5px] font-bold transition-colors ${
                        activeAi === idx
                          ? "bg-black text-white"
                          : "bg-white text-black hover:bg-[#FEF3C7]"
                      }`}
                    >
                      {item.q}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveAi((a) => (a + 1) % AI_QA.length);
                  setBotSmile((s) => (s + 1) % botFaces.length);
                }}
                title="Click to ask AI recommender"
                className="w-full cursor-pointer rounded-2xl border-2 border-black bg-white p-2.5 text-left"
              >
                <svg
                  viewBox="0 0 280 86"
                  className="h-auto w-full"
                  role="img"
                  aria-label="You asking Kineq AI recommender and getting show suggestions"
                >
                  {/* Top-right: User asking bubble */}
                  <rect
                    x="132"
                    y="6"
                    width="138"
                    height="26"
                    rx="9"
                    fill="#000000"
                  />
                  <text
                    x="201"
                    y="22"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    You: {AI_QA[activeAi].q}
                  </text>

                  {/* Connector dot from user question down to AI bot */}
                  <path
                    id="ai-ask-path"
                    d="M 132 19 Q 72 22, 34 40"
                    fill="none"
                    stroke="rgba(0,0,0,0.2)"
                    strokeWidth="1.8"
                    strokeDasharray="3 3"
                  />
                  {!prefersReduced ? (
                    <circle r="2.6" fill="#000">
                      <animateMotion dur="2s" repeatCount="indefinite">
                        <mpath href="#ai-ask-path" />
                      </animateMotion>
                    </circle>
                  ) : null}

                  {/* Bottom-left: AI Bot icon */}
                  <line
                    x1="28"
                    y1="42"
                    x2="28"
                    y2="34"
                    stroke="#000"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="28"
                    cy="32"
                    r="2.5"
                    fill="#FEF3C7"
                    stroke="#000"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="10"
                    y="42"
                    width="36"
                    height="32"
                    rx="8"
                    fill="#FEF3C7"
                    stroke="#000"
                    strokeWidth="2"
                  />
                  <text
                    x="28"
                    y="62"
                    textAnchor="middle"
                    fill="#000"
                    fontSize="10"
                    fontWeight="900"
                    fontFamily="monospace"
                  >
                    {botFaces[botSmile]}
                  </text>

                  {/* Bottom-right: AI suggestion bubble */}
                  <rect
                    x="56"
                    y="42"
                    width="214"
                    height="34"
                    rx="10"
                    fill="#FEF3C7"
                    stroke="#000"
                    strokeWidth="2"
                  />
                  <text
                    x="66"
                    y="56"
                    fill="#000"
                    fontSize="8.5"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    {activeAi === 0
                      ? "Try Alchemy of Souls"
                      : activeAi === 1
                        ? "Try Frieren or Spy × Family"
                        : "Try Death's Game (8 eps)"}
                  </text>
                  <text
                    x="66"
                    y="69"
                    fill="#4B5563"
                    fontSize="8"
                    fontWeight="700"
                    fontFamily="sans-serif"
                  >
                    {activeAi === 0
                      ? "or Tale of the Nine Tailed ✨"
                      : activeAi === 1
                        ? "warm pacing, zero filler 🍵"
                        : "or Erased (12 eps) 🎬"}
                  </text>
                </svg>
              </button>
            </article>

            {/* Feature 05: Interactive Public Watchlist Share SVG */}
            <article className="flex flex-col justify-between gap-3 rounded-3xl border-2 border-black bg-[#FEF3C7] p-4 shadow-[5px_5px_0px_#000] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#000] sm:p-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-white px-3 py-0.5 font-mono text-[10px] font-bold uppercase text-black">
                    <Share2 className="h-3 w-3" />
                    Feature 05 · Share
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyShare}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl border-2 border-black bg-white px-2.5 py-0.5 font-mono text-[9.5px] font-bold text-black shadow-[2px_2px_0px_#000]"
                  >
                    {shareCopied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" /> Copied!
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3 w-3" /> Copy link
                      </>
                    )}
                  </button>
                </div>
                <h3 className="mt-2 text-lg font-black text-black sm:text-xl">
                  Share lists when friends ask
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-black/75">
                  Send your Watchlist, Ongoing, or Completed folder link when
                  someone asks what to watch.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyShare}
                title="Click to share watchlist link"
                className="w-full cursor-pointer rounded-2xl border-2 border-black bg-white p-2.5 text-left transition-transform active:scale-[0.99]"
              >
                <svg
                  viewBox="0 0 280 86"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Friend asking for recommendations and happy you sharing your watchlist link"
                >
                  {/* Left: Friend asking */}
                  <rect
                    x="10"
                    y="6"
                    width="96"
                    height="22"
                    rx="7"
                    fill="#FAF9F5"
                    stroke="#000"
                    strokeWidth="1.6"
                  />
                  <text
                    x="58"
                    y="20"
                    textAnchor="middle"
                    fill="#000"
                    fontSize="7.8"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    {shareCopied ? "Got your list! ★" : "Any drama recs?"}
                  </text>
                  <circle
                    cx="32"
                    cy="50"
                    r="10"
                    fill="#EDE9FE"
                    stroke="#000"
                    strokeWidth="1.8"
                  />
                  <circle cx="29" cy="49" r="1.3" fill="#000" />
                  <circle cx="35" cy="49" r="1.3" fill="#000" />
                  <path
                    d="M 29 54 Q 32 56, 35 54"
                    fill="none"
                    stroke="#000"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <text
                    x="32"
                    y="75"
                    textAnchor="middle"
                    fill="#4B5563"
                    fontSize="7.5"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    FRIEND
                  </text>

                  {/* Middle: Curved flight path from happy You -> Friend */}
                  <path
                    id="share-send-path"
                    d="M 218 54 Q 138 32, 54 54"
                    fill="none"
                    stroke="rgba(0,0,0,0.22)"
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                  />
                  {!prefersReduced ? (
                    <g>
                      <animateMotion dur="2.2s" repeatCount="indefinite">
                        <mpath href="#share-send-path" />
                      </animateMotion>
                      <rect
                        x="-16"
                        y="-8"
                        width="32"
                        height="16"
                        rx="5"
                        fill={shareCopied ? "#D1FAE5" : "#FEF3C7"}
                        stroke="#000"
                        strokeWidth="1.5"
                      />
                      <text
                        x="0"
                        y="3"
                        textAnchor="middle"
                        fill="#000"
                        fontSize="7"
                        fontWeight="900"
                        fontFamily="monospace"
                      >
                        /share
                      </text>
                    </g>
                  ) : null}

                  {/* Right: Happy You sharing your watchlist */}
                  <rect
                    x="170"
                    y="6"
                    width="100"
                    height="22"
                    rx="7"
                    fill={shareCopied ? "#D1FAE5" : "#FCE7F3"}
                    stroke="#000"
                    strokeWidth="1.6"
                  />
                  <text
                    x="220"
                    y="20"
                    textAnchor="middle"
                    fill="#000"
                    fontSize="7.8"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    {shareCopied ? "Link shared! ✓" : "Here’s my list!"}
                  </text>
                  <circle
                    cx="246"
                    cy="50"
                    r="11"
                    fill="#D1FAE5"
                    stroke="#000"
                    strokeWidth="1.8"
                  />
                  {/* Happy smiling eyes & grin */}
                  <path
                    d="M 240 48 Q 242 45, 244 48 M 248 48 Q 250 45, 252 48"
                    fill="none"
                    stroke="#000"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 242 53 Q 246 57, 250 53"
                    fill="none"
                    stroke="#000"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  {/* Joyful sparkle next to happy you */}
                  <text
                    x="262"
                    y="42"
                    fill="#000"
                    fontSize="9"
                    fontWeight="900"
                  >
                    ✦
                  </text>
                  <text
                    x="246"
                    y="75"
                    textAnchor="middle"
                    fill="#4B5563"
                    fontSize="7.5"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    YOU
                  </text>
                </svg>
              </button>
            </article>
          </div>

          <VerticalRoadRail side="right" prefersReduced={prefersReduced} />
        </div>

        {/* SWEEP 2: Right -> Left */}
        <RoundedRoadTurn
          direction="right-to-left"
          label="MILE 02 · WORKFLOW"
          prefersReduced={prefersReduced}
        />

        {/* ═══════════════════════════════════════════════════════ */}
        {/* BAND 3 · ROAD ON LEFT, HOW IT WORKS ON RIGHT */}
        {/* ═══════════════════════════════════════════════════════ */}
        <div id="road-how-it-works" className="relative">
          <VerticalRoadRail side="left" prefersReduced={prefersReduced} />

          <div className="relative z-10 grid grid-cols-1 items-center gap-4 py-2 md:grid-cols-2 lg:pl-[10.5%] lg:pr-6">
            <div className="rounded-3xl border-2 border-black bg-black p-6 text-white shadow-[6px_6px_0px_#555]">
              <span className="inline-block rounded-full border border-white/40 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#FEF3C7]">
                ✦ How It Works
              </span>
              <h3 className="mt-3 text-2xl font-black tracking-tight text-white">
                Three quick moves from signup to organized bliss
              </h3>

              <svg
                viewBox="0 0 360 108"
                className="mt-5 h-auto w-full rounded-2xl border border-white/25 bg-[#121212]"
                role="img"
                aria-label="Interactive workflow steps: 01 Join, 02 Add, 03 Sort"
              >
                <line
                  x1="48"
                  y1="54"
                  x2="312"
                  y2="54"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />

                {[
                  { lbl: "01 Join", activeFill: "#FFFFFF" },
                  { lbl: "02 Add", activeFill: "#FEF3C7" },
                  { lbl: "03 Sort", activeFill: "#D1FAE5" },
                ].map(({ lbl, activeFill }, idx) => {
                  const cx = 56 + idx * 124;
                  const active = activeHowStep === idx;
                  return (
                    <g
                      key={lbl}
                      onClick={() => setActiveHowStep(idx)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={cx - 38}
                        y="22"
                        width="76"
                        height="64"
                        rx="12"
                        fill={active ? activeFill : "#1f1f1f"}
                        stroke="#fff"
                        strokeWidth={active ? "2.2" : "1.8"}
                        className="transition-colors duration-200"
                      />
                      <text
                        x={cx}
                        y="50"
                        textAnchor="middle"
                        fill={active ? "#000" : "#fff"}
                        fontSize="12"
                        fontWeight="800"
                        fontFamily="monospace"
                      >
                        {lbl}
                      </text>
                      <text
                        x={cx}
                        y="70"
                        textAnchor="middle"
                        fill={active ? "#000" : "#aaa"}
                        fontSize="10"
                      >
                        {idx === 0 ? "30s" : idx === 1 ? "★" : "📁"}
                      </text>
                    </g>
                  );
                })}

                {/* Traveling highlighted circle that hits the next box to highlight it */}
                {!prefersReduced ? (
                  <g
                    style={{
                      transform: `translate(${howArrowX}px, 54px)`,
                      opacity: howArrowVisible ? 1 : 0,
                      transition:
                        "transform 500ms ease-in-out, opacity 120ms ease",
                    }}
                    aria-hidden="true"
                  >
                    <circle
                      cx="0"
                      cy="0"
                      r="6.5"
                      fill={activeHowStep === 0 ? "#FEF3C7" : "#D1FAE5"}
                      opacity="0.35"
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r="3.5"
                      fill={activeHowStep === 0 ? "#FEF3C7" : "#D1FAE5"}
                    />
                  </g>
                ) : null}
              </svg>
            </div>

            <div className="flex flex-col gap-3.5">
              {[
                {
                  step: "01",
                  title: "Sign up for free",
                  desc: "No credit card, no nonsense. Create your account in under 30 seconds.",
                  bg: "bg-white",
                },
                {
                  step: "02",
                  title: "Add titles to your list",
                  desc: "Add K-dramas, anime, or movies into Plan to Watch or Watching.",
                  bg: "bg-[#FEF3C7]",
                },
                {
                  step: "03",
                  title: "Categorize & archive into folders",
                  desc: "Move finished titles into custom folders and share links anytime.",
                  bg: "bg-[#D1FAE5]",
                },
              ].map((item, idx) => {
                const selected = activeHowStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveHowStep(idx)}
                    className={`flex cursor-pointer items-start gap-4 rounded-2xl border-2 border-black p-4 text-left transition-all ${
                      selected
                        ? `${item.bg} -translate-x-1 -translate-y-1 shadow-[6px_6px_0px_#000]`
                        : "bg-white shadow-[3px_3px_0px_#000]"
                    }`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-black font-mono text-xs font-black text-white">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-black sm:text-base">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-gray-700">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* SWEEP 3: Left -> Right */}
        <RoundedRoadTurn
          direction="left-to-right"
          label="MILE 03 · FAQ"
          prefersReduced={prefersReduced}
        />

        {/* ═══════════════════════════════════════════════════════ */}
        {/* BAND 4 · FULL-WIDTH FAQS ON LEFT, ROAD ON RIGHT */}
        {/* ═══════════════════════════════════════════════════════ */}
        <div id="road-faq" className="relative">
          <div className="relative z-10 py-2 lg:px-6 min-[1200px]:pl-6 min-[1200px]:pr-[10.5%]">
            <div className="mx-auto max-w-4xl">
              <div className="mb-5 flex flex-col items-center gap-2 text-center">
                <span className="rounded-full border-2 border-black bg-[#EDE9FE] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  ✦ FAQ
                </span>
                <h3 className="text-xl font-black tracking-tight text-black sm:text-2xl">
                  Got questions before starting?
                </h3>
              </div>

              {/* Centered Full-Width FAQ Accordions */}
              <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2">
                {FAQ_DATA.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className={`overflow-hidden rounded-2xl border-2 border-black transition-all ${
                        isOpen
                          ? "bg-[#FEF3C7] shadow-[5px_5px_0px_#000]"
                          : "bg-white shadow-[3px_3px_0px_#000]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between px-5 py-3.5 text-left"
                      >
                        <span className="pr-3 text-sm font-extrabold text-black sm:text-base">
                          {item.q}
                        </span>
                        <ChevronDown
                          className="h-5 w-5 shrink-0 text-black transition-transform duration-300"
                          style={{
                            transform: isOpen
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                          }}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t-2 border-dashed border-black/25 bg-white px-5 py-3.5 text-xs leading-6 text-gray-700 sm:text-sm">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <VerticalRoadRail
            side="right"
            prefersReduced={prefersReduced}
            hideAtIntermediate
          />
        </div>

        {/* ═══════════════════════════════════════════════════════ */}
        {/* FINAL ROAD ENTRY INTO THE RIGHT SIDE OF "READY TO WATCH?" BOX (>= 1200px) */}
        {/* ═══════════════════════════════════════════════════════ */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 130"
          className="pointer-events-none relative z-10 hidden h-auto w-full overflow-visible min-[1200px]:block"
        >
          <path
            d="M 1138 0 C 1138 82, 1096 112, 1008 112 Q 940 114, 875 112"
            fill="none"
            stroke="#000000"
            strokeWidth="44"
            strokeLinecap="butt"
          />
          <path
            d="M 1138 0 C 1138 82, 1096 112, 1008 112 Q 940 114, 875 112"
            fill="none"
            stroke="#141414"
            strokeWidth="36"
            strokeLinecap="butt"
          />
          <path
            d="M 1138 0 C 1138 82, 1096 112, 1008 112 Q 940 114, 875 112"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="2.4"
            strokeDasharray="12 12"
          >
            {!prefersReduced && (
              <animate
                attributeName="stroke-dashoffset"
                from="0"
                to="-48"
                dur="1.6s"
                repeatCount="indefinite"
              />
            )}
          </path>
        </svg>

        {/* Ready to Watch Smarter? Final Signpost Box (road connects cleanly into its RIGHT edge on >= 1200px) */}
        <div className="relative mx-auto mt-10 max-w-2xl min-[1200px]:!-mt-20">

          <div className="relative z-20 flex flex-col items-center rounded-3xl border-2 border-black bg-white px-6 py-12 text-center shadow-[8px_8px_0px_#000] sm:px-10">
            <span className="rounded-full border-2 border-black bg-[#FCE7F3] px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-black shadow-[2px_2px_0px_#000]">
              ✦ Ready to start?
            </span>

            <h2
              className="mt-5 font-black tracking-tighter text-black"
              style={{
                fontSize: "clamp(2.1rem, 5.5vw, 3.6rem)",
                lineHeight: 1.05,
              }}
            >
              Ready to watch <span className="font-serif italic">smarter?</span>
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-gray-600 sm:text-base">
              Join Kineq and keep every K-drama, anime, and movie sorted across
              Watchlist, Ongoing, and Completed folders. Free. Always.
            </p>

            <div className="mt-7">
              <Link href="/signup">
                <div className="relative inline-block">
                  <span className="glow-animate absolute -inset-0.5 rounded-2xl opacity-75 blur-[6px]" />
                  <span className="glow-animate absolute -inset-0.5 rounded-2xl p-[1.5px]" />
                  <button
                    type="button"
                    className="relative flex cursor-pointer items-center gap-2 rounded-2xl bg-black px-8 py-4 text-base font-bold tracking-wide text-white"
                  >
                    Get Started <ArrowUpRight className="h-5 w-5" />
                  </button>
                </div>
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-5 font-mono text-xs text-gray-600">
              {["No credit card", "No ads", "Free forever"].map((perk) => (
                <span
                  key={perk}
                  className="flex items-center gap-1.5 font-bold text-black"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-black" />
                  {perk}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
