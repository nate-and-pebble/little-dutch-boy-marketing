export const SHOP_URL = "https://littledutchboybakery.com";

export const CONTACT = {
  phone: "801-571-3800",
  phoneHref: "tel:+18015713800",
  email: "info@littledutchboy.com",
  city: "Draper, Utah",
};

export type Category = "signature" | "bundle" | "holiday";

export type Product = {
  handle: string;
  name: string;
  short: string;
  description: string;
  tasting: string;
  price: number;
  compareAt?: number;
  weight: string;
  count: string;
  category: Category;
  image: string;
  altImage?: string;
  accent: "delft" | "caramel" | "cocoa" | "spice";
};

const CDN = "https://cdn.shopify.com/s/files/1/0587/9811/2830/files";

export const PRODUCTS: Product[] = [
  {
    handle: "pecan-meltaway-gourmet-cookie-tin-2lbs",
    name: "Pecan Meltaway",
    short: "The tin that made us famous",
    description:
      "Oven-fresh baked pecan cookies dusted in powdered sugar that melt tenderly in your mouth. The recipe generations of families reach for first — and the one that empties fastest.",
    tasting: "Toasted pecan · powdered sugar · butter-soft crumb",
    price: 29.99,
    weight: "2 lb tin",
    count: "≈ 60 cookies",
    category: "signature",
    image: `${CDN}/IMG_3323.jpg`,
    altImage: `${CDN}/1Y7A3254-Edit.jpg`,
    accent: "caramel",
  },
  {
    handle: "danish-nut-crescent-gourmet-cookies-2lb",
    name: "Danish Nut Crescent",
    short: "A symphony of old-world flavor",
    description:
      "Elegant crescent cookies in the Danish tradition — a delicate crunch giving way to rich, nutty depth. Approximately seventy pieces of pure delight in every tin.",
    tasting: "Roasted nuts · vanilla · crisp crescent snap",
    price: 29.99,
    weight: "2 lb tin",
    count: "≈ 70 cookies",
    category: "signature",
    image: `${CDN}/IMG_3328.jpg`,
    altImage: `${CDN}/1Y7A3174.jpg`,
    accent: "cocoa",
  },
  {
    handle: "crispy-chocolate-gourmet-cookie-2lb",
    name: "Crispy Chocolate",
    short: "Rich cocoa, classic snap",
    description:
      "A fan favorite with a deep chocolate taste in every bite. Seventy crisp, cocoa-rich cookies sealed fresh in the tin — perfect alongside coffee, milk, or nothing at all.",
    tasting: "Dark cocoa · clean snap · lingering chocolate finish",
    price: 29.99,
    weight: "2 lb tin",
    count: "≈ 70 cookies",
    category: "signature",
    image: `${CDN}/1Y7A9406.jpg`,
    accent: "cocoa",
  },
  {
    handle: "pecan-shortbread-32-oz",
    name: "Pecan Shortbread",
    short: "Butter-forward, pecan-studded",
    description:
      "Classic shortbread the way it should be — buttery, tender, and generous with pecans. A timeless taste that has anchored our tins for decades.",
    tasting: "Sweet cream butter · pecan · sandy shortbread crumb",
    price: 29.99,
    weight: "2 lb tin",
    count: "≈ 60 cookies",
    category: "signature",
    image: `${CDN}/IMG_55062copy.jpg`,
    altImage: `${CDN}/Pecan_Short_Lifestyle_1.jpg`,
    accent: "caramel",
  },
  {
    handle: "2-shortbread-spritz-gourmet-cookie-tins-3-5lbs",
    name: "Shortbread Spritz · 2 Tins",
    short: "The Little Dutch Boy original",
    description:
      "Our best-seller and an original recipe — crispy, buttery spritz cookies pressed the traditional way. Two full tins, roughly one hundred and twenty cookies of the flavor that started it all.",
    tasting: "Butter · vanilla · delicate pressed crisp",
    price: 44.99,
    compareAt: 59.99,
    weight: "3.5 lb · two tins",
    count: "≈ 120 cookies",
    category: "bundle",
    image: `${CDN}/2x_Spritz.png`,
    accent: "delft",
  },
  {
    handle: "pecan-meltaway-cookies-32-oz",
    name: "Pecan Meltaway · 2 Tins",
    short: "Twice the meltaways, deeply discounted",
    description:
      "Four pounds and one hundred twenty cookies between two tins. One for the counter, one for the pantry — or one for you and one for someone you love.",
    tasting: "Toasted pecan · powdered sugar · butter-soft crumb",
    price: 44.99,
    compareAt: 59.99,
    weight: "4 lb · two tins",
    count: "≈ 120 cookies",
    category: "bundle",
    image: `${CDN}/2x_Pecan.jpg`,
    altImage: `${CDN}/1Y7A3153_2.jpg`,
    accent: "caramel",
  },
  {
    handle: "danish-nut-crescents",
    name: "Danish Nut Crescent · 2 Tins",
    short: "The crescent, doubled",
    description:
      "Two elegant tins of our Danish Nut Crescents — around one hundred forty cookies of old-world crunch and nutty richness, sealed fresh.",
    tasting: "Roasted nuts · vanilla · crisp crescent snap",
    price: 59.98,
    weight: "4 lb · two tins",
    count: "≈ 140 cookies",
    category: "bundle",
    image: `${CDN}/2x_tin_Danish.jpg`,
    altImage: `${CDN}/1Y7A3209_2.jpg`,
    accent: "cocoa",
  },
  {
    handle: "2-sugar-spice-gourmet-cookie-tins-4lbs",
    name: "Sugar & Spice · 2 Tins",
    short: "Warm spice, classic comfort",
    description:
      "A fan favorite with a classic sugar-and-spice taste in every bite. Two tins, roughly one hundred forty cookies — the pantry staple our forty-year customers swear by.",
    tasting: "Cinnamon warmth · sugar crust · tender crisp",
    price: 59.98,
    weight: "4 lb · two tins",
    count: "≈ 140 cookies",
    category: "bundle",
    image: `${CDN}/SugarSpice2xStack.jpg`,
    accent: "spice",
  },
  {
    handle: "2x-crispy-gingerbread-cookies-28oz",
    name: "Crispy Gingerbread",
    short: "Warm spices, holiday snap",
    description:
      "Oven-fresh gingerbread with a classic snap and a journey of warm spices in every bite. Twenty-seven gourmet cookies sealed in a beautifully designed tin.",
    tasting: "Ginger · molasses · winter spice",
    price: 19.99,
    compareAt: 25.99,
    weight: "14 oz tin",
    count: "≈ 27 cookies",
    category: "holiday",
    image: `${CDN}/ginger2.jpg`,
    altImage: `${CDN}/ginger1.jpg`,
    accent: "spice",
  },
  {
    handle: "crispy-peppermint-cocoa-14oz",
    name: "Crispy Peppermint Cocoa",
    short: "Rich cocoa meets cool peppermint",
    description:
      "A journey of rich cocoa and refreshing peppermint in a classic white tin. Crisp, cool, and dangerously easy to finish — twenty-seven cookies per tin.",
    tasting: "Dark cocoa · candy-cane peppermint · crisp snap",
    price: 19.99,
    compareAt: 25.99,
    weight: "14 oz tin",
    count: "≈ 27 cookies",
    category: "holiday",
    image: `${CDN}/pepper_in_white_1.png`,
    altImage: `${CDN}/Pepper_in_white_side.png`,
    accent: "delft",
  },
  {
    handle: "holiday-cookies",
    name: "Holiday Cookies · Case of 12",
    short: "288 cookies. Every neighbor covered.",
    description:
      "An entire case of twelve individual boxes — 288 holiday cookies ready for neighbors, teachers, coworkers, and family. They keep four months in the pantry and a full year frozen. We also wouldn't blame you for keeping the case to yourself.",
    tasting: "Assorted holiday classics · gift-ready boxes",
    price: 36.0,
    compareAt: 45.0,
    weight: "12 × 10 oz boxes",
    count: "288 cookies",
    category: "holiday",
    image: `${CDN}/12_Box_Shot.jpg`,
    altImage: `${CDN}/10oz_Lifestyle_Ribbon.jpg`,
    accent: "delft",
  },
];

export const productUrl = (handle: string) => `${SHOP_URL}/products/${handle}`;

export const RETAILERS = [
  "Walmart",
  "HEB",
  "WinCo Foods",
  "Stater Bros.",
  "Food 4 Less",
];

export const TESTIMONIALS = [
  {
    quote:
      "These are the best of the best. We've been giving Little Dutch Boy tins as gifts for over forty years — nobody ever asks for anything else.",
    name: "Diane",
  },
  {
    quote:
      "The texture is unreal. Crisp on the outside, and the meltaways truly melt. My whole family fights over the last cookie in the tin.",
    name: "Denise",
  },
  {
    quote:
      "I grew up with the powdered spice cookies and they taste exactly like they did when I was a kid. That kind of consistency is rare.",
    name: "Julie",
  },
  {
    quote:
      "Incredible value for genuinely gourmet cookies. I buy the two-tin bundles every holiday season — one to gift, one to keep.",
    name: "Brittany",
  },
  {
    quote:
      "The white powder cookies are my absolute favorite. I've never found anything close in any store bakery.",
    name: "Gina",
  },
  {
    quote:
      "Beautiful tins, beautiful cookies. They make gift-giving effortless and everyone thinks you spent twice as much.",
    name: "Valerie",
  },
];

export const STORY = {
  founded: 1973,
  founders: "Frank & Jacklyn Bakker",
  owners: "Robert & Mitch Bakker",
  hq: "Draper, Utah",
};
