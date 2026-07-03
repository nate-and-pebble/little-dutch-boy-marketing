import Image from "next/image";
import Button from "@/components/Button";
import { FadeUp, TextReveal } from "@/components/motion/Reveal";
import { ClipReveal } from "@/components/motion/Parallax";
import { SHOP_URL } from "@/data/site";

const CDN = "https://cdn.shopify.com/s/files/1/0587/9811/2830/files";

export default function GiftCTA() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-32">
      <ClipReveal className="overflow-hidden rounded-[2.5rem]">
        <div className="relative grid items-center gap-10 bg-delft delft-lattice px-7 py-14 text-cream md:grid-cols-[1.2fr_1fr] md:px-14 md:py-20">
          <div>
            <FadeUp>
              <p className="text-xs uppercase tracking-[0.4em] text-butter">
                Gifting, solved
              </p>
            </FadeUp>
            <h2 className="font-display wonky mt-4 text-4xl leading-[1.05] md:text-5xl lg:text-6xl">
              <TextReveal>288 cookies.</TextReveal>{" "}
              <em className="text-butter">
                <TextReveal delay={0.2}>Every neighbor covered.</TextReveal>
              </em>
            </h2>
            <FadeUp delay={0.25}>
              <p className="mt-5 max-w-md leading-relaxed text-cream/75">
                Holiday cases, two-tin bundles, and corporate gifts — beautiful
                on arrival, four months fresh in the pantry, a full year frozen.
              </p>
            </FadeUp>
            <FadeUp delay={0.4}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={`${SHOP_URL}/collections/corporate-gifts`} variant="cream" external>
                  Corporate gifts
                </Button>
                <Button href="/cookies" variant="cocoa">
                  Holiday collection
                </Button>
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={0.2} className="group relative">
            <div className="overflow-hidden rounded-3xl shadow-2xl shadow-black/30">
              <Image
                src={`${CDN}/10oz_Lifestyle_Ribbon.jpg`}
                alt="Holiday cookie box tied with ribbon"
                width={760}
                height={570}
                className="aspect-4/3 object-cover transition-transform duration-700 [transition-timing-function:var(--ease-lux)] group-hover:scale-105"
              />
            </div>
          </FadeUp>
        </div>
      </ClipReveal>
    </section>
  );
}
