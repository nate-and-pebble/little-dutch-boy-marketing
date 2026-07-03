import type { Metadata } from "next";
import CollectionGrid from "@/components/CollectionGrid";
import Button from "@/components/Button";
import { FadeUp, TextReveal } from "@/components/motion/Reveal";
import { SHOP_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "The Cookies",
  description:
    "Every Little Dutch Boy tin — Pecan Meltaways, Shortbread Spritz, Danish Nut Crescents, Sugar & Spice, and the full holiday collection.",
};

export default function CookiesPage() {
  return (
    <main className="pt-32 md:pt-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeUp>
            <p className="text-xs uppercase tracking-[0.4em] text-caramel">
              The full collection
            </p>
          </FadeUp>
          <h1 className="font-display wonky mt-4 text-5xl leading-[1.02] md:text-7xl">
            <TextReveal>Pick your</TextReveal>{" "}
            <em className="text-delft">
              <TextReveal delay={0.2}>tin.</TextReveal>
            </em>
          </h1>
          <FadeUp delay={0.3}>
            <p className="mx-auto mt-6 max-w-xl text-cocoa/65 md:text-lg">
              Recipes handed down for generations, from traditional European
              cookies to holiday classics. Every tin is sealed fresh — and every
              one disappears faster than you&apos;d think.
            </p>
          </FadeUp>
        </div>

        <div className="mt-16 pb-24 md:pb-32">
          <CollectionGrid />

          <FadeUp className="mt-20 text-center">
            <p className="text-sm text-cocoa/55">
              Ready to order? Tins ship straight from the bakery.
            </p>
            <div className="mt-5">
              <Button href={SHOP_URL} external>
                Shop littledutchboybakery.com
              </Button>
            </div>
          </FadeUp>
        </div>
      </div>
    </main>
  );
}
