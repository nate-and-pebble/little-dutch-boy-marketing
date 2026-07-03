"use client";

import { motion } from "framer-motion";

/** Soft fade-and-rise transition on every route change. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.625, 0.05, 0, 1] }}
    >
      {children}
    </motion.div>
  );
}
