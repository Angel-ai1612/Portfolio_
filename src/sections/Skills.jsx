import { motion } from "framer-motion";
import { skills } from "../data/portfolio";
import { GlassCard } from "../components/GlassCard";
import { SectionHeader } from "../components/SectionHeader";

export function Skills() {
  return (
    <section className="section-shell" id="skills">
      <SectionHeader
        eyebrow="Capability stack"
        title="Balanced engineering across interface, backend, and AI."
        body="Each skill is tuned for shipping intelligent products, not just isolated demos."
      />
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <GlassCard key={skill.label} className={`skill-card tint-${skill.tint}`} delay={index * 0.08}>
            <div className="skill-meter" style={{ "--value": `${skill.value}%` }}>
              <motion.div
                className="liquid-fill"
                initial={{ height: "18%" }}
                whileInView={{ height: `${skill.value}%` }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ type: "spring", stiffness: 80, damping: 16, delay: index * 0.12 }}
              />
              <span>{skill.value}</span>
            </div>
            <h3>{skill.label}</h3>
            <p>{skill.detail}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
