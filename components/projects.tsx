"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { GithubMark } from "@/components/brand-icons";
import { useI18n } from "@/components/i18n";
import { useHoverLift, useReveal } from "@/lib/use-reveal";

export function Projects() {
  const { dict } = useI18n();
  const reveal = useReveal();
  const lift = useHoverLift(-6);

  return (
    <section id="proyectos">
      <div className="container">
        <motion.div className="sec-head" {...reveal()}>
          <div>
            <span className="eyebrow">
              <i />
              {dict.ui.projects.eyebrow}
            </span>
            <h2 className="sec-title">
              {dict.ui.projects.titleBefore}
              <span className="hl">{dict.ui.projects.titleHighlight}</span>
              {dict.ui.projects.titleAfter}
            </h2>
            <p className="sec-sub">{dict.ui.projects.sub}</p>
          </div>
        </motion.div>
        <div className="projects-grid">
          {dict.projects.map((project, index) => (
            <motion.article
              key={project.slug}
              className="project"
              {...reveal((index % 2) * 80)}
              whileHover={lift}
            >
              {project.featured ? <span className="featured">{dict.ui.projects.featured}</span> : null}
              <div className="cover">
                <Image
                  src={project.cover.src}
                  alt={project.cover.alt}
                  fill
                  sizes="(max-width: 960px) 100vw, 560px"
                />
              </div>
              <div className="body">
                <div className="cats">
                  {project.categories.map((category) => (
                    <span className="cat" key={category}>
                      {category}
                    </span>
                  ))}
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="tech">
                  {project.tech.map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="links">
                  {project.links.map((link) => (
                    <a
                      className="plink"
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.kind === "repo" ? (
                        <GithubMark />
                      ) : (
                        <ExternalLink aria-hidden="true" />
                      )}
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
