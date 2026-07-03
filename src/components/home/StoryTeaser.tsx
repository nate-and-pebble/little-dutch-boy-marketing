import Button from "@/components/Button";
import { FadeUp, TextReveal } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/motion/Parallax";
import { STORY } from "@/data/site";

const CDN = "https://cdn.shopify.com/s/files/1/0587/9811/2830/files";

const STATS = [
  { value: "1973", label: "Founded in Draper, Utah" },
  { value: "3", label: "Generations of Bakkers" },
  { value: "50+", label: "Years of family recipes" },
  { value: "5", label: "National grocery partners" },
];

export default function StoryTeaser() {
  return (
    <section className="relative overflow-hidden bg-delft-deep delft-lattice py-24 text-cream md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-2 md:px-8">
        <div className="group relative">
          <ParallaxImage
            src={`${CDN}/1Y7A3174.jpg`}
            alt="Little Dutch Boy cookies arranged with the classic tin"
            className="aspect-4/5 rounded-3xl"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <FadeUp delay={0.3} className="absolute -bottom-6 -right-2 md:-right-6">
            <div className="rounded-2xl bg-butter px-6 py-4 shadow-xl shadow-black/25">
              <p className="font-display wonky text-3xl text-cocoa italic">Est. {STORY.founded}</p>
              <p className="text-xs uppercase tracking-[0.25em] text-cocoa/60">
                {STORY.hq}
              </p>
            </div>
          </FadeUp>
        </div>

        <div>
          <FadeUp>
            <p className="text-xs uppercase tracking-[0.4em] text-butter">Our story</p>
          </FadeUp>
          <h2 className="font-display wonky mt-4 text-4xl leading-[1.05] md:text-5xl lg:text-6xl">
            <TextReveal>It started with kids</TextReveal>{" "}
            <em className="text-butter">
              <TextReveal delay={0.25}>on delivery routes.</TextReveal>
            </em>
          </h2>
          <FadeUp delay={0.25}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/75 md:text-lg">
              In 1973, {STORY.founders} began baking European-style cookies and
              delivering them door to door — routes often run by their own
              children. Today their family still bakes those same recipes,
              shipping tins across the country from {STORY.hq}.
            </p>
          </FadeUp>
          <FadeUp delay={0.4}>
            <div className="mt-9">
              <Button href="/our-story" variant="cream">
                Read the whole story
              </Button>
            </div>
          </FadeUp>

          <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <FadeUp key={s.value} delay={0.1 * i}>
                <p className="font-display wonky text-4xl text-butter italic">{s.value}</p>
                <p className="mt-1.5 text-xs leading-snug uppercase tracking-[0.15em] text-cream/55">
                  {s.label}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
