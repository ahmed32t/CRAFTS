import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Gift,
  Heart,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { createPublicClient } from "@/lib/supabase/public";
import { hasEnvVars } from "@/lib/utils";
import { getHomeCatalogData } from "@/features/catalog/lib/catalog";
import { ProductCard } from "@/features/catalog/components/product-card";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion-primitives";
import { Button } from "@/components/ui/button";

const OCCASIONS = [
  {
    name: "Birthday",
    slug: "birthday-decorations",
    image: "/images/crafts/cat-birthday.jpg",
    description: "Balloon arches, backdrops & signs",
  },
  {
    name: "Wedding",
    slug: "wedding-decorations",
    image: "/images/crafts/cat-wedding.jpg",
    description: "Entrances, florals & table styling",
  },
  {
    name: "Engagement",
    slug: "engagement-decorations",
    image: "/images/crafts/cat-engagement.jpg",
    description: "Romantic floral arches & accents",
  },
  {
    name: "Baby Shower",
    slug: "baby-shower",
    image: "/images/crafts/cat-baby-shower.jpg",
    description: "Soft pastel balloon setups",
  },
  {
    name: "Graduation",
    slug: "graduation",
    image: "/images/crafts/cat-graduation.jpg",
    description: "Backdrops & milestone decor",
  },
  {
    name: "Anniversary",
    slug: "anniversary",
    image: "/images/crafts/cat-anniversary.jpg",
    description: "Candlelit dinners & table details",
  },
  {
    name: "Welcome Boards",
    slug: "welcome-boards",
    image: "/images/crafts/cat-welcome.jpg",
    description: "Mirror, acrylic & floral signage",
  },
  {
    name: "Custom Decorations",
    slug: "custom-decorations",
    image: "/images/crafts/cat-custom.jpg",
    description: "Thoughtful details for every event",
  },
];

const BENEFITS = [
  {
    icon: Sparkles,
    title: "Curated Event Styling",
    description: "Cohesive decorations crafted to elevate every celebration.",
  },
  {
    icon: ShieldCheck,
    title: "Live Availability",
    description: "Product stock is verified directly against our catalog.",
  },
  {
    icon: Truck,
    title: "Ready for Your Date",
    description: "Fast guest checkout with clear delivery coordination.",
  },
  {
    icon: PackageCheck,
    title: "Order Tracking",
    description: "Track your order status anytime with your order number.",
  },
];

export async function FeaturedCatalog() {
  if (!hasEnvVars) {
    return <SetupHint />;
  }

  const supabase = createPublicClient();
  const { categories, products, error } = await getHomeCatalogData(supabase);

  const bestSellers = products.slice(0, 4);

  return (
    <div className="bg-background">
      {/* 1. Shop by Occasion */}
      <section
        id="occasions"
        aria-labelledby="occasions-heading"
        className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <Reveal>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Celebrate Every Milestone
              </p>
              <h2
                id="occasions-heading"
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                Shop by Occasion
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary"
            >
              View all decorations
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <StaggerGrid className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {OCCASIONS.map((occasion) => (
            <StaggerItem key={occasion.slug}>
              <Link
                href={`/products?category=${occasion.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-[#2C241E] shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                <Image
                  src={occasion.image}
                  alt={occasion.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-[#241D18]/85 via-[#241D18]/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-[#FAF7F2] sm:p-5">
                  <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
                    {occasion.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#FAF7F2]/80">
                    {occasion.description}
                  </p>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#E5C9A1] transition-colors group-hover:text-white">
                    Shop now
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 2. Best Sellers (Live Supabase Products) */}
      <section
        aria-labelledby="best-sellers-heading"
        className="border-y border-border/70 bg-card py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Customer Favorites
                </p>
                <h2
                  id="best-sellers-heading"
                  className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
                >
                  Best Sellers
                </h2>
              </div>
              <Link
                href="/products"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary"
              >
                Explore catalog
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {error ? (
            <CatalogError message={error} />
          ) : bestSellers.length === 0 ? (
            <EmptyCatalog />
          ) : (
            <StaggerGrid className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {bestSellers.map((product) => (
                <StaggerItem key={product.id}>
                  <ProductCard
                    product={product}
                    categories={categories}
                    badge="Popular"
                  />
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>
      </section>

      {/* 3. Wedding Collection & Birthday Collection */}
      <section
        aria-labelledby="collections-heading"
        className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <Reveal>
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Signature Edits
            </p>
            <h2
              id="collections-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              Featured Collections
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Wedding Collection */}
          <Reveal>
            <Link
              href="/products?category=wedding-decorations"
              className="group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-[#2C241E]"
            >
              <Image
                src="/images/crafts/hero-wedding.jpg"
                alt="CRAFTS Wedding Collection with floral arch and entrance signage"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[#241D18]/85 via-[#241D18]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-[#FAF7F2] sm:p-9">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C9A1]">
                  <Heart className="h-3.5 w-3.5" />
                  Timeless Elegance
                </span>
                <h3 className="mt-2 font-display text-3xl font-semibold">
                  Wedding Collection
                </h3>
                <p className="mt-2 max-w-md text-sm text-[#FAF7F2]/85">
                  Romantic entrance arches, welcome mirror signs, and floral
                  reception table styling.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-5 py-2.5 text-xs font-semibold text-[#241D18] transition-colors group-hover:bg-[#C9A96E]">
                  Explore Wedding Decor
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Birthday Collection */}
          <Reveal delay={0.08}>
            <Link
              href="/products?category=birthday-decorations"
              className="group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-[#2C241E]"
            >
              <Image
                src="/images/crafts/hero-birthday.jpg"
                alt="CRAFTS Birthday Collection with balloon styling and backdrop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[#241D18]/85 via-[#241D18]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-[#FAF7F2] sm:p-9">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C9A1]">
                  <Gift className="h-3.5 w-3.5" />
                  Joyful Details
                </span>
                <h3 className="mt-2 font-display text-3xl font-semibold">
                  Birthday Collection
                </h3>
                <p className="mt-2 max-w-md text-sm text-[#FAF7F2]/85">
                  Luxury balloon arches, cake table backdrops, and personalized
                  birthday welcome signage.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-5 py-2.5 text-xs font-semibold text-[#241D18] transition-colors group-hover:bg-[#C9A96E]">
                  Explore Birthday Decor
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 4. Personalized Decorations Banner */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-border/70 bg-secondary/60">
            <div className="grid items-center gap-0 lg:grid-cols-12">
              <div className="p-8 sm:p-12 lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Personalized Touch
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                  Thoughtful Details Made for Your Moment
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  From welcome boards and entrance signs to curated celebration
                  table sets, explore our collection of personalized event
                  decorations crafted to complement your occasion.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="h-11 rounded-full bg-[#2C241E] px-7 text-sm font-semibold text-[#FAF7F2] hover:bg-primary"
                  >
                    <Link href="/products?category=welcome-boards">
                      Shop Welcome Boards
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-11 rounded-full border-border bg-card px-7 text-sm font-semibold"
                  >
                    <Link href="/products?category=custom-decorations">
                      Browse Custom Decor
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="relative aspect-[4/3] w-full lg:col-span-6 lg:aspect-auto lg:h-[420px]">
                <Image
                  src="/images/crafts/cat-welcome.jpg"
                  alt="Elegant evening celebration table with personalized warm styling"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. Benefits */}
      <section
        aria-label="Why shop with CRAFTS"
        className="border-t border-border/70 bg-card py-14"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <Reveal key={benefit.title}>
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function FeaturedCatalogSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-2">
        <div className="h-3 w-28 animate-shimmer rounded" />
        <div className="h-8 w-56 animate-shimmer rounded-md" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="space-y-3">
            <div className="aspect-[3/4] animate-shimmer rounded-2xl" />
            <div className="h-4 w-3/4 animate-shimmer rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

function SetupHint() {
  return (
    <div className="rounded-2xl border border-dashed border-border p-10 text-center">
      <p className="text-sm font-medium">The CRAFTS catalog is waiting for Supabase.</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
        in `.env.local` to load your decorations.
      </p>
    </div>
  );
}

function EmptyCatalog() {
  return (
    <div className="rounded-2xl border border-dashed border-border p-10 text-center">
      <p className="text-sm font-medium">No decorations available yet.</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        Once active CRAFTS products are added in Supabase, they will appear here.
      </p>
    </div>
  );
}

function CatalogError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-destructive/40 bg-destructive/5 p-10 text-center"
    >
      <p className="text-sm font-medium text-destructive">
        Unable to load the catalog right now.
      </p>
      <p className="mx-auto mt-2 max-w-md text-xs text-muted-foreground">
        {message}
      </p>
    </div>
  );
}
