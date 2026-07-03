"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, type Category } from "@/data/site";

const FILTERS: { key: Category | "all"; label: string }[] = [
  { key: "all", label: "Everything" },
  { key: "signature", label: "Signature Tins" },
  { key: "bundle", label: "Bundle & Save" },
  { key: "holiday", label: "Holiday" },
];

/** Filterable product grid with layout animations between filter states. */
export default function CollectionGrid() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const shown = PRODUCTS.filter((p) => filter === "all" || p.category === filter);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`relative rounded-full px-6 py-2.5 text-sm tracking-wide transition-colors duration-300 ${
              filter === f.key
                ? "text-cream"
                : "text-cocoa/65 hover:text-cocoa"
            }`}
          >
            {filter === f.key && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-delft"
                transition={{ duration: 0.5, ease: [0.625, 0.05, 0, 1] }}
              />
            )}
            <span className="relative">{f.label}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div
              key={p.handle}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.5, ease: [0.625, 0.05, 0, 1] }}
            >
              <ProductCard product={p} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
