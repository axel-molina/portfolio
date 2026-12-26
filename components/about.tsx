"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { Award, Calendar, Code2, MapPin } from "lucide-react";
import { useI18n } from "@/components/i18n";
import { EASE_OUT } from "@/lib/motion";
import { useHoverLift, useReveal } from "@/lib/use-reveal";

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: EASE_OUT,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return <span ref={ref}>{display}</span>;
}

export function About() {
  const { dict } = useI18n();
  const reveal = useReveal();
  const lift = useHoverLift(-4);

  const stats: { Icon: typeof Calendar; label: string; value: ReactNode; compact?: boolean }[] = [
    {
      Icon: Calendar,
      label: dict.about.stats.experience,
      value: (
        <>
          <CountUp value={5} />
          {dict.about.stats.yearsSuffix}
        </>
      ),
    },
    { Icon: Code2, label: dict.about.stats.projects, value: <CountUp value={5} /> },
    { Icon: Award, label: dict.about.stats.certifications, value: <CountUp value={2} /> },
    { Icon: MapPin, label: dict.about.stats.basedIn, value: dict.about.stats.location, compact: true },
  ];

  return (
    <section id="sobre-mi" style={{ paddingTop: 0 }}>
      <div className="container">
        <motion.div className="about-panel" {...reveal()}>
          <div className="about-copy">
            <span className="eyebrow">
              <i />
              {dict.about.eyebrow}
            </span>
            <h2>
              {dict.about.titleBefore}
              <span className="hl">{dict.about.titleHighlight}</span>
              {dict.about.titleAfter}
            </h2>
            <p>{dict.about.body}</p>
            <div className="about-tags">
              {dict.about.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="stats">
            {stats.map(({ Icon, label, value, compact }, index) => (
              <motion.div
                className="stat"
                key={label}
                {...reveal(index * 60)}
                whileHover={lift}
              >
                <span className="ic">
                  <Icon aria-hidden="true" />
                </span>
                <div className="lbl">{label}</div>
                <div className={`val${compact ? " compact" : ""}`}>{value}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
