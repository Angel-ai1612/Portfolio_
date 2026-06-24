import { motion, useMotionValue, useSpring } from "framer-motion";

const spring = { stiffness: 360, damping: 22, mass: 0.55 };

export function MagneticButton({ children, href, icon: Icon, variant = "primary" }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  function handleMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      className={`magnetic-button ${variant}`}
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noreferrer" : undefined}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.94 }}
      transition={spring}
    >
      {Icon ? <Icon size={18} strokeWidth={2.2} /> : null}
      <span>{children}</span>
    </motion.a>
  );
}
