"use client";

import Image from "next/image";
import { useRef, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, Code2, Download, Hand, Lightbulb, Sparkles } from "lucide-react";
import { useI18n } from "@/components/i18n";
import { useReveal } from "@/lib/use-reveal";

const roleIcons = [Code2, Sparkles, Lightbulb];

export function Hero() {
  const { dict } = useI18n();
  const reduce = useReducedMotion();
  const reveal = useReveal();
  const spotlightRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 120,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [4, -4]), {
    stiffness: 120,
    damping: 18,
  });

  function handlePointerMove(event: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  function handleSpotlight(event: MouseEvent<HTMLElement>) {
    const el = spotlightRef.current;
    if (!el || reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    el.style.setProperty("--sx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--sy", `${event.clientY - rect.top}px`);
  }

  return (
    <section className="hero" id="inicio" onMouseMove={handleSpotlight}>
      <div className="hero-spotlight" ref={spotlightRef} aria-hidden="true" />
      <div className="container">
        <div className="hero-copy">
          <motion.span className="hero-greet" {...reveal(0)}>
            <Hand aria-hidden="true" />
            {dict.ui.hero.greet}
          </motion.span>
          <motion.h1 {...reveal(80)}>
            {dict.ui.hero.titleBefore}
            <span className="hl">{dict.ui.hero.titleHighlight}</span>
            {dict.ui.hero.titleAfter}
          </motion.h1>
          <motion.p className="hero-sub" {...reveal(160)}>
            {dict.profile.summary}
          </motion.p>
          <motion.div className="hero-actions" {...reveal(240)}>
            <a className="btn btn-primary" href="#proyectos">
              {dict.ui.hero.ctaProjects}
              <ArrowRight aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href={dict.profile.cv} download>
              {dict.ui.hero.ctaCv}
              <Download aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-stage"
          {...reveal(200)}
          style={{
            rotateX: reduce ? 0 : rotateX,
            rotateY: reduce ? 0 : rotateY,
            transformPerspective: 1100,
          }}
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
        >
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-orbit" aria-hidden="true">
            <svg viewBox="0 0 560 560" fill="none">
              <circle
                cx="280"
                cy="280"
                r="250"
                stroke="#543226"
                strokeWidth="1"
                strokeDasharray="3 7"
              />
              <circle
                cx="280"
                cy="280"
                r="180"
                stroke="#3a241c"
                strokeWidth="1"
                strokeDasharray="2 6"
              />
              <path
                d="M30 280h60M470 280h60M280 30v60M280 470v60"
                stroke="#543226"
                strokeWidth="1"
                strokeDasharray="2 5"
              />
              <circle cx="30" cy="280" r="4" fill="#ff8a3c" />
              <circle cx="530" cy="280" r="4" fill="#ff4d2e" />
              <circle cx="280" cy="30" r="4" fill="#ffb347" />
              <circle cx="280" cy="530" r="4" fill="#ff8a3c" />
              <circle cx="105" cy="105" r="3" fill="#ff4d2e" />
              <circle cx="455" cy="455" r="3" fill="#ffb347" />
            </svg>
          </div>
          <Image
            className="hero-avatar"
            src={dict.heroAvatar.src}
            alt={dict.heroAvatar.alt}
            width={dict.heroAvatar.width}
            height={dict.heroAvatar.height}
            preload
            fetchPriority="high"
            sizes="(max-width: 960px) 56vw, 320px"
          />
          <div className="role-cards">
            {dict.ui.hero.roles.map((role, index) => {
              const Icon = roleIcons[index];
              return (
                <div className="role-card" key={role[0]}>
                  <span className="ic">
                    <Icon aria-hidden="true" />
                  </span>
                  <b>
                    {role[0]}
                    <br />
                    {role[1]}
                  </b>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
      <div className="scroll-hint" aria-hidden="true">
        <span className="mouse" />
        {dict.ui.hero.scroll}
      </div>
    </section>
  );
}
