"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function KineqZigzagSvg({ className = "my-2.5" }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  const [ripple, setRipple] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setRipple((r) => !r)}
      title="Tap ink wave"
      className={`cursor-pointer border-0 bg-transparent p-1 ${className}`}
    >
      <motion.svg
        width="104"
        height="14"
        viewBox="0 0 104 14"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Interactive hand-drawn wave divider"
      >
        <path
          id="kineq-zz-path"
          d="M 4 10 L 16 4 L 28 10 L 40 4 L 52 10 L 64 4 L 76 10 L 88 4 L 100 10"
          fill="none"
          stroke="#000"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {!prefersReduced && (
          <circle r="3" fill={ripple ? "#F43F5E" : "#FEF3C7"} stroke="#000" strokeWidth="1.4">
            <animateMotion
              dur={ripple ? "1.2s" : "2.6s"}
              repeatCount="indefinite"
              path="M 4 10 L 16 4 L 28 10 L 40 4 L 52 10 L 64 4 L 76 10 L 88 4 L 100 10"
            />
          </circle>
        )}
      </motion.svg>
    </button>
  );
}
