import { ProductDetailSkeleton } from "@/features/catalog/components/product-detail";

export default function ProductDetailLoading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="h-16 border-b border-border/60 bg-background" />
      <ProductDetailSkeleton />
    </div>
  );
}
