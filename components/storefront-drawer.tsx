"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CraftsLogo } from "@/components/crafts-logo";

const drawerLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop All Decorations" },
  { href: "/products?category=birthday-decorations", label: "Birthday Decorations" },
  { href: "/products?category=wedding-decorations", label: "Wedding Decorations" },
  { href: "/products?category=welcome-boards", label: "Welcome Boards" },
  { href: "/products?category=engagement-decorations", label: "Engagement Decorations" },
  { href: "/products?category=baby-shower", label: "Baby Shower" },
  { href: "/products?category=graduation", label: "Graduation" },
  { href: "/products?category=anniversary", label: "Anniversary" },
  { href: "/products?category=custom-decorations", label: "Custom Designs" },
  { href: "/track", label: "Track Order" },
  { href: "/cart", label: "Your Cart" },
];

export function StorefrontDrawer() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const hasOpened = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      hasOpened.current = true;
      panelRef.current?.focus();
    } else if (hasOpened.current) {
      triggerRef.current?.focus();
    }
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls="store-drawer"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <Menu className="h-5 w-5" />
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div className="fixed inset-0 z-50">
                <motion.button
                  type="button"
                  aria-label="Close menu"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setOpen(false)}
                  className="absolute inset-0 h-full w-full bg-[#2C241E]/60 backdrop-blur-sm"
                />
                <motion.div
                  ref={panelRef}
                  id="store-drawer"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Store navigation"
                  tabIndex={-1}
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 320 }}
                  className="absolute inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col overflow-y-auto border-r border-border bg-card p-5 shadow-2xl outline-none"
                >
                  <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
                    <CraftsLogo size="sm" />
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close menu"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <nav className="flex flex-col gap-1">
                    {drawerLinks.map((link) => {
                      const active = pathname === link.href;
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                            active
                              ? "bg-primary/10 text-primary font-semibold"
                              : "text-foreground/80 hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          {link.label}
                        </Link>
                      );
                    })}
                  </nav>

                  <div className="mt-auto border-t border-border pt-4 text-xs text-muted-foreground">
                    Personalized Event Decorations &amp; Styling
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
