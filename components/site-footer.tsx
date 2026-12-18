import Link from "next/link";
import { CraftsLogo } from "@/components/crafts-logo";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer id="contact" className="w-full bg-[#2C241E] text-[#FAF7F2]">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="flex items-center transition-opacity hover:opacity-85"
            >
              <CraftsLogo size="sm" variant="light" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#FAF7F2]/75">
              Modern event decorations, personalized welcome boards, balloon
              arches, and table styling crafted for unforgettable celebrations.
            </p>
          </div>

          {/* Occasions */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C9A1]">
              Occasions
            </h3>
            <nav className="flex flex-col gap-2" aria-label="Footer occasions links">
              <Link
                href="/products?category=birthday-decorations"
                className="text-sm text-[#FAF7F2]/75 transition-colors hover:text-white"
              >
                Birthday Decorations
              </Link>
              <Link
                href="/products?category=wedding-decorations"
                className="text-sm text-[#FAF7F2]/75 transition-colors hover:text-white"
              >
                Wedding Decorations
              </Link>
              <Link
                href="/products?category=welcome-boards"
                className="text-sm text-[#FAF7F2]/75 transition-colors hover:text-white"
              >
                Welcome Boards
              </Link>
              <Link
                href="/products?category=baby-shower"
                className="text-sm text-[#FAF7F2]/75 transition-colors hover:text-white"
              >
                Baby Shower
              </Link>
              <Link
                href="/products?category=graduation"
                className="text-sm text-[#FAF7F2]/75 transition-colors hover:text-white"
              >
                Graduation &amp; Anniversary
              </Link>
            </nav>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C9A1]">
              Support
            </h3>
            <nav className="flex flex-col gap-2" aria-label="Footer support links">
              <Link
                href="/products"
                className="text-sm text-[#FAF7F2]/75 transition-colors hover:text-white"
              >
                Shop All Decorations
              </Link>
              <Link
                href="/track"
                className="text-sm text-[#FAF7F2]/75 transition-colors hover:text-white"
              >
                Track Your Order
              </Link>
              <Link
                href="/cart"
                className="text-sm text-[#FAF7F2]/75 transition-colors hover:text-white"
              >
                Shopping Cart
              </Link>
              <a
                href="mailto:hello@crafts-events.com"
                className="flex items-center gap-2 text-sm text-[#FAF7F2]/75 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" />
                hello@crafts-events.com
              </a>
              <a
                href="tel:+639123456789"
                className="flex items-center gap-2 text-sm text-[#FAF7F2]/75 transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" />
                +63 912 345 6789
              </a>
            </nav>
          </div>

          {/* Location & Social */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C9A1]">
              Connect
            </h3>
            <p className="flex items-start gap-2 text-sm text-[#FAF7F2]/75">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              CRAFTS Event Studio, Makati City, Metro Manila
            </p>
            <div className="mt-1 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#FAF7F2]/80 transition-colors hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#2C241E]"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/brid.e118/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#FAF7F2]/80 transition-colors hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#2C241E]"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#FAF7F2]/60 sm:flex-row">
          <p>&copy; 2026 CRAFTS. All rights reserved.</p>
          <p className="font-display text-xs italic tracking-wide text-[#E5C9A1]/80">
            Make every celebration special.
          </p>
        </div>
      </div>
    </footer>
  );
}
