import Link from "next/link";
import WindmillMark from "@/components/WindmillMark";
import Marquee from "@/components/Marquee";
import { CONTACT, SHOP_URL, STORY } from "@/data/site";
import { FadeUp } from "@/components/motion/Reveal";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cocoa-deep text-cream">
      <Marquee
        items={[
          "Baked in Draper, Utah",
          "Since 1973",
          "Sealed fresh in the tin",
          "Three generations of Bakkers",
          "European-style gourmet cookies",
        ]}
        className="border-y border-cream/10 py-4 text-sm uppercase tracking-[0.25em] text-cream/60"
      />

      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 md:px-8">
        <FadeUp>
          <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <div className="flex items-center gap-3 text-butter">
                <WindmillMark className="h-12 w-12" spin />
                <span className="font-display wonky text-2xl text-cream italic">
                  Little Dutch Boy
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-cream/60">
                Family recipes handed down for generations, baked in {STORY.hq} and
                sealed fresh in the classic tin since {STORY.founded}.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cream/40">Explore</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {[
                    { href: "/cookies", label: "The Cookies" },
                    { href: "/our-story", label: "Our Story" },
                    { href: "/contact", label: "Visit & Contact" },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-cream/75 transition-colors hover:text-butter"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <a
                      href={SHOP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream/75 transition-colors hover:text-butter"
                    >
                      Shop Online ↗
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cream/40">Contact</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <a
                      href={CONTACT.phoneHref}
                      className="text-cream/75 transition-colors hover:text-butter"
                    >
                      {CONTACT.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="text-cream/75 transition-colors hover:text-butter"
                    >
                      {CONTACT.email}
                    </a>
                  </li>
                  <li className="text-cream/50">{CONTACT.city}</li>
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cream/40">Find Us At</p>
                <ul className="mt-4 space-y-2.5 text-sm text-cream/50">
                  <li>Walmart</li>
                  <li>HEB</li>
                  <li>WinCo Foods</li>
                  <li>Stater Bros. · Food 4 Less</li>
                </ul>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>

      {/* Oversized wordmark grounding the footer */}
      <div className="pointer-events-none select-none overflow-hidden">
        <p className="font-display wonky -mb-[0.23em] whitespace-nowrap text-center text-[13.5vw] leading-none text-cream/8 italic">
          Little Dutch Boy
        </p>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-cream/40 md:flex-row md:px-8">
          <p>© {new Date().getFullYear()} Little Dutch Boy Bakery · Draper, Utah</p>
          <p>
            Concept site — order at{" "}
            <a
              href={SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-cream/30 underline-offset-2 hover:text-butter"
            >
              littledutchboybakery.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
