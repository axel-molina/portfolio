"use client";

import { motion } from "motion/react";
import { BrainCircuit, Cloud, Database, Monitor, ShieldCheck, Users } from "lucide-react";
import { useI18n } from "@/components/i18n";
import { useHoverLift, useReveal } from "@/lib/use-reveal";

const icons = {
  frontend: Monitor,
  backend: Database,
  cloud: Cloud,
  quality: ShieldCheck,
  ai: BrainCircuit,
  methods: Users,
};

export function Skills() {
  const { dict } = useI18n();
  const reveal = useReveal();
  const lift = useHoverLift(-5);

  return (
    <section id="skills">
      <div className="container">
        <motion.div className="sec-head" {...reveal()}>
          <div>
            <span className="eyebrow">
              <i />
              {dict.ui.skills.eyebrow}
            </span>
            <h2 className="sec-title">
              {dict.ui.skills.titleBefore}
              <span className="hl">{dict.ui.skills.titleHighlight}</span>
              {dict.ui.skills.titleAfter}
            </h2>
            <p className="sec-sub">{dict.ui.skills.sub}</p>
          </div>
        </motion.div>
        <div className="skills-grid">
          {dict.skillGroups.map((group, index) => {
            const Icon = icons[group.key];
            return (
              <motion.div
                key={group.key}
                className="skill-card"
                {...reveal((index % 3) * 60)}
                whileHover={lift}
              >
                <div className="head">
                  <span className="ic">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{group.title}</h3>
                </div>
                <div className="chips">
                  {group.items.map((item) => (
                    <span className="chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
