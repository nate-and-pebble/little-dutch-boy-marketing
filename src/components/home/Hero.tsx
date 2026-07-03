"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Button from "@/components/Button";
import WindmillMark from "@/components/WindmillMark";
import { usePreloaderDone } from "@/components/Providers";
import { SHOP_URL } from "@/data/site";

const EASE = [0.625, 0.05, 0, 1] as const;
const CDN = "https://cdn.shopify.com/s/files/1/0587/9811/2830/files";

const LINES = ["Open the tin.", "You're home."];

export default function Hero() {
  const done = usePreloaderDone();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Layered parallax: each element leaves the viewport at its own speed
  const yText = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const yImgLeft = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const yImgRight = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-svh flex-col justify-center overflow-hidden pt-24"
    >
      {/* Backdrop: giant delft sun + faint outline wordmark */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[8%] h-[60vmin] w-[60vmin] -translate-x-1/2 rounded-full bg-delft-mist/70 blur-none"
      />
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: yImgLeft }}
        className="absolute -left-10 top-[16%] hidden w-[30vmin] max-w-70 rotate-[-8deg] md:block lg:left-[3%]"
      >
        <motion.div
          initial={{ opacity: 0, y: 60, rotate: -14 }}
          animate={done ? { opacity: 1, y: 0, rotate: 0 } : undefined}
          transition={{ duration: 1.2, delay: 0.5, ease: EASE }}
          className="overflow-hidden rounded-2xl shadow-2xl shadow-cocoa/25"
        >
          <Image
            src={`${CDN}/1Y7A3254-Edit.jpg`}
            alt="Pecan Meltaway cookies dusted with powdered sugar"
            width={560}
            height={560}
            priority
            className="aspect-square object-cover"
          />
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: yImgRight }}
        className="absolute -right-8 bottom-[10%] hidden w-[26vmin] max-w-60 rotate-[7deg] md:block lg:right-[4%]"
      >
        <motion.div
          initial={{ opacity: 0, y: 80, rotate: 16 }}
          animate={done ? { opacity: 1, y: 0, rotate: 0 } : undefined}
          transition={{ duration: 1.2, delay: 0.7, ease: EASE }}
          className="overflow-hidden rounded-2xl shadow-2xl shadow-cocoa/25"
        >
          <Image
            src={`${CDN}/IMG_3328.jpg`}
            alt="Danish Nut Crescent cookies in the classic tin"
            width={480}
            height={480}
            priority
            className="aspect-square object-cover"
          />
        </motion.div>
      </motion.div>

      <motion.div
        style={reduced ? undefined : { y: yText, opacity }}
        className="relative mx-auto flex max-w-5xl flex-col items-center px-5 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={done ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="flex items-center gap-2.5 text-xs uppercase tracking-[0.45em] text-delft"
        >
          <WindmillMark className="h-5 w-5" spin />
          Draper, Utah · Since 1973
        </motion.p>

        <h1 className="font-display wonky mt-6 text-[13.5vw] leading-[0.98] tracking-tight sm:text-7xl md:text-8xl lg:text-[6.5rem]">
          {LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <motion.span
                initial={{ y: "110%", rotate: 3 }}
                animate={done ? { y: 0, rotate: 0 } : undefined}
                transition={{ duration: 1.1, delay: 0.25 + i * 0.14, ease: EASE }}
                className={`block will-change-transform ${i === 1 ? "text-delft italic" : ""}`}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={done ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
          className="mt-6 max-w-xl text-base leading-relaxed text-cocoa/70 md:text-lg"
        >
          European-style gourmet cookies from recipes handed down through three
          generations of the Bakker family — baked fresh, sealed in the tin, and
          loved across America for fifty years.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={done ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="/cookies" variant="delft">
            Meet the cookies
          </Button>
          <Button href={SHOP_URL} variant="outline" external>
            Order a tin
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={done ? { opacity: 1 } : undefined}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-cocoa/45"
        >
          <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
          <span className="h-8 w-px bg-cocoa/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
