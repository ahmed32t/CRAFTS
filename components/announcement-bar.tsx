"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

const MESSAGES = [
  {
    text: "Make Every Celebration Special — Shop CRAFTS",
    href: "/products",
  },
  {
    text: "Personalized Decorations for Your Special Moments",
    href: "/products?category=welcome-boards",
  },
  {
    text: "Let's Make Your Event Unforgettable",
    href: "/products?category=wedding-decorations",
  },
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  const current = MESSAGES[index];

  return (
    <div className="relative z-50 w-full bg-[#2C241E] text-[#FAF7F2]">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-center overflow-hidden px-4 text-center text-[11px] font-medium tracking-[0.06em] sm:text-xs">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Link
              href={current.href}
              className="inline-flex items-center gap-2 text-[#FAF7F2]/90 transition-colors hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A96E]" />
              <span>{current.text}</span>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
