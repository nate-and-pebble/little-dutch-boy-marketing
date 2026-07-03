import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import ProductCard from "@/components/ProductCard";
import { FadeUp, TextReveal } from "@/components/motion/Reveal";
import { ClipReveal } from "@/components/motion/Parallax";
import { PRODUCTS, productUrl } from "@/data/site";

type Props = { params: Promise<{ handle: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const product = PRODUCTS.find((p) => p.handle === handle);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [product.image] },
  };
}

const CATEGORY_LABEL = {
  signature: "Signature Tin",
  bundle: "Bundle & Save",
  holiday: "Holiday Collection",
} as const;

export default async function ProductPage({ params }: Props) {
  const { handle } = await params;
  const product = PRODUCTS.find((p) => p.handle === handle);
  if (!product) notFound();

  const related = PRODUCTS.filter(
    (p) => p.handle !== product.handle && p.category === product.category
  ).slice(0, 3);
  const fill = PRODUCTS.filter(
    (p) => p.handle !== product.handle && !related.includes(p)
  ).slice(0, 3 - related.length);

  return (
    <main className="pt-28 md:pt-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <FadeUp>
          <Link
            href="/cookies"
            className="group inline-flex items-center gap-2 text-sm text-cocoa/55 transition-colors hover:text-delft"
          >
            <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            All cookies
          </Link>
        </FadeUp>

        <div className="mt-8 grid items-start gap-12 pb-24 md:grid-cols-2 md:gap-16">
          <div className="grid gap-5">
            <ClipReveal className="group overflow-hidden rounded-3xl">
              <Image
                src={product.image}
                alt={product.name}
                width={900}
                height={1100}
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="aspect-4/5 w-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-lux)] group-hover:scale-105"
              />
            </ClipReveal>
            {product.altImage && (
              <ClipReveal delay={0.15} className="group overflow-hidden rounded-3xl">
                <Image
                  src={product.altImage}
                  alt={`${product.name} — lifestyle`}
                  width={900}
                  height={640}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="aspect-7/5 w-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-lux)] group-hover:scale-105"
                />
              </ClipReveal>
            )}
          </div>

          <div className="md:sticky md:top-32">
            <FadeUp>
              <p className="text-xs uppercase tracking-[0.4em] text-caramel">
                {CATEGORY_LABEL[product.category]}
              </p>
            </FadeUp>
            <h1 className="font-display wonky mt-4 text-4xl leading-[1.03] md:text-6xl">
              <TextReveal>{product.name}</TextReveal>
            </h1>
            <FadeUp delay={0.15}>
              <p className="mt-3 font-display wonky text-xl text-delft italic">
                {product.short}
              </p>
            </FadeUp>

            <FadeUp delay={0.25}>
              <div className="mt-6 flex items-center gap-4">
                <span className="font-display text-3xl text-cocoa">
                  ${product.price.toFixed(2)}
                </span>
                {product.compareAt && (
                  <>
                    <span className="text-lg text-cocoa/40 line-through">
                      ${product.compareAt.toFixed(2)}
                    </span>
                    <span className="rounded-full bg-spice px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-widest text-cream">
                      Save ${(product.compareAt - product.price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="mt-6 leading-relaxed text-cocoa/70">{product.description}</p>
            </FadeUp>

            <FadeUp delay={0.35}>
              <dl className="mt-8 grid grid-cols-3 gap-4 rounded-2xl bg-flour p-5 text-center">
                {[
                  ["Size", product.weight],
                  ["Count", product.count],
                  ["Baked in", "Draper, UT"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[10px] uppercase tracking-[0.25em] text-cocoa/45">
                      {k}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </FadeUp>

            <FadeUp delay={0.4}>
              <p className="mt-6 text-xs uppercase tracking-[0.25em] text-caramel">
                {product.tasting}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={productUrl(product.handle)} external>
                  Order this tin
                </Button>
                <Button href="/cookies" variant="outline">
                  Keep browsing
                </Button>
              </div>
              <p className="mt-4 text-xs text-cocoa/45">
                Orders are fulfilled securely on littledutchboybakery.com
              </p>
            </FadeUp>
          </div>
        </div>

        <div className="border-t border-cocoa/10 pb-24 pt-16 md:pb-32">
          <h2 className="font-display wonky text-3xl md:text-4xl">
            <TextReveal>You might also love</TextReveal>
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {[...related, ...fill].map((p, i) => (
              <ProductCard key={p.handle} product={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
