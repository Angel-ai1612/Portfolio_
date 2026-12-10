import { experience } from "../data/portfolio";
import { SectionHeader } from "../components/SectionHeader";

export function Experience() {
  return (
    <section className="section-shell content-section" id="experience">
      <SectionHeader title="Experience" />
      <ol className="timeline" role="list">
        {experience.map((item) => (
          <li key={item.role} className="timeline-entry">
            <div>
              <h3>{item.role}</h3>
              <p>{item.body}</p>
            </div>
            <p className="timeline-meta">{item.meta}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
