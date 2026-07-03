import Hero from "@/components/home/Hero";
import FeaturedTins from "@/components/home/FeaturedTins";
import StoryTeaser from "@/components/home/StoryTeaser";
import Retailers from "@/components/home/Retailers";
import Testimonials from "@/components/home/Testimonials";
import GiftCTA from "@/components/home/GiftCTA";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee
        items={[
          "Pecan Meltaways",
          "Shortbread Spritz",
          "Danish Nut Crescents",
          "Crispy Chocolate",
          "Sugar & Spice",
          "Pecan Shortbread",
          "Crispy Gingerbread",
          "Peppermint Cocoa",
        ]}
        className="border-y border-cocoa/10 bg-cream py-5 font-display wonky text-xl text-cocoa/70 italic md:text-2xl"
      />
      <FeaturedTins />
      <StoryTeaser />
      <Retailers />
      <Testimonials />
      <GiftCTA />
    </main>
  );
}
