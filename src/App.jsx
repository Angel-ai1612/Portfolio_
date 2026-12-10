import { Contact } from "./sections/Contact";
import { Experience } from "./sections/Experience";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#portfolio-name">Skip to content</a>
      <Hero />
      <main>
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
