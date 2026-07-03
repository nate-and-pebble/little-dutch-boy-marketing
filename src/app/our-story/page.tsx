import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/Button";
import { FadeUp, TextReveal } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/motion/Parallax";
import { SHOP_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Founded by Frank and Jacklyn Bakker in 1973, Little Dutch Boy Bakery is still family-owned — three generations of Bakkers baking European-style cookies in Draper, Utah.",
};

const CDN = "https://cdn.shopify.com/s/files/1/0587/9811/2830/files";

const TIMELINE = [
  {
    year: "1973",
    title: "Humble routes",
    text: "Frank and Jacklyn Bakker start baking European-style cookies and delivering them to individuals on routes often run by their own children.",
  },
  {
    year: "1980s",
    title: "The tin earns its shelf",
    text: "Word spreads. The bakery grows into wholesale, delivering cookies to grocery outlets across the region — recipes unchanged.",
  },
  {
    year: "1990s–2000s",
    title: "Coast to coast",
    text: "Little Dutch Boy tins reach Fortune 500 grocery shelves nationwide — Walmart, HEB, WinCo, Stater Bros., Food 4 Less.",
  },
  {
    year: "Today",
    title: "Third generation",
    text: "Robert and Mitch Bakker carry the family legacy forward from Draper, Utah — same recipes, same tins, same stubborn commitment to keeping prices friendly.",
  },
];

const VALUES = [
  {
    title: "Recipes with roots",
    text: "Handed down for generations — from traditional European cookies to classic chewy chocolate chip. Nothing reformulated, nothing rushed.",
  },
  {
    title: "Friendly prices, always",
    text: "We hunt down every opportunity to keep operating costs low so the price tag never lands on you.",
  },
  {
    title: "Sealed-in freshness",
    text: "Every tin locks in oven-fresh flavor and aroma. Four months in the pantry, a year in the freezer — if they last that long.",
  },
];

export default function OurStoryPage() {
  return (
    <main className="pt-32 md:pt-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeUp>
            <p className="text-xs uppercase tracking-[0.4em] text-caramel">
              Since 1973
            </p>
          </FadeUp>
          <h1 className="font-display wonky mt-4 text-5xl leading-[1.02] md:text-7xl">
            <TextReveal>A family recipe,</TextReveal>{" "}
            <em className="text-delft">
              <TextReveal delay={0.25}>fifty years proofed.</TextReveal>
            </em>
          </h1>
          <FadeUp delay={0.35}>
            <p className="mx-auto mt-6 max-w-xl text-cocoa/65 md:text-lg">
              From a Dutch family kitchen to grocery shelves across America —
              the Bakker family has been baking the same beloved cookies for
              three generations.
            </p>
          </FadeUp>
        </div>

        <div className="group mt-16">
          <ParallaxImage
            src={`${CDN}/1Y7A3153_2.jpg`}
            alt="Little Dutch Boy cookie tins stacked with fresh cookies"
            className="aspect-16/9 rounded-[2.5rem] md:aspect-21/9"
            sizes="100vw"
            priority
          />
        </div>

        {/* Timeline */}
        <div className="mx-auto mt-24 max-w-3xl md:mt-32">
          <h2 className="font-display wonky text-center text-4xl md:text-5xl">
            <TextReveal>The rise, decade by decade</TextReveal>
          </h2>
          <div className="relative mt-16 space-y-14 before:absolute before:left-4.5 before:top-2 before:h-[calc(100%-2rem)] before:w-px before:bg-cocoa/15 md:space-y-16">
            {TIMELINE.map((item, i) => (
              <FadeUp key={item.year} delay={0.05 * i} className="relative pl-16">
                <span className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-delft text-[10px] font-medium text-cream">
                  {i + 1}
                </span>
                <p className="font-display wonky text-3xl text-delft italic">{item.year}</p>
                <h3 className="mt-2 text-lg font-medium">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-cocoa/65">{item.text}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>

      {/* Values band */}
      <section className="mt-24 bg-delft-deep delft-lattice py-24 text-cream md:mt-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="font-display wonky text-4xl md:text-5xl">
            <TextReveal>What never changes</TextReveal>
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <FadeUp key={v.title} delay={0.12 * i}>
                <p className="font-display wonky text-6xl text-butter/40 italic">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-display wonky text-2xl text-butter">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-cream/70">{v.text}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Founders note */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <FadeUp className="group order-2 md:order-1">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src={`${CDN}/IMG_3323.jpg`}
                alt="Open tin of Pecan Meltaway cookies"
                width={800}
                height={800}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="aspect-square w-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-lux)] group-hover:scale-105"
              />
            </div>
          </FadeUp>
          <div className="order-1 md:order-2">
            <h2 className="font-display wonky text-4xl leading-[1.05] md:text-5xl">
              <TextReveal>Owned by Bakkers.</TextReveal>{" "}
              <em className="text-delft">
                <TextReveal delay={0.2}>Baked like it.</TextReveal>
              </em>
            </h2>
            <FadeUp delay={0.25}>
              <p className="mt-6 max-w-lg leading-relaxed text-cocoa/70">
                Robert and Mitch Bakker own the bakery today, perpetuating the
                Little Dutch Boy legacy their grandparents started. Whether it&apos;s
                a birthday, a wedding, a corporate gift, or a Tuesday craving —
                there&apos;s a tin for that.
              </p>
            </FadeUp>
            <FadeUp delay={0.4}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/cookies">Meet the cookies</Button>
                <Button href={SHOP_URL} variant="outline" external>
                  Order online
                </Button>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </main>
  );
}
