import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const cursorSpring = { stiffness: 220, damping: 24, mass: 0.9 };

export function CustomCursor() {
  const x = useMotionValue(-80);
  const y = useMotionValue(-80);
  const scale = useMotionValue(1);
  const springX = useSpring(x, cursorSpring);
  const springY = useSpring(y, cursorSpring);
  const springScale = useSpring(scale, { stiffness: 360, damping: 18, mass: 0.45 });
  const [trail, setTrail] = useState([]);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canUseCursor =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(canUseCursor);
    if (!canUseCursor) return undefined;

    let lastTrail = 0;
    function handleMove(event) {
      x.set(event.clientX - 15);
      y.set(event.clientY - 15);
      const target = event.target.closest("a, button, [role='button']");
      scale.set(target ? 1.75 : 1);

      const now = performance.now();
      if (now - lastTrail > 46) {
        lastTrail = now;
        const dot = { id: now, x: event.clientX, y: event.clientY };
        setTrail((items) => [...items.slice(-9), dot]);
        window.setTimeout(() => {
          setTrail((items) => items.filter((item) => item.id !== dot.id));
        }, 520);
      }
    }

    function handleDown() {
      scale.set(0.72);
    }

    function handleUp() {
      scale.set(1);
    }

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [scale, x, y]);

  if (!enabled) return null;

  return (
    <div className="cursor-system" aria-hidden="true">
      {trail.map((dot) => (
        <motion.span
          className="cursor-trail"
          key={dot.id}
          initial={{ opacity: 0.42, scale: 1, x: dot.x - 4, y: dot.y - 4 }}
          animate={{ opacity: 0, scale: 0.2, x: dot.x - 4, y: dot.y - 18 }}
          transition={{ duration: 0.52, ease: "easeOut" }}
        />
      ))}
      <motion.span className="mass-cursor" style={{ x: springX, y: springY, scale: springScale }} />
    </div>
  );
}
