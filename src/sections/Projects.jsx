import { useEffect, useRef, useState } from "react";
import { ChevronRight, ExternalLink, Github, X } from "lucide-react";
import { projects } from "../data/portfolio";
import { ActionLink } from "../components/ActionLink";
import { SectionHeader } from "../components/SectionHeader";

function ProjectMeta({ project }) {
  return (
    <>
      {project.status && <p className="project-status">{project.status}</p>}
      <ul className="tech-list" aria-label="Technologies">
        {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
      </ul>
    </>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="project-actions">
      <ActionLink href={project.github} icon={Github} variant="secondary">Code</ActionLink>
      {project.live && <ActionLink href={project.live} icon={ExternalLink} variant="secondary">Live</ActionLink>}
    </div>
  );
}

export function Projects() {
  const [activeProject, setActiveProject] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (activeProject && !dialog.current.open) dialog.current.showModal();
  }, [activeProject]);

  function openProject(project, event) {
    trigger.current = event.currentTarget;
    setActiveProject(project);
  }

  function handleClose() {
    setActiveProject(null);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <section className="section-shell content-section" id="projects">
      <SectionHeader title="Projects" />
      <div className="project-list">
        {projects.map((project, index) => (
          <article
            className="project-entry"
            id={index === 0 ? "project-reguscan" : undefined}
            key={project.name}
          >
            <div className="project-heading">
              <h3>
                <button className="project-open" type="button" onClick={(event) => openProject(project, event)} aria-haspopup="dialog">
                  {project.name}
                  <ChevronRight aria-hidden="true" />
                </button>
              </h3>
              <p className="project-signal">{project.signal}</p>
            </div>
            <div className="project-body">
              <p>{project.summary}</p>
              <ProjectMeta project={project} />
              <ProjectLinks project={project} />
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        onClose={handleClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {activeProject && (
          <article className="project-dialog-content">
            <button type="button" className="modal-close icon-link" aria-label="Close project details" onClick={() => dialog.current.close()}>
              <X aria-hidden="true" />
            </button>
            <p className="project-signal">{activeProject.signal}</p>
            <h3 id="project-dialog-title">{activeProject.name}</h3>
            <p>{activeProject.summary}</p>
            {activeProject.highlights && (
              <ul className="project-highlights">
                {activeProject.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            )}
            <ProjectMeta project={activeProject} />
            <ProjectLinks project={activeProject} />
          </article>
        )}
      </dialog>
    </section>
  );
}
