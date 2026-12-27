"use client";

import { motion } from "motion/react";
import { Award, BrainCircuit, GraduationCap, Sparkles, Users } from "lucide-react";
import { useI18n } from "@/components/i18n";
import { useHoverLift, useReveal } from "@/lib/use-reveal";

const icons = {
  "google-ai": Award,
  "ai-fundamentals": Sparkles,
  "ml-educacionit": BrainCircuit,
  scrum: Users,
  unq: GraduationCap,
};

export function Formation() {
  const { dict } = useI18n();
  const reveal = useReveal();
  const lift = useHoverLift(-4);

  return (
    <section id="formacion">
      <div className="container">
        <motion.div className="sec-head" {...reveal()}>
          <div>
            <span className="eyebrow">
              <i />
              {dict.ui.formation.eyebrow}
            </span>
            <h2 className="sec-title">
              {dict.ui.formation.titleBefore}
              <span className="hl">{dict.ui.formation.titleHighlight}</span>
              {dict.ui.formation.titleAfter}
            </h2>
          </div>
        </motion.div>
        <div className="form-grid">
          {dict.formationCards.map((card, index) => {
            const Icon = icons[card.key];
            return (
              <motion.div
                key={card.key}
                className="form-card"
                {...reveal((index % 3) * 60)}
                whileHover={lift}
              >
                <span className="ic">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{card.title}</h3>
                <span className="meta">{card.meta}</span>
                <p>{card.description}</p>
                {card.pending ? <span className="pending-note">{card.pending}</span> : null}
                {card.credential ? (
                  <a
                    className="credential"
                    href={card.credential.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {card.credential.label}
                  </a>
                ) : null}
              </motion.div>
            );
          })}
        </div>
        <motion.div className="langs" {...reveal()}>
          {dict.languages.map((language) => (
            <span className="lang" key={language.name}>
              <b>{language.name}</b>
              <span>{language.level}</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
