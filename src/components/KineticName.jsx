import { motion } from "framer-motion";

const letterSpring = {
  type: "spring",
  stiffness: 420,
  damping: 18,
  mass: 0.85,
};

export function KineticName({ text }) {
  return (
    <h1 className="kinetic-name" aria-label={text}>
      {text.split("").map((letter, index) => (
        <motion.span
          aria-hidden="true"
          className={letter === " " ? "letter-space" : ""}
          key={`${letter}-${index}`}
          initial={{ opacity: 0, y: -76, rotateX: -42, scaleY: 1.18 }}
          animate={{ opacity: 1, y: 0, rotateX: 0, scaleY: 1 }}
          transition={{ ...letterSpring, delay: 0.04 * index }}
        >
          {letter === " " ? "\u00a0" : letter}
        </motion.span>
      ))}
    </h1>
  );
}
