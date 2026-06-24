import { AnimatePresence, motion } from "framer-motion";

export function Preloader({ done }) {
  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          className="preloader"
          exit={{ opacity: 0, scale: 1.04, filter: "blur(18px)" }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="liquid-orb"
            animate={{
              borderRadius: ["42% 58% 62% 38%", "64% 36% 44% 56%", "42% 58% 62% 38%"],
              rotate: [0, 14, 0],
              scale: [1, 1.08, 1],
            }}
            transition={{ duration: 1.6, repeat: Infinity, type: "spring", stiffness: 90 }}
          />
          <p>Composing liquid glass</p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
