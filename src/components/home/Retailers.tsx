import { RETAILERS } from "@/data/site";
import { FadeUp, Stagger, StaggerItem, TextReveal } from "@/components/motion/Reveal";

export default function Retailers() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
      <div className="text-center">
        <FadeUp>
          <p className="text-xs uppercase tracking-[0.4em] text-caramel">
            In the wild
          </p>
        </FadeUp>
        <h2 className="font-display wonky mx-auto mt-4 max-w-2xl text-4xl leading-[1.05] md:text-5xl">
          <TextReveal>Spot the tin at a</TextReveal>{" "}
          <em className="text-delft">
            <TextReveal delay={0.2}>store near you.</TextReveal>
          </em>
        </h2>
        <FadeUp delay={0.25}>
          <p className="mx-auto mt-5 max-w-lg text-cocoa/65">
            We keep our costs low so the price tag stays friendly — which is how
            our cookies earned shelf space at America&apos;s favorite grocers.
          </p>
        </FadeUp>
      </div>

      <Stagger className="mt-14 flex flex-wrap items-center justify-center gap-4 md:gap-6" stagger={0.08}>
        {RETAILERS.map((name) => (
          <StaggerItem key={name}>
            <span className="block cursor-default rounded-full border border-cocoa/15 px-8 py-4 font-display wonky text-xl text-cocoa/70 transition-all duration-400 [transition-timing-function:var(--ease-lux)] hover:-translate-y-1 hover:border-delft hover:bg-delft hover:text-cream md:text-2xl">
              {name}
            </span>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
