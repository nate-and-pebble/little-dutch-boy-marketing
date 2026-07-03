import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://littledutchboybakery.itsmenate.com"),
  title: {
    default: "Little Dutch Boy Bakery — Gourmet Cookie Tins Since 1973",
    template: "%s — Little Dutch Boy Bakery",
  },
  description:
    "European-style gourmet cookies baked in Draper, Utah since 1973. Pecan Meltaways, Shortbread Spritz, Danish Nut Crescents and more — sealed fresh in the classic tin.",
  openGraph: {
    title: "Little Dutch Boy Bakery — Gourmet Cookie Tins Since 1973",
    description:
      "Three generations of the Bakker family baking European-style cookies in Draper, Utah. Found at Walmart, HEB, WinCo and more.",
    images: [
      "https://cdn.shopify.com/s/files/1/0587/9811/2830/files/1Y7A3254-Edit.jpg",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="grain">
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
