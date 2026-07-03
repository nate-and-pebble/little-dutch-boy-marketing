"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/data/site";

const accentBg: Record<Product["accent"], string> = {
  delft: "bg-delft-mist",
  caramel: "bg-butter/40",
  cocoa: "bg-flour",
  spice: "bg-[#f3ddc9]",
};

/**
 * Premium product card: image crossfades to the lifestyle shot on hover,
 * frame lifts, price chip slides in, tasting notes reveal.
 */
export default function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.12, ease: [0.625, 0.05, 0, 1] }}
    >
      <Link
        href={`/cookies/${product.handle}`}
        className="group block"
        aria-label={product.name}
      >
        <div
          className={`relative overflow-hidden rounded-3xl ${accentBg[product.accent]} transition-all duration-500 [transition-timing-function:var(--ease-lux)] group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-cocoa/15`}
        >
          <div className="relative aspect-4/5">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={`object-cover transition-all duration-700 [transition-timing-function:var(--ease-lux)] group-hover:scale-105 ${
                product.altImage ? "group-hover:opacity-0" : ""
              }`}
            />
            {product.altImage && (
              <Image
                src={product.altImage}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover opacity-0 transition-all duration-700 [transition-timing-function:var(--ease-lux)] group-hover:scale-105 group-hover:opacity-100"
              />
            )}
          </div>

          {/* Price chip slides up on hover */}
          <div className="absolute right-4 top-4 flex translate-y-1 items-center gap-2 rounded-full bg-cream/90 px-4 py-2 text-sm font-medium opacity-0 shadow-sm backdrop-blur transition-all duration-500 [transition-timing-function:var(--ease-lux)] group-hover:translate-y-0 group-hover:opacity-100">
            {product.compareAt && (
              <span className="text-cocoa/40 line-through">${product.compareAt.toFixed(2)}</span>
            )}
            <span className="text-delft">${product.price.toFixed(2)}</span>
          </div>

          {product.compareAt && (
            <span className="absolute left-4 top-4 rounded-full bg-spice px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-widest text-cream">
              Save ${(product.compareAt - product.price).toFixed(0)}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-baseline justify-between gap-3 px-1">
          <div>
            <h3 className="font-display wonky text-xl transition-colors duration-300 group-hover:text-delft md:text-2xl">
              {product.name}
            </h3>
            <p className="mt-1 text-sm text-cocoa/55">{product.short}</p>
            <p className="mt-1.5 max-h-0 overflow-hidden text-xs uppercase tracking-[0.18em] text-caramel opacity-0 transition-all duration-500 [transition-timing-function:var(--ease-lux)] group-hover:max-h-8 group-hover:opacity-100">
              {product.tasting}
            </p>
          </div>
          <span className="shrink-0 text-right text-xs text-cocoa/45">
            {product.weight}
            <span className="block">{product.count}</span>
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
