"use client";

import { useId } from "react";
import { motion } from "motion/react";
import type { Transition } from "motion/react";

const transition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 18,
  stiffness: 200,
};

// Isometric cube: 3 faces (top/left/right) from a single "top vertex" point.
// dx/dy match the original grid unit so J sits flush against D's left edge.
const DX = 55.43;
const DY = 16;
const H = 32;

function cubeFaces(x: number, y: number) {
  const top = `${x},${y} ${x + DX},${y + DY} ${x},${y + 2 * DY} ${x - DX},${y + DY}`;
  const left = `${x - DX},${y + DY} ${x},${y + 2 * DY} ${x},${y + 2 * DY + H} ${x - DX},${y + DY + H}`;
  const right = `${x},${y + 2 * DY} ${x + DX},${y + DY} ${x + DX},${y + DY + H} ${x},${y + 2 * DY + H}`;
  return { top, left, right };
}

// Stem (6 cubes, straight down) + one hook cube curling left at the base
const J_CUBES = [
  cubeFaces(111.35, 0),
  cubeFaces(111.35, 32),
  cubeFaces(111.35, 64),
  cubeFaces(111.35, 96),
  cubeFaces(111.35, 128),
  cubeFaces(111.35, 160),
  cubeFaces(55.92, 176), // hook
];

export function JDMarkIsometric() {
  const id = useId();

  return (
    <motion.svg
      className="h-auto w-full touch-manipulation overflow-visible"
      viewBox="0 0 556 354"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      initial="normal"
      whileTap="pressed"
    >
      {/* J — built from isometric cubes, shaded via opacity on currentColor
          so it adapts automatically to light/dark mode */}
      <motion.g
        variants={{
          normal: { transform: "translate(0px, 0px)" },
          pressed: { transform: "translate(0px, 16px)" },
        }}
        transition={transition}
      >
        {J_CUBES.map((cube, i) => (
          <g key={`j-cube-${id}-${i}`}>
            <polygon points={cube.right} fill="currentColor" opacity="0.75" />
            <polygon points={cube.left} fill="currentColor" opacity="0.5" />
            <polygon points={cube.top} fill="currentColor" opacity="1" />
          </g>
        ))}
      </motion.g>

      {/* D — unchanged from the original mark */}
      <motion.g
        variants={{
          normal: { transform: "translate(0px, 0px)" },
          pressed: { transform: "translate(0px, 16px)" },
        }}
        transition={transition}
      >
        <path
          fill="currentColor"
          opacity="0.85"
          d="M333.05 0.58L499.33 96.58L554.76 128.58L388.48 224.58L166.78 96.58L333.05 0.58Z"
        />
        <path
          fill="currentColor"
          opacity="1"
          d="M388.48 32.58L277.63 96.58L388.48 160.58L499.33 96.58L554.76 128.58L388.48 224.58L166.78 96.58L333.05 0.58L388.48 32.58Z"
        />
      </motion.g>
    </motion.svg>
  );
}
