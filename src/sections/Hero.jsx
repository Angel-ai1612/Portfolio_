import { ArrowDown, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "../data/portfolio";
import { AmbientVideo } from "../components/AmbientVideo";
import { KineticName } from "../components/KineticName";
import { MagneticButton } from "../components/MagneticButton";

export function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <AmbientVideo variant="hero" className="hero-video" parallax={-18} />
      <nav className="top-nav glass-strip" aria-label="Primary navigation">
        <a href="#home" className="brand-mark">
          <span>{profile.initials}</span>
        </a>
        <div className="nav-links">
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <div className="hero-grid">
        <motion.div
          className="hero-copy glass-card hero-panel"
          initial={{ opacity: 0, y: 52 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 95, damping: 18, delay: 0.2 }}
        >
          <span className="eyebrow">
            <Sparkles size={16} /> AI systems with product-grade polish
          </span>
          <KineticName text={profile.name} />
          <p className="title-line">{profile.title}</p>
          <p className="hero-bio">{profile.bio}</p>
          <div className="hero-actions">
            <MagneticButton href="#projects" icon={ArrowDown}>
              View Work
            </MagneticButton>
            <MagneticButton href={profile.github} icon={Github} variant="ghost">
              GitHub
            </MagneticButton>
          </div>
        </motion.div>

        <motion.div
          className="avatar-stage"
          initial={{ opacity: 0, scale: 0.86, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 110, damping: 16, delay: 0.35 }}
        >
          <div className="avatar-glass">
            <div className="avatar-core">{profile.initials}</div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
          </div>
        </motion.div>
      </div>

      <div className="social-dock glass-strip" aria-label="Social links">
        <a href={`mailto:${profile.email}`} aria-label="Email Mohammed Abdul Rahman">
          <Mail size={18} />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <Linkedin size={18} />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={18} />
        </a>
      </div>
    </section>
  );
}
