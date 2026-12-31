"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const Iridescence = dynamic(() => import("./ui/Iridescence"), {
  ssr: false,
});

export function KineqHeroOrbitalBg({
  showOrbits = true,
}: {
  showOrbits?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);
  const smoothX = useSpring(cursorX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(cursorY, { stiffness: 180, damping: 24 });

  useEffect(() => {
    if (prefersReduced) return;
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [cursorX, cursorY, prefersReduced]);

  const ovalDur = 34;

  return (
    <div
      aria-hidden="false"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#FAF9F5]"
    >
      {/* Warm Editorial Pastel Silk Wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 18% 14%, rgba(252,231,243,0.68) 0%, transparent 60%), radial-gradient(ellipse 75% 70% at 84% 20%, rgba(254,243,199,0.65) 0%, transparent 58%), radial-gradient(ellipse 68% 58% at 50% 85%, rgba(237,233,254,0.58) 0%, transparent 64%)",
        }}
      />

      {/* React Bits Iridescence Pastel Liquid Silk Backdrop */}
      {!prefersReduced && (
        <div aria-hidden="true" className="absolute inset-0 opacity-60">
          <Iridescence
            color={[0.97, 0.94, 0.96]}
            speed={0.5}
            amplitude={0.13}
            scale={1.15}
            saturation={0.34}
            brightness={1.14}
            contrast={0.85}
            mouseReact
            clickSwirl
            opacity={0.72}
            fade={0.35}
          />
        </div>
      )}

      {/* Soft cream focus scrim behind central headline */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 48% 42% at 50% 31%, rgba(250,249,245,0.75) 0%, rgba(250,249,245,0.16) 72%, transparent 100%)",
        }}
      />

      {/* Cursor-following Pastel Sparkle Aura across Hero */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{
            left: smoothX,
            top: smoothY,
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(251,207,232,0.55) 0%, rgba(254,243,199,0.35) 45%, transparent 72%)",
          }}
          className="pointer-events-none fixed z-10 h-56 w-56 rounded-full blur-2xl"
        />
      )}

      {/* Wide Hero-Spanning Oval Orbital Rings Framing All Flanking Feature Nodes */}
      {showOrbits && (
        <div className="pointer-events-none absolute left-1/2 top-[41%] w-full max-w-[1440px] -translate-x-1/2 -translate-y-1/2">
        <svg
          viewBox="0 0 1440 760"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Interactive oval orbital rings"
        >
          <defs>
            <path
              id="kineq-outer-oval"
              d="M 48 380 A 672 316 0 1 1 1392 380 A 672 316 0 1 1 48 380"
            />
            <path
              id="kineq-inner-oval"
              d="M 184 380 A 536 250 0 1 1 1256 380 A 536 250 0 1 1 184 380"
            />
          </defs>

          {/* Outer Wide Dashed Oval covering flanking feature badges */}
          <ellipse
            cx="720"
            cy="380"
            rx="672"
            ry="316"
            fill="none"
            stroke="rgba(0,0,0,0.12)"
            strokeWidth="1.5"
            strokeDasharray="8 10"
          >
            {!prefersReduced && (
              <animate
                attributeName="stroke-dashoffset"
                from="0"
                to="-72"
                dur={`${ovalDur}s`}
                repeatCount="indefinite"
              />
            )}
          </ellipse>

          {/* Inner Hairline Oval */}
          <ellipse
            cx="720"
            cy="380"
            rx="536"
            ry="250"
            fill="none"
            stroke="rgba(0,0,0,0.08)"
            strokeWidth="1.2"
          />

          {/* Subtle Tilted Orbit Ring */}
          <ellipse
            cx="720"
            cy="380"
            rx="606"
            ry="280"
            transform="rotate(-3.5 720 380)"
            fill="none"
            stroke="rgba(0,0,0,0.05)"
            strokeWidth="1.2"
            strokeDasharray="3 12"
          />

          {/* Gliding Kineq Product Icons (Play Screen + Archive Folder) */}
          {!prefersReduced && (
            <>
              <g>
                <animateMotion dur={`${ovalDur}s`} repeatCount="indefinite">
                  <mpath href="#kineq-outer-oval" />
                </animateMotion>
                <rect
                  x="-9"
                  y="-7"
                  width="18"
                  height="14"
                  rx="3.5"
                  fill="#FEF3C7"
                  stroke="#000"
                  strokeWidth="1.5"
                />
                <polygon points="-2.5,-3.5 4.5,0 -2.5,3.5" fill="#000" />
              </g>
              <g>
                <animateMotion dur={`${ovalDur * 0.85}s`} repeatCount="indefinite">
                  <mpath href="#kineq-inner-oval" />
                </animateMotion>
                <path
                  d="M -9 -5 C -9 -6.2 -8 -7 -6.8 -7 H -2 L 0 -5 H 6.8 C 8 -5 9 -4 9 -2.8 V 5 C 9 6.2 8 7 6.8 7 H -6.8 C -8 7 -9 6.2 -9 5 Z"
                  fill="#FCE7F3"
                  stroke="#000"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </g>
            </>
          )}
        </svg>
      </div>
      )}

      {/* Seamless floor transition into Watch Road */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FAF9F5] to-transparent"
      />
    </div>
  );
}
