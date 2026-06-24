import { motion } from "framer-motion";

export function SectionHeader({ eyebrow, title, body }) {
  return (
    <motion.div
      className="section-header"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", stiffness: 130, damping: 18 }}
    >
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {body ? <p>{body}</p> : null}
    </motion.div>
  );
}
