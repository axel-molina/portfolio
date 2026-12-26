"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useI18n } from "@/components/i18n";
import { useReveal } from "@/lib/use-reveal";

export function Experience() {
  const { dict } = useI18n();
  const timelineRef = useRef<HTMLDivElement>(null);
  const reveal = useReveal();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 70%"],
  });
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experiencia">
      <div className="container">
        <motion.div className="sec-head" {...reveal()}>
          <div>
            <span className="eyebrow">
              <i />
              {dict.ui.experience.eyebrow}
            </span>
            <h2 className="sec-title">
              {dict.ui.experience.titleBefore}
              <span className="hl">{dict.ui.experience.titleHighlight}</span>
              {dict.ui.experience.titleAfter}
            </h2>
          </div>
        </motion.div>
        <div className="timeline" id="timeline" ref={timelineRef}>
          <motion.span
            className="progress"
            aria-hidden="true"
            style={{ height: progressHeight }}
          />
          {dict.experience.map((job, index) => (
            <motion.div
              key={job.id}
              className={`tl-item${job.current ? " current" : ""}`}
              {...reveal((index % 2) * 60)}
            >
              <div className="tl-top">
                <h3>{job.company}</h3>
                <span className="tl-role">{job.role}</span>
                <span className="tl-period">{job.period}</span>
                {job.current ? <span className="badge-now">{dict.ui.experience.now}</span> : null}
              </div>
              <ul>
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
