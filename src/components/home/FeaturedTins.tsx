import ProductCard from "@/components/ProductCard";
import Button from "@/components/Button";
import { PRODUCTS } from "@/data/site";
import { FadeUp, TextReveal } from "@/components/motion/Reveal";

const FEATURED = [
  "pecan-meltaway-gourmet-cookie-tin-2lbs",
  "2-shortbread-spritz-gourmet-cookie-tins-3-5lbs",
  "danish-nut-crescent-gourmet-cookies-2lb",
  "crispy-chocolate-gourmet-cookie-2lb",
  "2-sugar-spice-gourmet-cookie-tins-4lbs",
  "pecan-shortbread-32-oz",
];

export default function FeaturedTins() {
  const featured = FEATURED.map((h) => PRODUCTS.find((p) => p.handle === h)!);

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <FadeUp>
            <p className="text-xs uppercase tracking-[0.4em] text-caramel">
              The lineup
            </p>
          </FadeUp>
          <h2 className="font-display wonky mt-4 text-4xl leading-[1.05] md:text-6xl">
            <TextReveal>Family favorites,</TextReveal>{" "}
            <em className="text-delft">
              <TextReveal delay={0.2}>sealed fresh.</TextReveal>
            </em>
          </h2>
        </div>
        <FadeUp delay={0.2}>
          <Button href="/cookies" variant="outline">
            See every tin
          </Button>
        </FadeUp>
      </div>

      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((p, i) => (
          <ProductCard key={p.handle} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}
