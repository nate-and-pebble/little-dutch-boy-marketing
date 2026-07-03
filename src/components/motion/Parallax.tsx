"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

/** Wraps children and drifts them vertically as the section scrolls by. */
export function Parallax({
  children,
  className = "",
  amount = 60,
}: {
  children: React.ReactNode;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={reduced ? undefined : { y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Image that reveals with a clip-wipe, then subtly drifts within its frame on
 * scroll (the classic editorial parallax crop) and zooms on group hover.
 */
export function ParallaxImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  drift = 8,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  drift?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${drift}%`, `${drift}%`]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute will-change-transform"
        style={{
          y: reduced ? undefined : y,
          inset: `-${drift + 2}% 0`,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover transition-transform duration-[1.4s] [transition-timing-function:cubic-bezier(0.625,0.05,0,1)] group-hover:scale-[1.06] ${imgClassName}`}
        />
      </motion.div>
    </div>
  );
}

/** Clip-path curtain reveal for images/blocks. */
export function ClipReveal({
  children,
  className = "",
  delay = 0,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={
        reduced
          ? { opacity: 0 }
          : { clipPath: "inset(12% 6% 12% 6% round 24px)", opacity: 0, scale: 0.96 }
      }
      whileInView={
        reduced
          ? { opacity: 1 }
          : { clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1, scale: 1 }
      }
      viewport={{ once, margin: "-12% 0px" }}
      transition={{ duration: 1.2, delay, ease: [0.625, 0.05, 0, 1] }}
    >
      {children}
    </motion.div>
  );
}
