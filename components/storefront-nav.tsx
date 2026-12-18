"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CraftsLogo } from "@/components/crafts-logo";
import { cn } from "@/lib/utils";

const OCCASIONS = [
  { name: "Birthday Decorations", slug: "birthday-decorations", desc: "Balloon arches, backdrops & signs" },
  { name: "Wedding Decorations", slug: "wedding-decorations", desc: "Entrances, florals & table styling" },
  { name: "Welcome Boards", slug: "welcome-boards", desc: "Personalized mirror & acrylic signs" },
  { name: "Engagement Decorations", slug: "engagement-decorations", desc: "Romantic arches & candle setups" },
  { name: "Baby Shower", slug: "baby-shower", desc: "Soft pastel balloons & signage" },
  { name: "Graduation", slug: "graduation", desc: "Backdrops & milestone decor" },
  { name: "Anniversary", slug: "anniversary", desc: "Intimate dinner & floral details" },
  { name: "Custom Decorations", slug: "custom-decorations", desc: "Curated accents for any occasion" },
];

export function StorefrontNav() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const isProducts = pathname.startsWith("/products");

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    router.push(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products");
  }

  return (
    <>
      <Link
        href="/"
        className="flex shrink-0 items-center transition-opacity hover:opacity-85"
        aria-label="CRAFTS Home"
      >
        <CraftsLogo size="sm" />
      </Link>

      <nav className="ml-6 hidden items-center gap-5 lg:flex" aria-label="Store">
        <Link
          href="/"
          className={cn(
            "text-sm font-medium transition-colors",
            isHome ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground",
          )}
        >
          Home
        </Link>

        <div
          ref={dropdownRef}
          className="relative"
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
          <button
            type="button"
            onClick={() => setDropdownOpen((v) => !v)}
            aria-expanded={dropdownOpen}
            className={cn(
              "inline-flex items-center gap-1 text-sm font-medium transition-colors",
              isProducts ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground",
            )}
          >
            Shop
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-200",
                dropdownOpen && "rotate-180",
              )}
            />
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="absolute left-0 top-full z-50 w-[460px] pt-2"
              >
                <div className="overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-xl">
                  <div className="grid grid-cols-2 gap-1">
                    {OCCASIONS.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/products?category=${cat.slug}`}
                        onClick={() => setDropdownOpen(false)}
                        className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-muted"
                      >
                        <p className="text-sm font-semibold text-foreground">{cat.name}</p>
                        <p className="text-xs text-muted-foreground">{cat.desc}</p>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-2 border-t border-border pt-2">
                    <Link
                      href="/products"
                      onClick={() => setDropdownOpen(false)}
                      className="block rounded-xl px-3 py-2 text-xs font-semibold uppercase tracking-wider text-primary transition-colors hover:bg-primary/5"
                    >
                      Explore all decorations &rarr;
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Link
          href="/products?category=birthday-decorations"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Birthday
        </Link>

        <Link
          href="/products?category=wedding-decorations"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Wedding
        </Link>

        <Link
          href="/products?category=welcome-boards"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Welcome Boards
        </Link>

        <Link
          href="/products?category=custom-decorations"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Custom Designs
        </Link>

        <Link
          href="#contact"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Contact
        </Link>
      </nav>

      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        aria-label="Search decorations"
        className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:mr-1"
      >
        <Search className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute inset-x-0 top-0 z-50 flex h-16 items-center border-b border-border bg-card px-4 shadow-md sm:px-6"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex w-full max-w-3xl items-center gap-3"
            >
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search birthday arches, wedding signs, welcome boards..."
                aria-label="Search catalog"
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
