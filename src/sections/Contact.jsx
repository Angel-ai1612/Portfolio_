import { Github, Linkedin, Mail, Send } from "lucide-react";
import { profile } from "../data/portfolio";
import { AmbientVideo } from "../components/AmbientVideo";
import { GlassCard } from "../components/GlassCard";
import { MagneticButton } from "../components/MagneticButton";

export function Contact() {
  return (
    <section className="section-shell contact-section" id="contact">
      <AmbientVideo variant="contact" className="contact-video" />
      <GlassCard className="contact-card">
        <span className="eyebrow">
          <Send size={16} /> Recruiter-ready
        </span>
        <h2>Let’s build the next intelligent product experience.</h2>
        <p>
          Open to AI/ML engineering, AI product development, and full-stack product work where craft,
          performance, and useful intelligence matter.
        </p>
        <div className="contact-actions">
          <MagneticButton href={`mailto:${profile.email}`} icon={Mail}>
            Email
          </MagneticButton>
          <MagneticButton href={profile.linkedin} icon={Linkedin} variant="ghost">
            LinkedIn
          </MagneticButton>
          <MagneticButton href={profile.github} icon={Github} variant="ghost">
            GitHub
          </MagneticButton>
        </div>
      </GlassCard>
    </section>
  );
}
