import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const cardSpring = { stiffness: 220, damping: 24, mass: 0.7 };

export function GlassCard({ children, className = "", delay = 0, ...props }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), cardSpring);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), cardSpring);

  function handlePointerMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.div
      className={`glass-card ${className}`}
      style={{ rotateX, rotateY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0, y: 42, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ type: "spring", stiffness: 120, damping: 20, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
