"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import WindmillMark from "@/components/WindmillMark";
import { SHOP_URL } from "@/data/site";

const EASE = [0.625, 0.05, 0, 1] as const;

const LINKS = [
  { href: "/cookies", label: "The Cookies" },
  { href: "/our-story", label: "Our Story" },
  { href: "/contact", label: "Visit & Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 2.1, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-100 transition-all duration-500 ${
          scrolled && !open
            ? "bg-cream/85 shadow-[0_1px_0_rgba(42,26,16,0.08)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="text-delft transition-transform duration-500 group-hover:rotate-90">
              <WindmillMark className="h-9 w-9" />
            </span>
            <span className="font-display wonky text-lg leading-tight tracking-tight">
              Little Dutch Boy
              <span className="block text-[10px] font-body uppercase tracking-[0.35em] text-cocoa/60">
                Bakery · Est. 1973
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`group relative text-sm tracking-wide transition-colors ${
                  pathname === l.href ? "text-delft" : "text-cocoa/80 hover:text-cocoa"
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-delft transition-all duration-400 [transition-timing-function:var(--ease-lux)] ${
                    pathname === l.href ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
            <a
              href={SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-delft px-5 py-2.5 text-sm text-cream transition-colors duration-300 hover:bg-delft-deep"
            >
              Shop Tins ↗
            </a>
          </nav>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-110 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <motion.span
              animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              className={`h-0.5 w-6 ${open ? "bg-cream" : "bg-cocoa"}`}
            />
            <motion.span
              animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
              className={`h-0.5 w-6 ${open ? "bg-cream" : "bg-cocoa"}`}
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-105 flex flex-col justify-center bg-delft-deep delft-lattice px-8 md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {[{ href: "/", label: "Home" }, ...LINKS].map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.5, ease: EASE }}
                >
                  <Link
                    href={l.href}
                    className="font-display wonky block py-2 text-4xl text-cream italic"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                initial={{ opacity: 0, x: -28 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45, duration: 0.5, ease: EASE }}
                href={SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-butter px-7 py-3.5 font-medium text-cocoa"
              >
                Shop Tins ↗
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
