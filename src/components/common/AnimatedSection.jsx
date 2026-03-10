import { motion } from "framer-motion";

export default function AnimatedSection({ children, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.25), ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
