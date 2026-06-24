import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomCursor } from "./components/CustomCursor";
import { LiquidDivider } from "./components/LiquidDivider";
import { Contact } from "./sections/Contact";
import { Experience } from "./sections/Experience";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";
import { Preloader } from "./components/Preloader";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaded, setLoaded] = useState(() => import.meta.env.DEV);

  useEffect(() => {
    if (import.meta.env.DEV) return undefined;
    const timer = window.setTimeout(() => setLoaded(true), 950);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
    });

    let rafId = 0;
    let active = true;

    function raf(time) {
      if (!active) return;
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);
    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".section-shell").forEach((section) => {
        gsap.fromTo(
          section,
          { y: 28, opacity: 0.82 },
          {
            y: 0,
            opacity: 1,
            scaleY: 1,
            ease: "elastic.out(1, 0.72)",
            duration: 1.2,
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              end: "top 46%",
              scrub: 0.8,
            },
          }
        );
      });

      gsap.to("body", {
        backgroundColor: "#f2fbff",
        scrollTrigger: {
          trigger: "#projects",
          start: "top 70%",
          end: "bottom 30%",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Preloader done={loaded} />
      <CustomCursor />
      <div className="ambient-field" aria-hidden="true">
        <span className="particle p1" />
        <span className="particle p2" />
        <span className="particle p3" />
        <span className="particle p4" />
        <span className="wave wave-one" />
        <span className="wave wave-two" />
      </div>
      <main>
        <Hero />
        <LiquidDivider variant="cyan" />
        <Skills />
        <LiquidDivider variant="amber" />
        <Projects />
        <LiquidDivider variant="sage" />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
