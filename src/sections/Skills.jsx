import { skills } from "../data/portfolio";
import { SectionHeader } from "../components/SectionHeader";

export function Skills() {
  return (
    <section className="section-shell content-section" id="skills">
      <SectionHeader title="Technical skills" />
      <ul className="skills-grid" role="list">
        {skills.map((skill) => (
          <li key={skill.label} className="skill-card">
            <h3>{skill.label}</h3>
            <p>{skill.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
