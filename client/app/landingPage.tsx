"use client";

import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import ProductHuntBadge from "@/components/ProductHuntBadge";
import { KineqHeroOrbitalBg } from "@/components/KineqHeroOrbitalBg";
import { KineqHeroStickers } from "@/components/KineqHeroStickers";
import { KineqHeroInteractiveMockup } from "@/components/KineqHeroInteractiveMockup";
import { KineqRoadShowcase } from "@/components/KineqRoadShowcase";
import { KineqZigzagSvg } from "@/components/KineqZigzagSvg";

export default function LandingPage() {
  return (
    <>
      <ProductHuntBadge />
      <div className="w-full overflow-x-hidden bg-[#FAF9F5] text-black">
        {/* ══════════════ HERO SECTION ══════════════ */}
        <section className="relative flex w-full flex-col items-center overflow-hidden pb-0 pt-28 sm:pt-32">
          <KineqHeroOrbitalBg />
          <KineqHeroStickers />

          <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center">
            <div className="rounded-full border-2 border-black bg-white/95 px-3.5 py-1 shadow-[3px_3px_0px_#000]">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-black/80 sm:text-[11px]">
                ⚙ v1 is live
              </p>
            </div>

            <h1
              className="mt-4 font-black tracking-tight text-black"
              style={{ fontSize: "clamp(1.55rem, 4.4vw, 3.45rem)", lineHeight: 1.12 }}
            >
              <span className="block whitespace-nowrap">
                Everything you watch
              </span>
              <span className="relative mt-2 inline-block px-4 py-0.5 sm:px-5 sm:py-1">
                {/* Hand-drawn crayon highlight box */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 88"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -inset-x-1.5 -inset-y-0.5 h-[calc(100%+4px)] w-[calc(100%+12px)] overflow-visible"
                >
                  {/* Warm wax-crayon fill */}
                  <path
                    d="M 10 14 Q 182 7, 349 12 L 353 74 Q 176 82, 7 75 Z"
                    fill="#FEF08A"
                  />
                  {/* Layered diagonal crayon strokes for wax texture */}
                  <path
                    d="M 18 28 Q 112 18, 224 25 T 340 22"
                    fill="none"
                    stroke="#FDE047"
                    strokeWidth="12"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                  <path
                    d="M 22 54 Q 145 62, 260 50 T 338 58"
                    fill="none"
                    stroke="#FDE047"
                    strokeWidth="13"
                    strokeLinecap="round"
                    opacity="0.45"
                  />
                  <path
                    d="M 14 70 Q 170 67, 344 71"
                    fill="none"
                    stroke="#FACC15"
                    strokeWidth="5"
                    strokeLinecap="round"
                    opacity="0.32"
                  />
                  {/* Hand-drawn sketchy box outline with slight corner overshoots */}
                  <path
                    d="M 4 15 Q 180 7, 355 12 M 349 6 Q 354 44, 351 82 M 356 75 Q 180 82, 5 76 M 10 81 Q 6 45, 9 9"
                    fill="none"
                    stroke="#000000"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 14 11 Q 190 5, 344 10"
                    fill="none"
                    stroke="#000000"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                </svg>
                <span
                  className="relative z-10 italic"
                  style={{ fontFamily: "'Georgia', serif", fontWeight: 900 }}
                >
                  finally organized.
                </span>
              </span>
            </h1>

            <KineqZigzagSvg className="my-2" />

            <p className="max-w-[740px] text-sm leading-relaxed text-gray-700 sm:text-[15px]">
              Keep your Watchlist queue, Ongoing episode counts, and custom Completed folders in one calm space—with an AI buddy that suggests your next binge and instant share links.
            </p>

            {/* Primary & Secondary Product CTAs */}
            <div className="mt-5 flex flex-col items-center gap-3.5 sm:flex-row">
              <Link href="/signup">
                <div className="relative inline-block">
                  <span className="glow-animate absolute -inset-0.5 rounded-2xl opacity-75 blur-[6px]" />
                  <span className="glow-animate absolute -inset-0.5 rounded-2xl p-[1.5px]" />
                  <button
                    type="button"
                    className="relative flex cursor-pointer items-center gap-2 rounded-2xl bg-black px-7 py-3.5 text-sm font-bold tracking-wide text-white transition-transform hover:translate-x-[1px] hover:translate-y-[1px] sm:text-base"
                  >
                    Start Tracking Free <ArrowUpRight className="h-5 w-5" />
                  </button>
                </div>
              </Link>

              <Link href="/howitworks">
                <button
                  type="button"
                  className="flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-black bg-white px-6 py-3 text-sm font-bold tracking-wide text-black shadow-[4px_4px_0px_#000] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#000] sm:text-base"
                >
                  <Play className="h-4 w-4 fill-black" /> See 60s Tour
                </button>
              </Link>
            </div>

            {/* Original Kineq Tagline */}
            <p className="mt-4 font-mono text-xs font-semibold text-black sm:text-sm">
              Simple. Manual. Yours. ヾ(≧▽≦*)o
            </p>
          </div>

          {/* Authentic Kineq Live Desktop Preview + Left Snake Road Outlet */}
          <KineqHeroInteractiveMockup />
        </section>

        {/* ══════════════ WINDING ROUNDED SNAKE BLACK ROAD ══════════════ */}
        <KineqRoadShowcase />
      </div>
    </>
  );
}
