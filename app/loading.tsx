import { FeaturedCatalogSkeleton } from "@/features/catalog/components/featured-catalog";

export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="h-[520px] w-full animate-shimmer bg-navy/90 sm:h-[600px]" />
      <FeaturedCatalogSkeleton />
    </div>
  );
}
