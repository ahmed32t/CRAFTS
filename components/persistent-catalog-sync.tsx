"use client";

import { usePathname } from "next/navigation";
import { CatalogRefresh } from "@/features/catalog/components/catalog-refresh";

/**
 * Mounts the storefront Realtime catalog subscription ONCE at the root layout
 * level (outside individual pages) so navigating between `/`, `/products`,
 * `/products/[id]`, `/cart`, `/checkout`, and `/track` never tears down and
 * re-subscribes to the WebSocket channel.
 *
 * Skips `/admin` and `/auth` routes (admin has its own `AdminRefresh` inside
 * `AdminGate`).
 */
export function PersistentCatalogSync() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin") || pathname.startsWith("/auth")) {
    return null;
  }
  return <CatalogRefresh />;
}
