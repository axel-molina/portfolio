"use client";

import { useReducedMotion } from "motion/react";
import { EASE_OUT, VIEWPORT_ONCE } from "@/lib/motion";

export function useReveal() {
  const reduce = useReducedMotion();

  return function reveal(delay = 0, y = 26) {
    return {
      initial: reduce ? false : { y },
      whileInView: reduce ? undefined : { y: 0 },
      viewport: VIEWPORT_ONCE,
      transition: { duration: 0.7, delay: delay / 1000, ease: EASE_OUT },
    };
  };
}

export function useHoverLift(y = -5) {
  const reduce = useReducedMotion();
  if (reduce) return undefined;
  return { y, transition: { duration: 0.25, ease: EASE_OUT } };
}
