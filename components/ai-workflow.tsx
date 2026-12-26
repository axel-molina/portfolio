"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Bot, Cable, Gauge, Puzzle, Sparkles, Workflow } from "lucide-react";
import { useI18n } from "@/components/i18n";
import type { AiCapability, WorkflowStage as WorkflowStageData } from "@/lib/i18n/types";
import { useHoverLift, useReveal } from "@/lib/use-reveal";

const capabilityIcons: Record<AiCapability["key"], typeof Puzzle> = {
  skills: Puzzle,
  mcp: Cable,
  orchestration: Workflow,
  ides: Bot,
  resources: Sparkles,
  automation: Gauge,
};

function WorkflowStage({ stage }: { stage: WorkflowStageData }) {
  const { dict } = useI18n();
  const reveal = useReveal();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.45 });

  return (
    <motion.div {...reveal()}>
      <div ref={ref} className={`wf-stage${inView ? " lit" : ""}`}>
        <span className="wf-num">{stage.number}</span>
        <div>
          <h3>
            {stage.label}
            {stage.verified ? <span className="wf-verified">{dict.ui.aiVerified}</span> : null}
          </h3>
          <p>{stage.purpose}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function AiWorkflow() {
  const { dict } = useI18n();
  const reveal = useReveal();
  const lift = useHoverLift(-4);

  return (
    <section id="ia">
      <div className="container">
        <div className="ia-wrap">
          <motion.div className="ia-sticky" {...reveal()}>
            <span className="eyebrow">
              <i />
              {dict.aiWorkflow.eyebrow}
            </span>
            <h2 className="sec-title">
              {dict.aiWorkflow.titleBefore}
              <span className="hl">{dict.aiWorkflow.titleHighlight}</span>
              {dict.aiWorkflow.titleAfter}
            </h2>
            <p className="sec-sub">{dict.aiWorkflow.subtitle}</p>
            <div className="ia-tools">
              {dict.aiWorkflow.tools.map((tool) => (
                <span className="tag" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
            <div className="ia-tools ia-tools-hot">
              {dict.aiWorkflow.capabilityTags.map((tag) => (
                <span className="tag tag-hot" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <Image
              className="avatar-prog"
              src={dict.aiWorkflow.avatar.src}
              alt={dict.aiWorkflow.avatar.alt}
              width={1000}
              height={1696}
              sizes="300px"
              loading="lazy"
            />
          </motion.div>
          <div>
            <div className="workflow" id="workflow">
              {dict.aiWorkflow.stages.map((stage) => (
                <WorkflowStage key={stage.number} stage={stage} />
              ))}
            </div>
            <motion.div className="ia-case" {...reveal()}>
              <b>{dict.aiWorkflow.caseTitle}</b>
              <p>{dict.aiWorkflow.caseBody}</p>
            </motion.div>
          </div>
        </div>

        <motion.div className="ia-capabilities" {...reveal()}>
          <div className="cap-head">
            <span className="eyebrow">
              <i />
              {dict.aiWorkflow.capabilitiesEyebrow}
            </span>
            <h2 className="cap-title">
              {dict.aiWorkflow.capabilitiesTitleBefore}
              <span className="hl">{dict.aiWorkflow.capabilitiesTitleHighlight}</span>
              {dict.aiWorkflow.capabilitiesTitleAfter}
            </h2>
            <p className="cap-sub">{dict.aiWorkflow.capabilitiesSubtitle}</p>
          </div>
          <div className="cap-grid">
            {dict.aiCapabilities.map((capability, index) => {
              const Icon = capabilityIcons[capability.key];
              return (
                <motion.article
                  key={capability.key}
                  className={`cap-card${capability.featured ? " cap-card--featured" : ""}`}
                  {...reveal((index % 3) * 60)}
                  whileHover={lift}
                >
                  <span className="ic">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>
                    {capability.title}
                    {capability.badge ? (
                      <span className="cap-badge">{capability.badge}</span>
                    ) : null}
                  </h3>
                  <p>{capability.description}</p>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
