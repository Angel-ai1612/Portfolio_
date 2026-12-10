import { ChevronDown, ExternalLink, Github } from "lucide-react";
import { projects } from "../data/portfolio";
import { ActionLink } from "../components/ActionLink";
import { SectionHeader } from "../components/SectionHeader";

export function Projects() {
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
            <header className="project-heading">
              <h3>{project.name}</h3>
              <p className="project-signal">{project.signal}</p>
            </header>

            <div className="project-body">
              <p>{project.summary}</p>
              {project.status && <p className="project-status">{project.status}</p>}
              <ul className="tech-list" aria-label="Technologies" role="list">
                {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
              <div className="project-actions">
                <ActionLink href={project.github} icon={Github} variant="text" label={`Source code for ${project.name}`}>
                  Source code
                </ActionLink>
                {project.live && (
                  <ActionLink href={project.live} icon={ExternalLink} variant="text" label={`Live demo of ${project.name}`}>
                    Live demo
                  </ActionLink>
                )}
              </div>
              {project.highlights && (
                <details className="project-details">
                  <summary aria-label={`Engineering details for ${project.name}`}>
                    Engineering details <ChevronDown aria-hidden="true" />
                  </summary>
                  <ul>
                    {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </details>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
