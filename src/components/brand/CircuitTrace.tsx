"use client";

import { motion, useReducedMotion } from "motion/react";

const traces = [
  {
    d: "M620 82H372L314 140H168L168 258H64",
    stroke: "#d7263d",
    delay: 0.35,
  },
  {
    d: "M620 142H410L356 194V330H126",
    stroke: "#f5c518",
    delay: 0.55,
  },
  {
    d: "M620 202H452L400 252V382H208L164 424",
    stroke: "#2f5bea",
    delay: 0.75,
  },
];

export function CircuitTrace({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 640 500"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      {traces.map((trace) => (
        <g key={trace.stroke}>
          <motion.path
            d={trace.d}
            stroke={trace.stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.85 }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    pathLength: { duration: 2.1, delay: trace.delay, ease: "easeInOut" },
                    opacity: { duration: 0.6, delay: trace.delay },
                  }
            }
          />
          <circle cx="620" cy={trace.stroke === "#d7263d" ? 82 : trace.stroke === "#f5c518" ? 142 : 202} r="3" fill={trace.stroke} opacity="0.9" />
        </g>
      ))}
    </svg>
  );
}
