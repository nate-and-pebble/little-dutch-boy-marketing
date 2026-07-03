"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import WindmillMark from "@/components/WindmillMark";

const EASE = [0.625, 0.05, 0, 1] as const;
const WORDS = ["Little", "Dutch", "Boy"];

/**
 * Intro curtain: windmill spins up, wordmark rises word by word,
 * then the whole delft-blue curtain lifts away.
 */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setShow(false), reduced ? 400 : 2050);
    return () => clearTimeout(t);
  }, [reduced]);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          className="fixed inset-0 z-200 flex flex-col items-center justify-center bg-delft-deep delft-lattice"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <motion.div
            initial={{ scale: 0.6, opacity: 0, rotate: -120 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1, ease: EASE }}
            className="text-butter"
          >
            <WindmillMark className="h-16 w-16 md:h-20 md:w-20" spin />
          </motion.div>

          <div className="mt-5 flex gap-[0.35em] overflow-hidden">
            {WORDS.map((w, i) => (
              <motion.span
                key={w}
                initial={{ y: "120%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 + i * 0.12, ease: EASE }}
                className="font-display wonky text-4xl text-cream italic md:text-5xl"
              >
                {w}
              </motion.span>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-3 text-[11px] uppercase tracking-[0.4em] text-delft-mist/70"
          >
            Bakery · Est. 1973
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
