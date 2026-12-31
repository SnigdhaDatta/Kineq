"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

export default function Footer() {
  const prefersReduced = useReducedMotion();
  const [lampWarm, setLampWarm] = useState(true);
  const [catAwake, setCatAwake] = useState(false);
  const [laptopIdx, setLaptopIdx] = useState(0);
  const [teaSteaming, setTeaSteaming] = useState(true);
  const [windowAurora, setWindowAurora] = useState(true);
  const [boxPopped, setBoxPopped] = useState(false);
  const [plantBloomed, setPlantBloomed] = useState(false);
  const [noteIdx, setNoteIdx] = useState(0);
  const [sceneStatus, setSceneStatus] = useState("Tap window, plant, lamp, laptop, folders, note, tea or kitty");
  const [litLetters, setLitLetters] = useState<Record<number, boolean>>({
    0: true,
    4: true,
  });

  const laptopPages = [
    {
      tab: "Tonight's Queue",
      rows: [
        { title: "Severance S2", badge: "Ep 6/10", bg: "#FEF3C7" },
        { title: "Interstellar", badge: "5.0 ★", bg: "#D1FAE5" },
        { title: "Dune: Part Two", badge: "Watchlist", bg: "#EDE9FE" },
      ],
    },
    {
      tab: "Weekend Picks",
      rows: [
        { title: "Demon Slayer", badge: "Ep 8/11", bg: "#FEF3C7" },
        { title: "Frieren", badge: "5.0 ★", bg: "#D1FAE5" },
        { title: "Attack on Titan", badge: "Archive", bg: "#EDE9FE" },
      ],
    },
    {
      tab: "Comfort Shelf",
      rows: [
        { title: "The Bear", badge: "Ep 4/10", bg: "#FEF3C7" },
        { title: "Reply 1988", badge: "5.0 ★", bg: "#D1FAE5" },
        { title: "Past Lives", badge: "Watchlist", bg: "#EDE9FE" },
      ],
    },
  ];
  const currentLaptop = laptopPages[laptopIdx];

  const boardNotes = [
    { top: "Watch Next", bottom: "Ep 6 tonight" },
    { top: "Rewatch", bottom: "Studio Ghibli" },
    { top: "Share Link", bottom: "Top 10 shelf" },
  ];
  const currentNote = boardNotes[noteIdx];

  const letterColors = ["#FEF3C7", "#FCE7F3", "#D1FAE5", "#EDE9FE", "#BAE6FD"];

  return (
    <footer className="w-full overflow-hidden border-t-2 border-black bg-[#0d0d0d] text-white">
      {/* Illustrated Cozy Storybook Picture Scene inside Footer */}
      <div className="border-b border-white/15">
        <div className="mx-auto grid max-w-[1224px] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
          {/* Editorial Narrative */}
          <div className="flex flex-col items-start gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#FEF3C7]">
              ✦ Late-Night Companion
            </span>
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              Every show leaves a memory. Keep them neatly stacked.
            </h2>
            <p className="max-w-md text-sm leading-6 text-gray-300">
              Whether it is a 2 AM thriller finale, a comfort anime, or a K-drama cliffhanger, Kineq turns scattered notes into one calm shelf you own and share.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-white bg-[#FEF3C7] px-5 py-2.5 font-mono text-xs font-black text-black shadow-[4px_4px_0px_#555] transition-transform hover:translate-x-[1px] hover:translate-y-[1px]"
              >
                Start Your Watchlist ✦
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/30 px-4 py-2.5 font-mono text-xs font-bold text-white transition-colors hover:border-white"
              >
                Read the Story
              </Link>
            </div>
          </div>

          {/* Picture Frame: Cozy Interactive Late-Night Desk & Watch Nook */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-white bg-[#FAF9F5] p-3 text-black shadow-[6px_6px_0px_#333]">
            <div className="mb-2 flex items-center justify-between gap-2 px-1 font-mono text-[10px] font-bold text-black/65">
              <span>SCENE · TONIGHT&apos;S WATCHLIST</span>
              <span className="truncate rounded-full border border-black/20 bg-white px-2.5 py-0.5 text-[10px] text-black">
                {sceneStatus}
              </span>
            </div>

            <svg
              viewBox="0 0 640 280"
              className="h-auto w-full rounded-2xl border-2 border-black bg-[#FBF7EE]"
              role="img"
              aria-label="Cozy illustrated desk nook with a starry arched window, glowing pendant lamp, Kineq laptop screen, pinned watch notes, archive folders, tea mug, and curled kitty"
            >
              <defs>
                <radialGradient id="kineqFooterLampGlow" cx="50%" cy="22%" r="65%">
                  <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.65" />
                  <stop offset="48%" stopColor="#FEF3C7" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="kineqNightSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={windowAurora ? "#141834" : "#121320"} />
                  <stop offset="100%" stopColor={windowAurora ? "#271F4A" : "#1D1F33"} />
                </linearGradient>
                <clipPath id="kineqArchWindowClip">
                  <path d="M 32 154 V 80 A 62 62 0 0 1 156 80 V 154 Z" />
                </clipPath>
              </defs>

              {/* Soft Room Wall Wainscoting */}
              <rect x="0" y="0" width="640" height="222" fill="#FBF7EE" />
              <line x1="0" y1="164" x2="640" y2="164" stroke="#E8DFCE" strokeWidth="2" />
              <rect x="0" y="164" width="640" height="58" fill="#F7F0E2" />

              {/* Soft Ambient Lamp Wash */}
              {lampWarm && (
                <ellipse
                  cx="318"
                  cy="152"
                  rx="200"
                  ry="120"
                  fill="url(#kineqFooterLampGlow)"
                  className="pointer-events-none"
                />
              )}

              {/* Arched Café Window to Night Sky (tap to toggle aurora) */}
              <g
                data-sound={windowAurora ? "window-off" : "window-on"}
                onClick={() => {
                  setWindowAurora((a) => {
                    const next = !a;
                    setSceneStatus(next ? "Window: Aurora night ✦" : "Window: Quiet midnight");
                    return next;
                  });
                }}
                className="cursor-pointer"
              >
                <title>Tap window</title>
                {/* Window outer molding */}
                <path
                  d="M 24 160 V 80 A 70 70 0 0 1 164 80 V 160 Z"
                  fill="#FFFFFF"
                  stroke="#000"
                  strokeWidth="2.5"
                />
                {/* Night Sky inside arch */}
                <g clipPath="url(#kineqArchWindowClip)">
                  <rect x="32" y="16" width="124" height="140" fill="url(#kineqNightSky)" />
                  {windowAurora && (
                    <>
                      <path
                        d="M 28 110 Q 72 64, 110 86 T 164 70 L 164 156 L 28 156 Z"
                        fill="#86EFAC"
                        fillOpacity="0.18"
                      />
                      <path
                        d="M 28 124 Q 82 88, 130 104 T 164 92 L 164 156 L 28 156 Z"
                        fill="#FBCFE8"
                        fillOpacity="0.14"
                      />
                    </>
                  )}
                  {/* Crescent Moon */}
                  <circle cx="66" cy="58" r="14" fill="#FEF08A" opacity={windowAurora ? 0.16 : 0.08} />
                  <path
                    d="M 65 46 A 11 11 0 1 0 77 61 A 8.5 8.5 0 1 1 65 46 Z"
                    fill="#FEF08A"
                  />
                  {/* Twinkling Stars */}
                  <circle cx="112" cy="46" r={windowAurora ? 2.2 : 1.5} fill="#FFFFFF" />
                  <circle cx="132" cy="64" r={windowAurora ? 2 : 1.4} fill="#FBCFE8" />
                  <circle cx="96" cy="78" r="1.4" fill="#BAE6FD" />
                  <circle cx="134" cy="108" r={windowAurora ? 2 : 1.3} fill="#FEF3C7" />
                  {windowAurora && (
                    <path
                      d="M 118 88 L 120 93 L 125 95 L 120 97 L 118 102 L 116 97 L 111 95 L 116 93 Z"
                      fill="#FEF08A"
                    />
                  )}
                </g>
                {/* Inner arch border & mullions */}
                <path
                  d="M 32 154 V 80 A 62 62 0 0 1 156 80 V 154 Z"
                  fill="none"
                  stroke="#000"
                  strokeWidth="2.2"
                />
                <line x1="94" y1="18" x2="94" y2="154" stroke="#000" strokeWidth="2.2" />
                <line x1="32" y1="102" x2="156" y2="102" stroke="#000" strokeWidth="2.2" />
                {/* Window Sill */}
                <rect
                  x="18"
                  y="154"
                  width="152"
                  height="10"
                  rx="4"
                  fill="#FFF"
                  stroke="#000"
                  strokeWidth="2.4"
                />
              </g>

              {/* Interactive Potted Plant on Window Sill (tap to sprout blossom) */}
              <g
                data-sound="plant"
                transform="translate(32, 126)"
                onClick={(e) => {
                  e.stopPropagation();
                  setPlantBloomed((p) => {
                    const next = !p;
                    setSceneStatus(next ? "Plant: Tiny bloom ✿" : "Plant: Fresh leaves");
                    return next;
                  });
                }}
                className="cursor-pointer"
              >
                <title>Tap plant</title>
                <path d="M 8 18 C 3 10, 4 3, 10 2 C 14 5, 13 13, 11 18 Z" fill="#86EFAC" stroke="#000" strokeWidth="1.7" />
                <path d="M 13 18 C 12 9, 17 1, 22 4 C 22 10, 17 15, 15 18 Z" fill="#4ADE80" stroke="#000" strokeWidth="1.7" />
                {plantBloomed && (
                  <g transform="translate(15, -2)">
                    <circle cx="0" cy="-3" r="2.2" fill="#FBCFE8" stroke="#000" strokeWidth="1" />
                    <circle cx="3" cy="0" r="2.2" fill="#FBCFE8" stroke="#000" strokeWidth="1" />
                    <circle cx="-3" cy="0" r="2.2" fill="#FBCFE8" stroke="#000" strokeWidth="1" />
                    <circle cx="0" cy="0" r="1.6" fill="#FDE047" />
                  </g>
                )}
                <path d="M 4 18 H 22 L 19 28 H 7 Z" fill="#FDBA74" stroke="#000" strokeWidth="1.8" strokeLinejoin="round" />
              </g>

              {/* Pinned Memo Board (Top Right — tap to flip note) */}
              <g
                data-sound="note"
                transform="translate(466, 26)"
                onClick={() => {
                  setNoteIdx((n) => {
                    const next = (n + 1) % boardNotes.length;
                    setSceneStatus(`Memo: ${boardNotes[next].top}`);
                    return next;
                  });
                }}
                className="cursor-pointer"
              >
                <title>Tap memo board</title>
                <rect x="4" y="4" width="144" height="86" rx="12" fill="#000" />
                <rect x="0" y="0" width="144" height="86" rx="12" fill="#FFFDF8" stroke="#000" strokeWidth="2.2" />
                {/* Subtle cork/grid lines */}
                <line x1="12" y1="22" x2="132" y2="22" stroke="#E5E7EB" strokeWidth="1.2" />
                <text x="14" y="16" fill="#000" fillOpacity="0.5" fontSize="7.5" fontWeight="900" fontFamily="monospace">
                  PINBOARD · TAP ME
                </text>
                {/* Sticky Note 1 */}
                <g transform="translate(12, 29) rotate(-3)">
                  <rect x="0" y="0" width="60" height="44" rx="4" fill="#FEF3C7" stroke="#000" strokeWidth="1.8" />
                  <circle cx="30" cy="6" r="2.6" fill="#FB7185" stroke="#000" strokeWidth="1.2" />
                  <text x="30" y="22" textAnchor="middle" fill="#000" fontSize="7.5" fontWeight="900" fontFamily="monospace">
                    {currentNote.top}
                  </text>
                  <text x="30" y="34" textAnchor="middle" fill="#000" fillOpacity="0.7" fontSize="6.8" fontWeight="700" fontFamily="monospace">
                    {currentNote.bottom}
                  </text>
                </g>
                {/* Sticky Note 2 */}
                <g transform="translate(76, 32) rotate(4)">
                  <rect x="0" y="0" width="54" height="40" rx="4" fill="#FCE7F3" stroke="#000" strokeWidth="1.8" />
                  <circle cx="27" cy="6" r="2.6" fill="#38BDF8" stroke="#000" strokeWidth="1.2" />
                  <text x="27" y="22" textAnchor="middle" fill="#000" fontSize="7.2" fontWeight="900" fontFamily="monospace">
                    No spoilers
                  </text>
                  <text x="27" y="33" textAnchor="middle" fill="#000" fillOpacity="0.7" fontSize="6.8" fontWeight="700" fontFamily="monospace">
                    just vibes ✦
                  </text>
                </g>
              </g>

              {/* Hanging Pendant Dome Lamp (tap to toggle warm glow) */}
              <g
                data-sound={lampWarm ? "lamp-off" : "lamp-on"}
                onClick={() => {
                  setLampWarm((w) => {
                    const next = !w;
                    setSceneStatus(next ? "Lamp: Cozy glow on" : "Lamp: Dimmed");
                    return next;
                  });
                }}
                className="cursor-pointer"
              >
                <title>Tap lamp</title>
                <line x1="318" y1="0" x2="318" y2="38" stroke="#000" strokeWidth="2.6" />
                <rect x="311" y="34" width="14" height="8" rx="3" fill="#18181B" stroke="#000" strokeWidth="1.8" />
                <circle
                  cx="318"
                  cy="64"
                  r="8"
                  fill={lampWarm ? "#FEF08A" : "#D1D5DB"}
                  stroke="#000"
                  strokeWidth="2"
                />
                <path
                  d="M 284 64 C 284 42, 352 42, 352 64 Z"
                  fill={lampWarm ? "#FDE047" : "#E5E7EB"}
                  stroke="#000"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M 294 56 C 299 49, 310 47, 318 47"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.75"
                />
              </g>

              {/* Warm Desk Top & Front Edge */}
              <rect x="0" y="222" width="640" height="14" fill="#FDE68A" />
              <line x1="0" y1="222" x2="640" y2="222" stroke="#000" strokeWidth="2.6" />
              <rect x="0" y="236" width="640" height="44" fill="#FCE7F3" />
              <line x1="0" y1="236" x2="640" y2="236" stroke="#000" strokeWidth="2" />

              {/* Contact Shadows on Desk */}
              <ellipse cx="318" cy="224" rx="116" ry="4.5" fill="#000" opacity="0.14" />
              <ellipse cx="534" cy="224" rx="68" ry="4.5" fill="#000" opacity="0.14" />
              <ellipse cx="164" cy="224" rx="20" ry="3.5" fill="#000" opacity="0.14" />

              {/* Centerpiece Open Laptop running Kineq (tap to switch lists) */}
              <g
                data-sound="laptop"
                transform="translate(206, 108)"
                onClick={() => {
                  setLaptopIdx((i) => {
                    const next = (i + 1) % laptopPages.length;
                    setSceneStatus(`Screen: ${laptopPages[next].tab}`);
                    return next;
                  });
                }}
                className="cursor-pointer"
              >
                <title>Tap laptop screen</title>
                {/* Lid Frame */}
                <rect x="16" y="0" width="192" height="106" rx="11" fill="#18181B" stroke="#000" strokeWidth="2.6" />
                <circle cx="112" cy="7" r="1.8" fill="#52525B" />
                {/* Inner Display */}
                <rect x="23" y="12" width="178" height="87" rx="7" fill="#FFFFFF" stroke="#000" strokeWidth="1.6" />
                {/* App Mini Bar */}
                <rect x="23" y="12" width="178" height="17" rx="6" fill="#FAF9F5" />
                <line x1="23" y1="29" x2="201" y2="29" stroke="#000" strokeWidth="1.4" />
                <circle cx="33" cy="20.5" r="2.3" fill="#FF5F57" />
                <circle cx="41" cy="20.5" r="2.3" fill="#FEBC2E" />
                <circle cx="49" cy="20.5" r="2.3" fill="#28C840" />
                <text x="112" y="23.5" textAnchor="middle" fill="#000" fontSize="7.4" fontWeight="900" fontFamily="monospace">
                  {currentLaptop.tab}
                </text>
                <rect x="168" y="15.5" width="27" height="10" rx="5" fill="#FEF3C7" stroke="#000" strokeWidth="1.1" />
                <text x="181.5" y="22.8" textAnchor="middle" fill="#000" fontSize="6.5" fontWeight="900" fontFamily="monospace">
                  ↻
                </text>

                {/* Show Rows */}
                {currentLaptop.rows.map((row, rowIdx) => {
                  const ry = 35 + rowIdx * 20;
                  return (
                    <g key={row.title}>
                      <rect
                        x="30"
                        y={ry}
                        width="164"
                        height="16.5"
                        rx="4.5"
                        fill={row.bg}
                        stroke="#000"
                        strokeWidth="1.3"
                      />
                      <circle cx="38.5" cy={ry + 8.2} r="2.3" fill="#000" />
                      <text
                        x="45"
                        y={ry + 10.8}
                        fill="#000"
                        fontSize="7.6"
                        fontWeight="900"
                        fontFamily="monospace"
                      >
                        {row.title}
                      </text>
                      <rect
                        x="145"
                        y={ry + 2.7}
                        width="44"
                        height="11"
                        rx="3.5"
                        fill="#FFFFFF"
                        stroke="#000"
                        strokeWidth="1"
                      />
                      <text
                        x="167"
                        y={ry + 10.4}
                        textAnchor="middle"
                        fill="#000"
                        fontSize="6.2"
                        fontWeight="900"
                        fontFamily="monospace"
                      >
                        {row.badge}
                      </text>
                    </g>
                  );
                })}

                {/* Laptop Base */}
                <path
                  d="M 4 106 H 220 L 234 117 H -10 Z"
                  fill="#27272A"
                  stroke="#000"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <rect x="94" y="108.5" width="36" height="3.5" rx="1.75" fill="#71717A" />
              </g>

              {/* Right Archive Organizer Tray & Popping Folders (tap to fan folders) */}
              <g
                data-sound={boxPopped ? "folder-close" : "folder-open"}
                transform="translate(462, 134)"
                onClick={() => {
                  setBoxPopped((b) => {
                    const next = !b;
                    setSceneStatus(next ? "Archive: Folders popped!" : "Archive: Neatly tucked");
                    return next;
                  });
                }}
                className="cursor-pointer"
              >
                <title>Tap folder archive</title>
                {/* Back Folder: Hollywood */}
                <g
                  style={{
                    transform: boxPopped ? "translateY(-16px) rotate(-2deg)" : "translateY(0px)",
                    transition: "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <path d="M 10 14 H 56 L 64 22 H 124 V 78 H 10 Z" fill="#EDE9FE" stroke="#000" strokeWidth="2.1" strokeLinejoin="round" />
                  <text x="18" y="29" fill="#000" fontSize="7.4" fontWeight="900" fontFamily="monospace">
                    Hollywood
                  </text>
                </g>
                {/* Middle Folder: Anime */}
                <g
                  style={{
                    transform: boxPopped ? "translateY(-9px) rotate(1.5deg)" : "translateY(0px)",
                    transition: "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <path d="M 18 25 H 64 L 72 33 H 132 V 82 H 18 Z" fill="#D1FAE5" stroke="#000" strokeWidth="2.1" strokeLinejoin="round" />
                  <text x="26" y="40" fill="#000" fontSize="7.4" fontWeight="900" fontFamily="monospace">
                    Anime
                  </text>
                </g>
                {/* Front Folder: K-Drama */}
                <g
                  style={{
                    transform: boxPopped ? "translateY(-4px)" : "translateY(0px)",
                    transition: "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <path d="M 12 36 H 58 L 66 44 H 128 V 84 H 12 Z" fill="#FEF3C7" stroke="#000" strokeWidth="2.1" strokeLinejoin="round" />
                  <text x="20" y="51" fill="#000" fontSize="7.4" fontWeight="900" fontFamily="monospace">
                    K-Drama
                  </text>
                </g>
                {/* Crisp Front Organizer Box */}
                <path
                  d="M 4 50 H 138 V 88 H 4 Z"
                  fill="#FFFFFF"
                  stroke="#000"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <rect x="44" y="61" width="54" height="16" rx="4" fill="#FCE7F3" stroke="#000" strokeWidth="1.6" />
                <text x="71" y="72" textAnchor="middle" fill="#000" fontSize="7.5" fontWeight="900" fontFamily="monospace">
                  ARCHIVE
                </text>
              </g>

              {/* Steaming Ceramic Mug on Coaster (tap to toggle steam) */}
              <g
                data-sound="tea"
                transform="translate(144, 178)"
                onClick={() => {
                  setTeaSteaming((t) => {
                    const next = !t;
                    setSceneStatus(next ? "Tea: Pipin' hot!" : "Tea: Cooled down");
                    return next;
                  });
                }}
                className="cursor-pointer"
              >
                <title>Tap tea mug</title>
                {teaSteaming && !prefersReduced && (
                  <motion.g
                    animate={{ y: [0, -4, 0], opacity: [0.4, 0.95, 0.4] }}
                    transition={{ duration: 2.6, repeat: Infinity }}
                  >
                    <path d="M 13 0 Q 9 -10, 15 -18" fill="none" stroke="#000" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M 24 -2 Q 20 -12, 26 -20" fill="none" stroke="#000" strokeWidth="1.8" strokeLinecap="round" />
                  </motion.g>
                )}
                <ellipse cx="19" cy="44" rx="18" ry="3.5" fill="#EDE9FE" stroke="#000" strokeWidth="1.8" />
                <rect x="4" y="8" width="30" height="35" rx="7" fill="#FEF3C7" stroke="#000" strokeWidth="2.2" />
                <ellipse cx="19" cy="9" rx="13" ry="3.5" fill="#92400E" stroke="#000" strokeWidth="1.8" />
                <path d="M 34 15 C 44 15, 44 33, 34 33" fill="none" stroke="#000" strokeWidth="2.2" strokeLinecap="round" />
                <text x="19" y="30" textAnchor="middle" fill="#000" fontSize="10" fontWeight="900">
                  ✦
                </text>
              </g>

              {/* Cute Curled Desk Kitty on Mint Rug (tap to wake/pet) */}
              <g
                data-sound={catAwake ? "kitty-purr" : "kitty-meow"}
                transform="translate(30, 170)"
                onClick={() => {
                  setCatAwake((a) => {
                    const next = !a;
                    setSceneStatus(next ? "Kitty: Meow! ♪" : "Kitty: Purring prrr~");
                    return next;
                  });
                }}
                className="cursor-pointer"
              >
                <title>Tap kitty</title>
                {/* Cozy Mat */}
                <ellipse cx="52" cy="52" rx="46" ry="5.5" fill="#D1FAE5" stroke="#000" strokeWidth="2" />
                {/* Curled Tail */}
                <path
                  d="M 80 46 C 98 44, 102 30, 92 26 C 85 24, 84 32, 89 35"
                  fill="none"
                  stroke="#000"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d="M 80 46 C 98 44, 102 30, 92 26 C 85 24, 84 32, 89 35"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Kitty Body */}
                <path
                  d="M 18 50 C 18 32, 32 28, 52 28 C 72 28, 84 34, 84 50 Z"
                  fill="#FFFFFF"
                  stroke="#000"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                {/* Kitty Head + Ears */}
                <path
                  d="M 24 27 C 24 14, 34 10, 46 10 C 58 10, 68 14, 68 27 C 68 35, 59 40, 46 40 C 33 40, 24 35, 24 27 Z"
                  fill="#FFFFFF"
                  stroke="#000"
                  strokeWidth="2.3"
                />
                <path d="M 26 17 L 23 3 L 36 11 Z" fill="#FFFFFF" stroke="#000" strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M 27 14 L 26 7 L 33 11 Z" fill="#FBCFE8" />
                <path d="M 66 17 L 69 3 L 56 11 Z" fill="#FFFFFF" stroke="#000" strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M 65 14 L 66 7 L 59 11 Z" fill="#FBCFE8" />
                {/* Whiskers */}
                <line x1="22" y1="26" x2="14" y2="25" stroke="#000" strokeWidth="1.4" strokeLinecap="round" />
                <line x1="22" y1="29" x2="15" y2="31" stroke="#000" strokeWidth="1.4" strokeLinecap="round" />
                <line x1="70" y1="26" x2="78" y2="25" stroke="#000" strokeWidth="1.4" strokeLinecap="round" />
                <line x1="70" y1="29" x2="77" y2="31" stroke="#000" strokeWidth="1.4" strokeLinecap="round" />
                {/* Blush & Nose */}
                <ellipse cx="33" cy="29" rx="3.4" ry="1.8" fill="#FDA4AF" />
                <ellipse cx="59" cy="29" rx="3.4" ry="1.8" fill="#FDA4AF" />
                <polygon points="44.5,27 47.5,27 46,29" fill="#FB7185" />
                {/* Eyes & Expression */}
                {catAwake ? (
                  <>
                    <circle cx="38" cy="23" r="2.2" fill="#000" />
                    <circle cx="54" cy="23" r="2.2" fill="#000" />
                    <circle cx="38.7" cy="22.3" r="0.7" fill="#FFF" />
                    <circle cx="54.7" cy="22.3" r="0.7" fill="#FFF" />
                    <path d="M 43 31 Q 44.5 33 46 30 Q 47.5 33 49 31" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
                    <text x="84" y="14" fill="#000" fontSize="12" fontWeight="900">
                      ♪
                    </text>
                  </>
                ) : (
                  <>
                    <path d="M 35 24 Q 38 27 41 24 M 51 24 Q 54 27 57 24" stroke="#000" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                    <text x="80" y="14" fill="#000" fontSize="10" fontWeight="900" fontFamily="monospace">
                      zzz
                    </text>
                  </>
                )}
                {/* Tucked Front Paws */}
                <ellipse cx="37" cy="50" rx="6" ry="3.2" fill="#FFFFFF" stroke="#000" strokeWidth="2" />
                <ellipse cx="55" cy="50" rx="6" ry="3.2" fill="#FFFFFF" stroke="#000" strokeWidth="2" />
              </g>
            </svg>
          </div>
        </div>

        {/* Interactive KINEQ Editorial SVG Wordmark (tap letters to light up) */}
        <div className="select-none overflow-hidden px-4 pb-4 pt-2">
          <div className="mx-auto mb-1 flex max-w-[960px] items-center justify-end px-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              ✦ Tap any letter
            </span>
          </div>
          <svg
            viewBox="0 0 800 132"
            className="mx-auto block h-auto w-full max-w-[960px]"
            role="img"
            aria-label="Interactive KINEQ footer wordmark"
          >
            {["K", "I", "N", "E", "Q"].map((letter, idx) => {
              const lit = Boolean(litLetters[idx]);
              const x = 120 + idx * 140;
              return (
                <g
                  key={letter}
                  data-sound={`letter-${idx}`}
                  onClick={() =>
                    setLitLetters((prev) => ({ ...prev, [idx]: !prev[idx] }))
                  }
                  style={{
                    transform: lit ? "translateY(-7px)" : "translateY(0px)",
                    transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className="cursor-pointer"
                >
                  <title>{`Tap ${letter}`}</title>
                  {/* Hard Offset Shadow Layer */}
                  <text
                    x={x + 6}
                    y="108"
                    textAnchor="middle"
                    fill={lit ? "#000000" : "rgba(255,255,255,0.08)"}
                    stroke={lit ? letterColors[idx] : "none"}
                    strokeWidth={lit ? "2" : "0"}
                    fontSize="110"
                    fontWeight="900"
                    fontFamily="sans-serif"
                  >
                    {letter}
                  </text>
                  {/* Main Letter */}
                  <text
                    x={x}
                    y="102"
                    textAnchor="middle"
                    fill={lit ? letterColors[idx] : "#161616"}
                    stroke={lit ? "#000000" : "rgba(255,255,255,0.28)"}
                    strokeWidth="2.5"
                    fontSize="110"
                    fontWeight="900"
                    fontFamily="sans-serif"
                  >
                    {letter}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Preserved Footer Navigation Bar */}
      <div className="mx-auto flex max-w-[1224px] flex-col items-center justify-between gap-6 px-4 py-8 text-sm sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="https://img.icons8.com/doodle/48/film-reel--v1.png"
              alt="Kineq logo"
              width={30}
              height={30}
              className="h-8 w-8 rounded-full border-2 border-white bg-white"
            />
            <span className="font-sans text-lg font-extrabold text-white">
              Kineq
            </span>
          </Link>
          <span className="text-xs text-gray-400">
            © {new Date().getFullYear()}{" "}
            <a
              href="https://github.com/SnigdhaDatta"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Snigdha Datta
            </a>
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-5 font-mono text-xs">
          <Link href="/about" className="font-bold text-white hover:underline">
            About
          </Link>
          <Link href="/howitworks" className="font-bold text-white hover:underline">
            How It Works
          </Link>
          <Link href="/feedback" className="font-bold text-white hover:underline">
            Feedback
          </Link>
          <Link href="/privacy" className="font-bold text-white hover:underline">
            Privacy
          </Link>
          <Link href="/terms" className="font-bold text-white hover:underline">
            Terms
          </Link>
        </div>

        <div className="text-center sm:text-right">
          <a
            href="mailto:hello@kin-eq.snowpie.me.app"
            className="font-mono text-xs font-bold text-white hover:underline"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
