"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "@/data/site";
import { FadeUp } from "@/components/motion/Reveal";

const EASE = [0.625, 0.05, 0, 1] as const;

/** Auto-rotating quote carousel with progress dots. */
export default function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 5200);
    return () => clearInterval(t);
  }, []);

  const t = TESTIMONIALS[i];

  return (
    <section className="bg-flour py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <FadeUp>
          <p className="font-display wonky text-8xl leading-[0.4] text-delft/30 italic" aria-hidden>
            &ldquo;
          </p>
          <p className="text-xs uppercase tracking-[0.4em] text-caramel">
            Forty-year regulars
          </p>
        </FadeUp>

        <div className="relative mt-8 flex min-h-52 items-center justify-center md:min-h-44">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -28 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <blockquote className="font-display wonky text-2xl leading-snug text-cocoa md:text-[2rem]">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 text-sm uppercase tracking-[0.3em] text-delft">
                — {t.name}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex justify-center gap-2.5">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-500 [transition-timing-function:var(--ease-lux)] ${
                idx === i ? "w-8 bg-delft" : "w-2 bg-cocoa/20 hover:bg-cocoa/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
