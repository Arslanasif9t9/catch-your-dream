export type CategorySlug = "jewellery" | "stylish-clothes" | "bouquets";

export type CategoryInfo = {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  alt: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  pricePkr: number;
  compareAtPkr?: number;
  badge?: string;
  shortDescription: string;
  description: string;
  details: string[];
  occasions: string[];
  image: string;
  alt: string;
  inStock: boolean;
  featured?: boolean;
};

export const STORE_CATEGORIES: CategoryInfo[] = [
  {
    slug: "jewellery",
    name: "Jewellery",
    tagline: "Timeless gleam",
    description:
      "Delicate copper-rose finishes, pearl drops, and keepsake pieces made to elevate everyday grace and festive evenings.",
    image: "/images/jewellery-edit.webp",
    alt: "Curated jewellery edit from Catch Your Dreams",
  },
  {
    slug: "stylish-clothes",
    name: "Stylish Clothes",
    tagline: "Effortless silhouettes",
    description:
      "Modern cuts, soft drapes, and refined textures thoughtfully styled for dinners, celebrations, and everyday elegance.",
    image: "/images/stylish-clothes-edit.webp",
    alt: "Stylish clothes edit from Catch Your Dreams",
  },
  {
    slug: "bouquets",
    name: "Bouquets",
    tagline: "Hand-tied blooms",
    description:
      "Fresh romantic arrangements wrapped in blush linen and satin ribbon, crafted to make every gesture unforgettable.",
    image: "/images/bouquets-edit.webp",
    alt: "Hand-tied bouquet edit from Catch Your Dreams",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "jwl-001",
    slug: "aurelia-pearl-drop-earrings",
    name: "Aurelia Pearl Drop Earrings",
    category: "jewellery",
    pricePkr: 4850,
    compareAtPkr: 5900,
    badge: "Bestseller",
    shortDescription: "Warm rose-gold tone hoops finished with luminous freshwater pearl drops.",
    description:
      "Lightweight and luminous, the Aurelia Pearl Drop Earrings frame the face with a soft copper-rose shimmer. Ideal for bridal dinners, Eid gatherings, or pairing with a crisp neutral silhouette.",
    details: [
      "18k rose-gold plated brass",
      "Freshwater pearl drop",
      "Hypoallergenic butterfly backing",
      "Presented in a velvet keepsake box",
    ],
    occasions: ["Wedding", "Anniversary", "Eid", "Gift"],
    image: "/images/jewellery-edit.webp",
    alt: "Aurelia Pearl Drop Earrings",
    inStock: true,
    featured: true,
  },
  {
    id: "jwl-002",
    slug: "celeste-layered-pendant",
    name: "Celeste Layered Pendant",
    category: "jewellery",
    pricePkr: 6200,
    badge: "New",
    shortDescription: "Dual fine chains with a brushed medallion and subtle starlight stone.",
    description:
      "Designed to sit softly along the collarbone, Celeste pairs two delicate chains for an instant layered finish without tangling.",
    details: [
      "Adjustable 16–18 inch chain",
      "Tarnish-resistant satin coating",
      "Faceted cubic zirconia accent",
      "Signature Catch Your Dreams gift wrap included",
    ],
    occasions: ["Everyday", "Birthday", "Gift"],
    image: "/images/jewellery-edit.webp",
    alt: "Celeste Layered Pendant necklace",
    inStock: true,
    featured: true,
  },
  {
    id: "jwl-003",
    slug: "meher-kundan-cuff",
    name: "Meher Delicate Cuff",
    category: "jewellery",
    pricePkr: 7450,
    shortDescription: "Open sculptural cuff kissed with soft blush-toned stones.",
    description:
      "A refined statement bangle that balances heritage warmth with clean contemporary lines. Wear solo or stacked beside your favourite watch.",
    details: [
      "Flexible open-cuff sizing",
      "Hand-set glass crystals",
      "Smooth comfort inner band",
    ],
    occasions: ["Wedding", "Festive", "Eid"],
    image: "/images/jewellery-edit.webp",
    alt: "Meher Delicate Cuff bracelet",
    inStock: true,
  },
  {
    id: "jwl-004",
    slug: "serene-solitaire-ring-set",
    name: "Serene Solitaire Ring Set",
    category: "jewellery",
    pricePkr: 3950,
    shortDescription: "Two slim stacking bands paired with a dainty oval solitaire.",
    description:
      "Understated sparkle made for daily wear. Mix the three rings across fingers or wear them together as one graceful stack.",
    details: [
      "Set of 3 matching rings",
      "Available in sizes 6, 7, and 8",
      "Rose-gold polish",
    ],
    occasions: ["Anniversary", "Birthday", "Everyday"],
    image: "/images/jewellery-edit.webp",
    alt: "Serene Solitaire Ring Set",
    inStock: true,
  },
  {
    id: "clt-001",
    slug: "zoya-ivory-silk-coord",
    name: "Zoya Ivory Co-ord Set",
    category: "stylish-clothes",
    pricePkr: 14500,
    compareAtPkr: 16800,
    badge: "Signature",
    shortDescription: "Fluid tailored tunic and wide-leg trousers in breathable silk blend.",
    description:
      "Cut for effortless movement, the Zoya Co-ord drapes softly from shoulder to hem. Pair with pearl drops for an evening dinner or minimal flats for daytime elegance.",
    details: [
      "Breathable viscose silk blend",
      "Relaxed tailored fit",
      "Concealed mother-of-pearl buttons",
      "Dry clean recommended",
    ],
    occasions: ["Dinner", "Eid", "Festive"],
    image: "/images/stylish-clothes-edit.webp",
    alt: "Zoya Ivory Co-ord Set",
    inStock: true,
    featured: true,
  },
  {
    id: "clt-002",
    slug: "noor-blush-organza-wrap",
    name: "Noor Blush Organza Wrap",
    category: "stylish-clothes",
    pricePkr: 11800,
    badge: "Limited",
    shortDescription: "Sheer blush-rose overlay piece with delicate satin piping.",
    description:
      "A romantic layering piece crafted to catch the light as you move. Style over sleek separates or festive ensembles for instant polish.",
    details: [
      "Lightweight Korean organza",
      "Contrast satin hem finish",
      "Includes soft inner slip",
    ],
    occasions: ["Wedding", "Anniversary", "Festive"],
    image: "/images/stylish-clothes-edit.webp",
    alt: "Noor Blush Organza Wrap",
    inStock: true,
    featured: true,
  },
  {
    id: "clt-003",
    slug: "aira-obsidian-blazer-dress",
    name: "Aira Evening Midi Dress",
    category: "stylish-clothes",
    pricePkr: 16200,
    shortDescription: "Structured obsidian midi silhouette with soft waist tie.",
    description:
      "Timeless and commanding, Aira pairs clean tailoring with a flattering draped waist—made for nights when you want understated drama.",
    details: [
      "Premium crepe suiting fabric",
      "Detachable waist belt",
      "Fully lined interior",
    ],
    occasions: ["Dinner", "Party", "Anniversary"],
    image: "/images/stylish-clothes-edit.webp",
    alt: "Aira Evening Midi Dress",
    inStock: true,
  },
  {
    id: "clt-004",
    slug: "elara-linen-drape-shirt",
    name: "Elara Rose-Sand Drape Shirt",
    category: "stylish-clothes",
    pricePkr: 6900,
    shortDescription: "Softly pleated collar shirt in warm blush-sand linen.",
    description:
      "Polished enough for brunch, relaxed enough for weekends. The gentle sheen and rounded cuffs give this wardrobe staple a refined edge.",
    details: [
      "Cotton-linen breathable weave",
      "Soft drop shoulder",
      "Easy hand wash or gentle cycle",
    ],
    occasions: ["Everyday", "Brunch", "Gift"],
    image: "/images/stylish-clothes-edit.webp",
    alt: "Elara Rose-Sand Drape Shirt",
    inStock: true,
  },
  {
    id: "bqt-001",
    slug: "velvet-blush-rose-bouquet",
    name: "Velvet Blush Rose Bouquet",
    category: "bouquets",
    pricePkr: 5500,
    badge: "Most Loved",
    shortDescription: "24 hand-picked blush and cream roses wrapped in linen paper.",
    description:
      "Our signature romantic arrangement blends soft blush petals with airy eucalyptus and a hand-tied copper satin ribbon. Includes a complimentary printed note card.",
    details: [
      "24 fresh long-stem roses",
      "Seasonal eucalyptus greenery",
      "Signature blush linen wrap",
      "Complimentary handwritten-style gift card",
    ],
    occasions: ["Anniversary", "Birthday", "Gift", "Wedding"],
    image: "/images/bouquets-edit.webp",
    alt: "Velvet Blush Rose Bouquet",
    inStock: true,
    featured: true,
  },
  {
    id: "bqt-002",
    slug: "dreamers-peony-cloud",
    name: "Dreamer's Peony Cloud",
    category: "bouquets",
    pricePkr: 8900,
    badge: "Seasonal",
    shortDescription: "Lush cloud of ivory blooms, baby's breath, and soft pink accents.",
    description:
      "Designed for grand surprises and heartfelt milestones, this full-volume bouquet brings quiet luxury straight to their doorstep.",
    details: [
      "Large signature volume wrap",
      "Hydration sponge base for freshness",
      "Same-day delivery in major cities",
    ],
    occasions: ["Anniversary", "Wedding", "Surprise"],
    image: "/images/bouquets-edit.webp",
    alt: "Dreamer's Peony Cloud bouquet",
    inStock: true,
    featured: true,
  },
  {
    id: "bqt-003",
    slug: "golden-hour-dried-arrangement",
    name: "Golden Hour Dried Edit",
    category: "bouquets",
    pricePkr: 6400,
    shortDescription: "Everlasting pampas, bleached ruscus, and muted rose stems.",
    description:
      "A keepsake bouquet that stays beautiful for months without water—perfect for dressing tables, workspaces, and thoughtful housewarming gifts.",
    details: [
      "Preserved & dried botanicals",
      "Lasts 6–12 months indoors",
      "Wrapped in matte kraft and blush tissue",
    ],
    occasions: ["Housewarming", "Gift", "Birthday"],
    image: "/images/bouquets-edit.webp",
    alt: "Golden Hour Dried Edit bouquet",
    inStock: true,
  },
  {
    id: "bqt-004",
    slug: "sweet-promise-mini-posies",
    name: "Sweet Promise Mini Posy",
    category: "bouquets",
    pricePkr: 3400,
    shortDescription: "Charming petite bouquet crafted to pair with jewellery gifts.",
    description:
      "Made to accompany your favourite Catch Your Dreams box, this petite posy adds a fresh floral moment to any surprise.",
    details: [
      "10–12 fresh mixed stems",
      "Compact gift-ready wrap",
      "Pairs seamlessly with jewellery orders",
    ],
    occasions: ["Gift", "Birthday", "Everyday"],
    image: "/images/bouquets-edit.webp",
    alt: "Sweet Promise Mini Posy bouquet",
    inStock: true,
  },
];

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return STORE_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getProductsByCategory(slug: CategorySlug): Product[] {
  return PRODUCTS.filter((item) => item.category === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((item) => item.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((item) => item.featured === true);
}
