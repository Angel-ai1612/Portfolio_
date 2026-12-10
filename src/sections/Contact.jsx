import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolio";
import { ActionLink } from "../components/ActionLink";
import { SectionHeader } from "../components/SectionHeader";

export function Contact() {
  return (
    <section className="section-shell content-section" id="contact">
      <SectionHeader title="Contact" />
      <div className="contact-content">
        <p>I’m looking for software engineering roles where I can work on web applications, backend systems, or applied machine learning.</p>
        <div className="contact-actions">
          <ActionLink href={`mailto:${profile.email}`} icon={Mail}>Email</ActionLink>
          <ActionLink href={profile.linkedin} icon={Linkedin} variant="secondary">LinkedIn</ActionLink>
          <ActionLink href={profile.github} icon={Github} variant="secondary">GitHub</ActionLink>
        </div>
      </div>
    </section>
  );
}
