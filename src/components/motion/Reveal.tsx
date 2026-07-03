"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.625, 0.05, 0, 1] as const;

/**
 * Word-by-word text reveal — each word slides up out of an overflow-hidden clip.
 * The in-view trigger lives on the (unclipped) container: observing the clipped
 * words themselves never fires for narrow words.
 */
export function TextReveal({
  children,
  className = "",
  delay = 0,
  stagger = 0.06,
  once = true,
}: {
  children: string;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}) {
  const reduced = useReducedMotion();
  const words = children.split(" ");
  return (
    <motion.span
      className={className}
      aria-label={children}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-8% 0px" }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
          <motion.span
            className="inline-block will-change-transform"
            variants={
              reduced
                ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
                : {
                    hidden: { y: "115%", rotate: 4 },
                    show: { y: 0, rotate: 0, transition: { duration: 0.9, ease: EASE } },
                  }
            }
            aria-hidden
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}{" "}
    </motion.span>
  );
}

/** Fade + rise on scroll into view. */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  y = 36,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Staggered children container. */
export function Stagger({
  children,
  className = "",
  stagger = 0.1,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-10% 0px" }}
      variants={{ show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  y = 40,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}
