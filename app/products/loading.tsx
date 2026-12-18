import { CatalogGridSkeleton } from "@/features/catalog/components/catalog-grid";

export default function ProductsLoading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="h-16 border-b border-border/60 bg-background" />
      <CatalogGridSkeleton />
    </div>
  );
}
