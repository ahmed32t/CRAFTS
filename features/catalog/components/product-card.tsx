"use client";

import Link from "next/link";
import { Check, ShoppingBag, XCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Category, Product } from "@/features/catalog/lib/catalog";
import { useCartStore } from "@/features/cart/lib/cart";
import { ProductImage } from "@/components/product-image";

const priceFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
});

export function ProductCard({
  product,
  categories,
  badge,
}: {
  product: Product;
  categories?: Category[];
  badge?: string;
}) {
  const addItem = useCartStore((state) => state.addItem);
  const [justAdded, setJustAdded] = useState(false);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const outOfStock = product.stock_quantity === 0;
  const lowStock = !outOfStock && product.stock_quantity <= 5;
  const categoryName =
    categories?.find((c) => c.id === product.category_id)?.name ?? null;

  useEffect(
    () => () => {
      if (addedTimer.current) clearTimeout(addedTimer.current);
    },
    [],
  );

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    addItem(product, 1);
    setJustAdded(true);
    if (addedTimer.current) clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border/80 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl"
    >
      {/* Image frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted sm:aspect-square">
        <ProductImage
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Top badges */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col gap-1.5">
          {outOfStock ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-destructive px-2.5 py-0.5 text-[11px] font-semibold text-destructive-foreground shadow-sm">
              <XCircle className="h-3 w-3" />
              Sold out
            </span>
          ) : badge ? (
            <span className="inline-flex w-fit items-center rounded-full bg-navy/90 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm">
              {badge}
            </span>
          ) : lowStock ? (
            <span className="inline-flex w-fit items-center rounded-full bg-amber-500 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
              Only {product.stock_quantity} left
            </span>
          ) : null}
        </div>

        {/* Hover Quick Add button (desktop) */}
        <div className="absolute inset-x-3 bottom-3 hidden sm:block sm:translate-y-2 sm:opacity-0 sm:transition-all sm:duration-200 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={outOfStock}
            aria-label={`Add ${product.name} to cart`}
            className={`flex h-9 w-full items-center justify-center gap-1.5 rounded-lg text-xs font-semibold shadow-md transition-colors ${
              justAdded
                ? "bg-emerald-600 text-white"
                : outOfStock
                  ? "cursor-not-allowed bg-muted/95 text-muted-foreground"
                  : "bg-navy/95 text-white hover:bg-primary"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Added to cart
              </>
            ) : outOfStock ? (
              "Out of stock"
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                Quick Add
              </>
            )}
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-1.5 p-3.5">
        {categoryName && (
          <p className="text-[10px] font-semibold uppercase tracking-widest text-primary">
            {categoryName}
          </p>
        )}
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
          {product.name}
        </h3>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <p className="font-display text-base font-bold tabular-nums text-foreground">
            {priceFormatter.format(product.price)}
          </p>
          <span className="text-[11px] font-medium text-muted-foreground">
            {outOfStock ? "Out of stock" : `${product.stock_quantity} in stock`}
          </span>
        </div>

        {/* Mobile Quick Add button */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={outOfStock}
          aria-label={`Add ${product.name} to cart`}
          className={`mt-2 flex h-9 w-full items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors sm:hidden ${
            justAdded
              ? "bg-emerald-600 text-white"
              : outOfStock
                ? "cursor-not-allowed bg-muted text-muted-foreground"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Added
            </>
          ) : outOfStock ? (
            "Out of stock"
          ) : (
            <>
              <ShoppingBag className="h-3.5 w-3.5" />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </Link>
  );
}
