import { useRef, useState } from "react";
import { ArrowDown, Github, Menu, X } from "lucide-react";
import { profile } from "../data/portfolio";
import { ActionLink } from "../components/ActionLink";

export function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  function handleNavKeyDown(event) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <section className="hero section-shell" id="home" aria-labelledby="portfolio-name">
      <nav className="top-nav" aria-label="Primary navigation" onKeyDown={handleNavKeyDown}>
        <a href="#home" className="brand-mark" aria-label={profile.name} onClick={() => setMenuOpen(false)}>
          <span className="registration-mark" aria-hidden="true" />
          {profile.initials}
        </a>
        <button
          ref={menuButton}
          className="menu-toggle icon-link"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <div className="nav-links" id="portfolio-navigation" data-open={menuOpen}>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
      </nav>

      <div className="hero-copy">
        <h1 id="portfolio-name">{profile.name}</h1>
        <p className="title-line">{profile.title}</p>
        <p className="hero-bio">{profile.bio}</p>
        <div className="hero-actions">
          <ActionLink href="#projects" icon={ArrowDown}>View projects</ActionLink>
          <ActionLink href={profile.github} icon={Github} variant="secondary">GitHub</ActionLink>
        </div>
      </div>
    </section>
  );
}
