import { Activity } from "lucide-react";
import { experience } from "../data/portfolio";
import { GlassCard } from "../components/GlassCard";
import { SectionHeader } from "../components/SectionHeader";

export function Experience() {
  return (
    <section className="section-shell" id="experience">
      <SectionHeader
        eyebrow="Signals"
        title="Growing through AI programs, prompt systems, and open source."
        body="A compact timeline for recruiters who need context quickly."
      />
      <div className="timeline">
        {experience.map((item, index) => (
          <GlassCard key={item.role} className="timeline-card" delay={index * 0.09}>
            <div className="timeline-icon">
              <Activity size={18} />
            </div>
            <div>
              <span>{item.meta}</span>
              <h3>{item.role}</h3>
              <p>{item.body}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
