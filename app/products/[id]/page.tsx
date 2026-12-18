import { Suspense } from "react";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { StorefrontHeader } from "@/components/storefront-header";
import { ProductDetail, ProductDetailSkeleton } from "@/features/catalog/components/product-detail";
import { getCachedProductById } from "@/features/catalog/lib/catalog";

// Live product data (stock, price) must render per request — never statically prerender.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getCachedProductById(id);

  if (!product) {
    return { title: "Decoration not found — CRAFTS" };
  }

  return {
    title: `${product.name} — CRAFTS`,
    description:
      product.description ??
      `Shop ${product.name} at CRAFTS.`,
  };
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Pass the params promise unresolved into the Suspense boundary so the shell
  // streams immediately and only the product section waits.
  return (
    <div className="flex min-h-screen flex-col">
      <StorefrontHeader />
      <main className="flex-1">
        <Suspense fallback={<ProductDetailSkeleton />}>
          <ProductDetail params={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
