import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Heart, ShoppingBag, Sparkles, X, Plus, Minus, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import {
  PRODUCTS,
  STORE_CATEGORIES,
  formatPkr,
  type CategorySlug,
  type Product,
} from "../data/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Catch Your Dreams — Fine Jewellery, Stylish Clothes & Bouquets" },
      {
        name: "description",
        content:
          "Shop curated jewellery, stylish clothes, and hand-tied bouquets crafted for Pakistan's most meaningful celebrations.",
      },
      { property: "og:title", content: "Catch Your Dreams" },
      {
        property: "og:description",
        content:
          "Discover fine jewellery, stylish clothes, and hand-tied bouquets designed to turn moments into keepsakes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

type BagItem = {
  product: Product;
  quantity: number;
};

type FilterValue = "all" | CategorySlug;

const FILTER_TABS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Pieces" },
  { value: "jewellery", label: "Jewellery" },
  { value: "stylish-clothes", label: "Stylish Clothes" },
  { value: "bouquets", label: "Bouquets" },
];

function HomePage() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return PRODUCTS;
    return PRODUCTS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const bagCount = useMemo(
    () => bag.reduce((sum, entry) => sum + entry.quantity, 0),
    [bag],
  );

  const bagSubtotal = useMemo(
    () => bag.reduce((sum, entry) => sum + entry.product.pricePkr * entry.quantity, 0),
    [bag],
  );

  function toggleWishlist(product: Product) {
    setWishlist((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        toast(`${product.name} removed from wishlist`);
        return prev.filter((id) => id !== product.id);
      }
      toast.success(`${product.name} saved to wishlist`);
      return [...prev, product.id];
    });
  }

  function addToBag(product: Product) {
    setBag((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    toast.success(`Added ${product.name} to your bag`);
  }

  function updateQuantity(productId: string, delta: number) {
    setBag((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }

  function jumpToCategory(slug: CategorySlug) {
    setActiveFilter(slug);
    const el = document.getElementById("collection");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Announcement Bar */}
      <div className="bg-obsidian px-4 py-2 text-center text-[11px] uppercase tracking-[0.22em] text-background">
        Complimentary gift wrapping across Pakistan on every order
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <img
              src="/catch-your-dreams-logo.webp"
              alt="Catch Your Dreams logo"
              width={48}
              height={48}
              className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-copper/50 sm:h-10 sm:w-10"
            />
            <div className="min-w-0">
              <p className="truncate font-display text-base leading-none tracking-wide text-foreground sm:text-lg">
                Catch Your Dreams
              </p>
              <p className="mt-1 hidden text-[10px] uppercase tracking-[0.2em] text-copper sm:block">
                Jewellery · Apparel · Blooms
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-xs uppercase tracking-[0.18em] md:flex">
            {STORE_CATEGORIES.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => jumpToCategory(category.slug)}
                className="text-foreground/80 transition-colors hover:text-copper"
              >
                {category.name}
              </button>
            ))}
            <a
              href="#story"
              className="text-foreground/80 transition-colors hover:text-copper"
            >
              Our Story
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                toast(
                  wishlist.length === 0
                    ? "Your wishlist is empty. Tap the heart on any piece."
                    : `You have ${wishlist.length} saved piece${wishlist.length === 1 ? "" : "s"}.`,
                )
              }
              aria-label="Wishlist"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 text-foreground transition-colors hover:bg-blush/50"
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-copper px-1 text-[10px] font-medium text-background">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label="Open shopping bag"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-obsidian px-4 text-xs uppercase tracking-[0.16em] text-background transition-opacity hover:opacity-90"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Bag</span>
              <span className="rounded-full bg-copper px-1.5 py-0.5 text-[10px] font-semibold text-background">
                {bagCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-obsidian text-background">
          <div className="absolute inset-0">
            <img
              src="/images/dreams-editorial.webp"
              alt=""
              width={1600}
              height={1000}
              fetchPriority="high"
              className="h-full w-full animate-slow-zoom object-cover object-[62%_center] opacity-70"
            />
            <div className="absolute inset-0 bg-linear-to-r from-obsidian/90 via-obsidian/52 to-obsidian/12" />
            <div className="absolute inset-0 bg-linear-to-t from-obsidian/35 via-transparent to-obsidian/10" />
          </div>

          <div
            className="relative mx-auto flex max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 md:py-20"
            style={{ minHeight: "min(76svh, 760px)" }}
          >
            <div className="max-w-[680px]">
              <p className="animate-fade-up inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-blush">
                <Sparkles className="h-3.5 w-3.5 text-copper" />
                A thoughtful edit · Pakistan
              </p>
              <h1 className="animate-fade-up-delay mt-5 font-display text-5xl font-normal leading-[0.98] tracking-tight text-background sm:text-6xl md:text-7xl">
                A little wonder, wrapped beautifully.
              </h1>
              <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-sm leading-relaxed text-background/85 sm:text-base">
                Discover keepsake jewellery, beautiful clothes, and hand-tied blooms —
                thoughtfully chosen for the people and moments you love.
              </p>

              <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-3">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2 rounded-full bg-copper px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-copper-foreground transition-transform hover:scale-[1.02]"
                >
                  Explore the Edit
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#categories"
                  className="inline-flex items-center rounded-full border border-background/40 px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-background transition-colors hover:bg-background/10"
                >
                  Shop by Category
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Three Signature Categories */}
        <section id="categories" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-copper">
                Three Worlds
              </p>
              <h2 className="mt-2 font-display text-4xl font-normal text-foreground sm:text-5xl">
                Signature Edits
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Carefully limited to what we craft best: luminous jewellery, modern stylish
              clothes, and fresh hand-tied bouquets.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {STORE_CATEGORIES.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => jumpToCategory(category.slug)}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-blush/20 text-left transition-transform duration-500 hover:-translate-y-1"
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.alt}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-background">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-blush">
                    {category.tagline}
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-normal">
                    {category.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-background/80">
                    {category.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-blush">
                    View Edit
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Filterable Collection Grid */}
        <section
          id="collection"
          className="border-y border-border/70 bg-blush/25 py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-copper">
                  Handpicked Pieces
                </p>
                <h2 className="mt-2 font-display text-4xl font-normal text-foreground sm:text-5xl">
                  The Curated Store
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {FILTER_TABS.map((tab) => {
                  const active = activeFilter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      onClick={() => setActiveFilter(tab.value)}
                      className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors ${
                        active
                          ? "bg-obsidian text-background"
                          : "border border-border bg-background text-foreground/80 hover:border-copper"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const isSaved = wishlist.includes(product.id);
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-background transition-shadow duration-300 hover:shadow-md"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-blush/30">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="block h-full w-full"
                        aria-label={`View details for ${product.name}`}
                      >
                        <img
                          src={product.image}
                          alt={product.alt}
                          width={800}
                          height={1000}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </button>

                      {product.badge && (
                        <span className="absolute left-3 top-3 rounded-full bg-obsidian/85 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-background backdrop-blur-sm">
                          {product.badge}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleWishlist(product)}
                        aria-label={
                          isSaved
                            ? `Remove ${product.name} from wishlist`
                            : `Save ${product.name} to wishlist`
                        }
                        className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground backdrop-blur-sm transition-colors hover:bg-blush"
                      >
                        <Heart
                          className={`h-4 w-4 ${isSaved ? "fill-copper text-copper" : ""}`}
                        />
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="text-left"
                        >
                          <h3 className="font-display text-2xl font-normal leading-snug text-foreground transition-colors group-hover:text-copper">
                            {product.name}
                          </h3>
                        </button>
                      </div>

                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {product.shortDescription}
                      </p>

                      <div className="mt-auto flex items-center justify-between pt-5">
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-semibold text-foreground">
                            {formatPkr(product.pricePkr)}
                          </span>
                          {product.compareAtPkr && (
                            <span className="text-xs text-muted-foreground line-through">
                              {formatPkr(product.compareAtPkr)}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => addToBag(product)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-4 py-2 text-[11px] uppercase tracking-[0.15em] text-background transition-opacity hover:opacity-90"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Brand Story Section */}
        <section id="story" className="mx-auto max-w-5xl px-4 py-24 text-center sm:px-6">
          <img
            src="/catch-your-dreams-logo.webp"
            alt="Catch Your Dreams emblem"
            width={96}
            height={96}
            loading="lazy"
            className="mx-auto h-20 w-20 rounded-full object-cover ring-1 ring-copper/40"
          />
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-copper">
            The Catch Your Dreams Promise
          </p>
          <h2 className="mt-3 font-display text-4xl font-normal text-foreground sm:text-5xl">
            Designed to feel like a gift, even to yourself
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Whether it is a pair of pearl drops for a wedding evening, a fluid silhouette
            for Eid, or a blush rose bouquet arriving at their door — every piece is
            wrapped in our signature blush linen with care, warmth, and attention to detail.
          </p>

          <div className="mt-12 grid gap-6 border-t border-border/70 pt-10 text-left sm:grid-cols-3">
            <div>
              <p className="font-display text-2xl text-foreground">Signature Wrap</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Every order arrives gift-ready with keepsake boxes and satin ribbon.
              </p>
            </div>
            <div>
              <p className="font-display text-2xl text-foreground">Nationwide Delivery</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Thoughtful dispatch across Pakistan with fresh-bloom care in major cities.
              </p>
            </div>
            <div>
              <p className="font-display text-2xl text-foreground">Personal Touch</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Add complimentary gift notes to pair jewellery, outfits, and bouquets.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/70 bg-obsidian text-background">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-12 text-center sm:flex-row sm:px-6 sm:text-left">
          <div className="flex items-center gap-3">
            <img
              src="/catch-your-dreams-logo.webp"
              alt="Catch Your Dreams"
              width={48}
              height={48}
              loading="lazy"
              className="h-10 w-10 rounded-full object-cover ring-1 ring-copper/40"
            />
            <div>
              <p className="font-display text-xl leading-none">Catch Your Dreams</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-blush/80">
                Jewellery · Stylish Clothes · Bouquets
              </p>
            </div>
          </div>
          <p className="text-xs text-background/65">
            © {new Date().getFullYear()} Catch Your Dreams. Demo storefront preview.
          </p>
        </div>
      </footer>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.name}
        >
          <div className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-background shadow-2xl md:grid-cols-2">
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm hover:bg-blush"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[4/5] overflow-hidden bg-blush/30 md:aspect-auto">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.alt}
                width={800}
                height={1000}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.24em] text-copper">
                {selectedProduct.category.replace("-", " ")}
              </p>
              <h3 className="mt-2 font-display text-3xl font-normal text-foreground">
                {selectedProduct.name}
              </h3>
              <p className="mt-2 text-lg font-semibold text-foreground">
                {formatPkr(selectedProduct.pricePkr)}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {selectedProduct.description}
              </p>

              <ul className="mt-5 space-y-1.5 border-t border-border/70 pt-4 text-xs text-foreground/85">
                {selectedProduct.details.map((line) => (
                  <li key={line}>· {line}</li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProduct.occasions.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-blush/60 px-3 py-1 text-[11px] text-obsidian"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    addToBag(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 rounded-full bg-obsidian py-3 text-xs uppercase tracking-[0.18em] text-background transition-opacity hover:opacity-90"
                >
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(selectedProduct)}
                  aria-label="Toggle wishlist"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border hover:bg-blush/50"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      wishlist.includes(selectedProduct.id)
                        ? "fill-copper text-copper"
                        : ""
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shopping Bag Drawer */}
      {isBagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-obsidian/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <div className="flex h-full w-full max-w-md flex-col bg-background shadow-2xl">
            <div className="flex items-center justify-between border-b border-border/70 px-6 py-4">
              <div>
                <h2 className="font-display text-2xl font-normal text-foreground">
                  Your Bag
                </h2>
                <p className="text-xs text-muted-foreground">
                  {bagCount} item{bagCount === 1 ? "" : "s"} selected
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsBagOpen(false)}
                aria-label="Close shopping bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-blush/50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              {bag.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-copper/70" />
                  <p className="mt-4 font-display text-2xl text-foreground">
                    Your bag is empty
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Explore jewellery, stylish clothes, and hand-tied bouquets.
                  </p>
                </div>
              ) : (
                bag.map((entry) => (
                  <div
                    key={entry.product.id}
                    className="flex gap-4 rounded-xl border border-border/60 p-3"
                  >
                    <img
                      src={entry.product.image}
                      alt={entry.product.alt}
                      width={64}
                      height={80}
                      className="h-20 w-16 rounded-lg object-cover"
                    />
                    <div className="flex flex-1 flex-col">
                      <p className="font-display text-lg leading-tight text-foreground">
                        {entry.product.name}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                        {formatPkr(entry.product.pricePkr)}
                      </p>
                      <div className="mt-auto flex items-center gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(entry.product.id, -1)}
                          aria-label={`Decrease quantity of ${entry.product.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border hover:bg-blush/40"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-5 text-center text-xs font-medium">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(entry.product.id, 1)}
                          aria-label={`Increase quantity of ${entry.product.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border hover:bg-blush/40"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {bag.length > 0 && (
              <div className="border-t border-border/70 p-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold text-foreground">
                    {formatPkr(bagSubtotal)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Demo preview — checkout and order saving will be added in a later step.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    toast.success("Demo bag ready! Checkout comes in the next phase.")
                  }
                  className="mt-4 w-full rounded-full bg-obsidian py-3 text-xs uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-90"
                >
                  Continue to Checkout (Demo)
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
