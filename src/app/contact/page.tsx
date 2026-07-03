import type { Metadata } from "next";
import Button from "@/components/Button";
import { FadeUp, Stagger, StaggerItem, TextReveal } from "@/components/motion/Reveal";
import { CONTACT, RETAILERS, SHOP_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Visit & Contact",
  description:
    "Reach Little Dutch Boy Bakery in Draper, Utah — 801-571-3800, info@littledutchboy.com — or find our tins at Walmart, HEB, WinCo, Stater Bros. and Food 4 Less.",
};

const CARDS = [
  {
    label: "Call the bakery",
    value: CONTACT.phone,
    href: CONTACT.phoneHref,
    note: "Mon–Fri, mountain time",
  },
  {
    label: "Email us",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    note: "Wholesale & corporate gifting welcome",
  },
  {
    label: "Home base",
    value: "Draper, Utah",
    href: "https://maps.google.com/?q=Draper,+Utah",
    note: "Baking here since 1973",
  },
];

export default function ContactPage() {
  return (
    <main className="pt-32 md:pt-40">
      <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-32">
        <div className="mx-auto max-w-3xl text-center">
          <FadeUp>
            <p className="text-xs uppercase tracking-[0.4em] text-caramel">
              Say hello
            </p>
          </FadeUp>
          <h1 className="font-display wonky mt-4 text-5xl leading-[1.02] md:text-7xl">
            <TextReveal>Talk to a</TextReveal>{" "}
            <em className="text-delft">
              <TextReveal delay={0.2}>Bakker.</TextReveal>
            </em>
          </h1>
          <FadeUp delay={0.3}>
            <p className="mx-auto mt-6 max-w-xl text-cocoa/65 md:text-lg">
              Questions about an order, corporate gifting, or getting our tins
              into your store? The family answers.
            </p>
          </FadeUp>
        </div>

        <Stagger className="mt-16 grid gap-6 md:grid-cols-3" stagger={0.12}>
          {CARDS.map((c) => (
            <StaggerItem key={c.label}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group block rounded-3xl border border-cocoa/10 bg-flour/60 p-8 transition-all duration-500 [transition-timing-function:var(--ease-lux)] hover:-translate-y-2 hover:border-delft/30 hover:bg-delft-mist hover:shadow-xl hover:shadow-delft/10"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-caramel">
                  {c.label}
                </p>
                <p className="font-display wonky mt-4 text-2xl transition-colors duration-300 group-hover:text-delft md:text-[1.7rem]">
                  {c.value}
                </p>
                <p className="mt-3 text-sm text-cocoa/55">{c.note}</p>
                <span className="mt-5 inline-block text-delft opacity-0 transition-all duration-400 [transition-timing-function:var(--ease-lux)] group-hover:translate-x-1 group-hover:opacity-100">
                  →
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Retailer band */}
        <FadeUp className="mt-20">
          <div className="rounded-[2.5rem] bg-delft-deep delft-lattice px-7 py-14 text-center text-cream md:px-14 md:py-16">
            <h2 className="font-display wonky text-3xl md:text-4xl">
              Prefer the cookie aisle?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-cream/70">
              Little Dutch Boy tins live on shelves at these fine grocers across
              the country.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {RETAILERS.map((r) => (
                <span
                  key={r}
                  className="rounded-full border border-cream/20 px-6 py-3 font-display wonky text-lg text-cream/85 transition-colors duration-300 hover:border-butter hover:text-butter"
                >
                  {r}
                </span>
              ))}
            </div>
            <div className="mt-10">
              <Button href={SHOP_URL} variant="cream" external>
                Or order online
              </Button>
            </div>
          </div>
        </FadeUp>
      </div>
    </main>
  );
}
