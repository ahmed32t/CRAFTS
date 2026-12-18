import { AnnouncementBar } from "@/components/announcement-bar";
import { ScrollToTop } from "@/components/scroll-to-top";
import { StorefrontDrawer } from "@/components/storefront-drawer";
import { CartBadge } from "@/features/cart/components/cart-badge";
import { StorefrontNav } from "@/components/storefront-nav";
import { ThemeSwitcher } from "@/components/theme-switcher";

// The storefront is guest-only (ADR-0001 / ADR-0007): it renders no auth UI.
// CatalogRefresh is mounted once in RootLayout via PersistentCatalogSync so
// client-side navigations never recreate the Realtime WebSocket channel.
export function StorefrontHeader() {
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-card/90 backdrop-blur-md transition-shadow">
        <div className="relative mx-auto flex h-16 w-full max-w-7xl items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
          <div className="md:hidden">
            <StorefrontDrawer />
          </div>

          <StorefrontNav />

          <div className="flex items-center gap-1">
            <ThemeSwitcher />
            <CartBadge />
          </div>
        </div>
      </header>
      <ScrollToTop />
    </>
  );
}
