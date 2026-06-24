import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { projects } from "../data/portfolio";
import { AmbientVideo } from "../components/AmbientVideo";
import { GlassCard } from "../components/GlassCard";
import { SectionHeader } from "../components/SectionHeader";
import { MagneticButton } from "../components/MagneticButton";

export function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section className="section-shell projects-section" id="projects">
      <AmbientVideo variant="projects" className="projects-video" />
      <SectionHeader
        eyebrow="Selected work"
        title="AI-forward projects with practical product constraints."
        body="Hover for motion, click a card for a glass-expanded project view."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <GlassCard
            key={project.name}
            className="project-card"
            delay={index * 0.08}
            layoutId={`project-card-${project.name}`}
            role="button"
            tabIndex={0}
            onClick={() => setActiveProject(project)}
            onKeyDown={(event) => {
              if (event.key === "Enter") setActiveProject(project);
            }}
          >
            <motion.div className={`project-preview bg-gradient-to-br ${project.gradient}`} layoutId={`project-preview-${project.name}`}>
              <div className="project-motion-loop" />
              <div className="preview-window">
                <span />
                <span />
                <span />
              </div>
              <strong>{project.signal}</strong>
            </motion.div>
            <div className="project-body">
              <h3>{project.name}</h3>
              {project.status ? <p className="project-status">{project.status}</p> : null}
              <p>{project.summary}</p>
              <div className="tech-cloud">
                {project.tech.map((tech, techIndex) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 240, damping: 18, delay: techIndex * 0.045 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
              <div className="project-actions" onClick={(event) => event.stopPropagation()}>
                <MagneticButton href={project.github} icon={Github} variant="ghost">
                  Code
                </MagneticButton>
                {project.live ? (
                  <MagneticButton href={project.live} icon={ExternalLink} variant="primary">
                    Live
                  </MagneticButton>
                ) : null}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
      <AnimatePresence>
        {activeProject ? (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.article
              className="project-modal glass-card"
              layoutId={`project-card-${activeProject.name}`}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="modal-close" type="button" onClick={() => setActiveProject(null)} aria-label="Close project details">
                <X size={20} />
              </button>
              <motion.div
                className={`project-preview modal-preview bg-gradient-to-br ${activeProject.gradient}`}
                layoutId={`project-preview-${activeProject.name}`}
              >
                <div className="project-motion-loop" />
                <strong>{activeProject.signal}</strong>
              </motion.div>
              <h3>{activeProject.name}</h3>
              <p>{activeProject.summary}</p>
              {activeProject.status ? <p className="project-status">{activeProject.status}</p> : null}
              {activeProject.highlights ? (
                <ul className="project-highlights">
                  {activeProject.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              ) : null}
              <div className="tech-cloud">
                {activeProject.tech.map((tech, techIndex) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: techIndex * 0.055 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
              <div className="project-actions">
                <MagneticButton href={activeProject.github} icon={Github} variant="ghost">
                  Code
                </MagneticButton>
                {activeProject.live ? (
                  <MagneticButton href={activeProject.live} icon={ExternalLink} variant="primary">
                    Live
                  </MagneticButton>
                ) : null}
              </div>
            </motion.article>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
