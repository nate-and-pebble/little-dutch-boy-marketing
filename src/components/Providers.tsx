"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import Preloader from "@/components/Preloader";

const PreloaderContext = createContext(false);

export function usePreloaderDone() {
  return useContext(PreloaderContext);
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [loaderDone, setLoaderDone] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    let frame: number;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (loaderDone) {
      lenis.start();
    } else {
      lenis.stop();
      window.scrollTo(0, 0);
    }
  }, [loaderDone]);

  return (
    <PreloaderContext.Provider value={loaderDone}>
      <Preloader onDone={() => setLoaderDone(true)} />
      {children}
    </PreloaderContext.Provider>
  );
}
