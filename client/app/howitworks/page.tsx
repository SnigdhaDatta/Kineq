"use client";

import { useState } from "react";
import { KineqZigzagSvg } from "@/components/KineqZigzagSvg";
import { KineqHeroOrbitalBg } from "@/components/KineqHeroOrbitalBg";

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Sign up in seconds. No credit card, no nonsense. Your personalised watchlist is ready instantly.",
    kind: "account" as const,
    bg: "#FEF3C7",
  },
  {
    number: "02",
    title: "Add Titles to Your List",
    description:
      "Add any Hollywood series, anime, K-drama, or movie to your list and move it between Watchlist, Ongoing, or Completed.",
    kind: "list" as const,
    bg: "#FCE7F3",
  },
  {
    number: "03",
    title: "Organise Your Way",
    description:
      "Create custom folders inside Completed. Edit or delete them at any time you want.",
    kind: "folder" as const,
    bg: "#D1FAE5",
  },
  {
    number: "04",
    title: "Ask the AI Chatbot",
    description:
      "Get info on any title, find recommendations, or just ask what to watch next. Instant answers.",
    kind: "bot" as const,
    bg: "#EDE9FE",
  },
];

function StepInteractiveSvg({
  kind,
  active,
}: {
  kind: "account" | "list" | "folder" | "bot";
  active: boolean;
}) {
  if (kind === "account") {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
        <circle cx="18" cy="13" r="6" fill="#fff" stroke="#000" strokeWidth="2" />
        <path d="M7 31 C7 24, 29 24, 29 31" fill="#fff" stroke="#000" strokeWidth="2" strokeLinecap="round" />
        {active && <circle cx="29" cy="8" r="3" fill="#22C55E" stroke="#000" strokeWidth="1.4" />}
      </svg>
    );
  }
  if (kind === "list") {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect x="6" y="5" width="24" height="26" rx="5" fill="#fff" stroke="#000" strokeWidth="2" />
        <line x1="12" y1="13" x2="24" y2="13" stroke="#000" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="19" x2="22" y2="19" stroke="#000" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="25" x2={active ? "25" : "18"} y2="25" stroke="#000" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "folder") {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
        <path
          d={`M4 ${active ? 9 : 11} H14 L17 ${active ? 12 : 14} H32 V29 H4 Z`}
          fill="#fff"
          stroke="#000"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="4" y1="17" x2="32" y2="17" stroke="#000" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
      <rect x="5" y="9" width="26" height="21" rx="6" fill="#fff" stroke="#000" strokeWidth="2" />
      <line x1="18" y1="9" x2="18" y2="4" stroke="#000" strokeWidth="2" />
      <circle cx="18" cy="4" r="2" fill="#000" />
      <text x="18" y="23" textAnchor="middle" fill="#000" fontSize="9" fontWeight="900" fontFamily="monospace">
        {active ? "☆▽☆" : "◠‿◠"}
      </text>
    </svg>
  );
}

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#FAF9F5] px-4 pb-20 pt-28 sm:pt-32">
      <KineqHeroOrbitalBg showOrbits={false} />
      {/* Section label */}
      <div className="relative z-20 flex justify-center mb-4">
        <span className="font-mono text-xs font-bold tracking-[0.24em] uppercase border-2 border-black bg-[#FEF3C7] rounded-full px-4 py-1.5 text-black shadow-[2px_2px_0px_#000]">
          ✦ See it in action
        </span>
      </div>

      {/* Heading */}
      <h2 className="relative z-20 text-center font-black text-4xl md:text-5xl tracking-tighter text-black mb-1">
        How It Works
      </h2>
      <div className="relative z-20 mb-10 flex justify-center">
        <KineqZigzagSvg />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto flex flex-col gap-16">
        {/* ── Browser Mockup Video ── */}
        <div className="w-full flex justify-center">
          <div
            className="border-2 border-black rounded-2xl shadow-[8px_8px_0px_#000] overflow-hidden"
            style={{ width: "100%", maxWidth: 900 }}
          >
            {/* Browser chrome bar */}
            <div
              className="bg-[#f0f0f0] border-b-2 border-black px-4 py-3 flex items-center gap-3"
              style={{ width: "100%" }}
            >
              {/* Traffic lights */}
              <div className="flex gap-1.5 shrink-0">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#d4a017]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1aab29]" />
              </div>
              {/* Fake URL bar */}
              <div className="flex-1 bg-white border border-[#ccc] rounded-md px-3 py-1 font-mono text-xs text-gray-500 text-center truncate">
                kin-eq.snowpie.me/how-it-works
              </div>
              {/* Refresh icon */}
              <span className="font-mono text-xs text-gray-400 select-none shrink-0">
                ⟳
              </span>
            </div>
            {/* Video area */}
            <div
              className="relative bg-black rounded-b-2xl"
              style={{ width: "100%", background: "#000" }}
            >
              <div
                style={{
                  position: "relative",
                  paddingBottom: "calc(56.25%)",
                  height: 0,
                  width: "100%",
                }}
              >
                <iframe
                  src="https://demo.arcade.software/video/ZF6VTM5WPrqviTARvRj7?embed&embed_mobile=tab&embed_desktop=inline&show_copy_link=true&autoplay=true"
                  frameBorder="0"
                  loading="lazy"
                  allowFullScreen
                  allow="clipboard-write; autoplay"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    colorScheme: "light",
                  }}
                />
              </div>
              <div className="absolute top-3 right-3 bg-black text-white font-mono text-[10px] tracking-widest uppercase px-3 py-1 rounded-full flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-pulse" />
                Demo
              </div>
            </div>
          </div>
        </div>

        {/* ── Steps ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {steps.map((step, idx) => {
            const active = activeStep === idx;
            return (
              <button
                type="button"
                key={step.number}
                onClick={() => setActiveStep(idx)}
                data-sound={
                  step.kind === "folder"
                    ? "folder"
                    : step.kind === "bot"
                      ? "chime"
                      : "pop"
                }
                className="border-2 border-black rounded-2xl p-6 shadow-[4px_4px_0px_#000] bg-white hover:shadow-[2px_2px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-100 cursor-pointer text-left"
                style={{ backgroundColor: active ? step.bg : "#FFFFFF" }}
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs font-bold text-black/50 mt-1 shrink-0 tracking-widest">
                    {step.number}
                  </span>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2.5">
                      <StepInteractiveSvg kind={step.kind} active={active} />
                      <h3 className="font-black text-base tracking-tight text-black">
                        {step.title}
                      </h3>
                    </div>
                    <p className="font-mono text-sm text-gray-700 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
