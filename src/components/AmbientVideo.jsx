import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function AmbientVideo({ className = "", variant = "hero", src, parallax = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "180px" });

  return (
    <motion.div
      ref={ref}
      className={`ambient-video ambient-${variant} ${className}`}
      aria-hidden="true"
      style={{ y: parallax }}
    >
      {src && inView ? (
        <video className="ambient-video-media" autoPlay muted loop playsInline preload="metadata">
          <source src={src} type="video/mp4" />
        </video>
      ) : null}
      <div className="ambient-video-fallback" />
      <div className="video-caustics" />
    </motion.div>
  );
}
