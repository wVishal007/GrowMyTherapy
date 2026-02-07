"use client";
import { motion } from "framer-motion";

const ScrollReveal = ({ children }) => {
  return (
    <motion.div
      // Use 'initial' and 'whileInView' sparingly for large blocks.
      // 'transformZ(0)' or 'translateZ(0)' triggers hardware acceleration.
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ 
        once: true, 
        margin: "-50px", // Reduced margin to trigger sooner (less "waiting" lag)
        amount: 0.1      // Triggers as soon as 10% is visible
      }}
      transition={{ 
        duration: 0.7,   // Slightly faster duration feels more responsive
        ease: "easeOut", // Standard easeOut is often smoother than complex beziers for large blocks
      }}
      style={{ willChange: "transform, opacity" }} // Hints browser to optimize this element
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;