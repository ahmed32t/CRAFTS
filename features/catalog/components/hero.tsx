"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeroSlide = {
  badge: string;
  headline: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: string;
  alt: string;
};

const SLIDES: HeroSlide[] = [
  {
    badge: "Every Celebration",
    headline: "Every Occasion Deserves Something Special",
    description:
      "Discover creative decorations and personalized details for every celebration.",
    primaryCta: {
      label: "Explore All Decorations",
      href: "/products",
    },
    secondaryCta: {
      label: "Custom Designs",
      href: "/products?category=custom-decorations",
    },
    image: "/images/crafts/hero-table.jpg",
    alt: "Beautifully styled celebration venue arch surrounded by soft floral arrangements",
  },
  {
    badge: "Weddings & Welcome Boards",
    headline: "Welcome to Your Forever",
    description:
      "Elegant wedding welcome boards and personalized decorations for your most special day.",
    primaryCta: {
      label: "Explore Wedding Designs",
      href: "/products?category=wedding-decorations",
    },
    secondaryCta: {
      label: "Welcome Boards",
      href: "/products?category=welcome-boards",
    },
    image: "/images/crafts/hero-wedding.jpg",
    alt: "Elegant outdoor wedding entrance with floral arch and refined ceremony decor",
  },
  {
    badge: "Engagement Invitations",
    headline: "Invite Them in Style",
    description:
      "Elegant engagement party invitations, floral stationery suites, and romantic celebration details.",
    primaryCta: {
      label: "Explore Engagement Decor",
      href: "/products?category=engagement-decorations",
    },
    secondaryCta: {
      label: "Shop All Decorations",
      href: "/products",
    },
    image: "/images/crafts/hero-engagement-invitation.jpg",
    alt: "Elegant engagement party invitation card flat lay with delicate stationery and floral accents",
  },
];

const AUTO_INTERVAL_MS = 6000;
const TRANSITION_SEC = 0.8;

export function Hero() {
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [mountedSlides, setMountedSlides] = useState<Set<number>>(
    () => new Set([0]),
  );
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((nextIndex: number, dir?: number) => {
    setCurrent((prev) => {
      if (nextIndex === prev) return prev;
      setDirection(dir ?? (nextIndex > prev ? 1 : -1));
      return nextIndex;
    });
    setMountedSlides((prev) => {
      if (prev.has(nextIndex)) return prev;
      const copy = new Set(prev);
      copy.add(nextIndex);
      return copy;
    });
  }, []);

  const next = useCallback(() => {
    goTo((current + 1) % SLIDES.length, 1);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + SLIDES.length) % SLIDES.length, -1);
  }, [current, goTo]);

  // Quietly preload the next slide after Slide 1 settles.
  useEffect(() => {
    const nextIdx = (current + 1) % SLIDES.length;
    if (mountedSlides.has(nextIdx)) return;
    const t = setTimeout(() => {
      setMountedSlides((prevSet) => {
        if (prevSet.has(nextIdx)) return prevSet;
        const copy = new Set(prevSet);
        copy.add(nextIdx);
        return copy;
      });
    }, 1500);
    return () => clearTimeout(t);
  }, [current, mountedSlides]);

  // Auto-advance every 6 seconds (pauses on hover & respects reduced motion).
  useEffect(() => {
    if (paused || reduced) return;
    const id = setInterval(() => {
      goTo((current + 1) % SLIDES.length, 1);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(id);
  }, [current, paused, reduced, goTo]);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 50) {
      if (delta < 0) next();
      else prev();
    }
  }

  const activeSlide = SLIDES[current];

  return (
    <section
      aria-label="Featured CRAFTS celebrations carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden bg-[#2C241E] text-[#FAF7F2]"
    >
      <div className="relative min-h-[540px] w-full sm:min-h-[620px] lg:min-h-[680px]">
        {SLIDES.map((slide, index) => {
          const shouldRender = mountedSlides.has(index) || index === current;
          if (!shouldRender) return null;
          const isActive = index === current;
          return (
            <motion.div
              key={slide.image}
              aria-hidden={!isActive}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.04,
                x: isActive ? 0 : direction > 0 ? -18 : 18,
              }}
              transition={{
                duration: reduced ? 0 : TRANSITION_SEC,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none absolute inset-0"
              style={{ zIndex: isActive ? 1 : 0 }}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          );
        })}

        {/* Warm editorial gradient scrim */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#241D18]/90 via-[#241D18]/55 to-[#241D18]/15"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#241D18]/75 via-transparent to-[#241D18]/20"
        />

        {/* Slide Copy */}
        <div className="relative z-20 mx-auto flex min-h-[540px] w-full max-w-7xl items-center px-4 py-16 sm:min-h-[620px] sm:px-6 lg:min-h-[680px] lg:px-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current}
              initial={
                reduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18, x: direction > 0 ? 14 : -14 }
              }
              animate={{ opacity: 1, y: 0, x: 0 }}
              exit={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: -10, x: direction > 0 ? -14 : 14 }
              }
              transition={{
                duration: reduced ? 0 : 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-2xl"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E5C9A1]/40 bg-[#2C241E]/45 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5C9A1] backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C9A96E]" />
                {activeSlide.badge}
              </span>

              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-[64px]">
                {activeSlide.headline}
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#FAF7F2]/85 sm:text-lg">
                {activeSlide.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-[#C9A96E] px-7 text-sm font-semibold text-[#241D18] shadow-lg transition-transform hover:scale-[1.02] hover:bg-[#D8BB84]"
                >
                  <Link href={activeSlide.primaryCta.href}>
                    {activeSlide.primaryCta.label}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-white/35 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
                >
                  <Link href={activeSlide.secondaryCta.href}>
                    {activeSlide.secondaryCta.label}
                  </Link>
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#241D18]/45 text-white backdrop-blur-md transition-all hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#241D18] sm:flex lg:left-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#241D18]/45 text-white backdrop-blur-md transition-all hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#241D18] sm:flex lg:right-6"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Pagination indicators */}
        <div
          className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5"
          role="tablist"
          aria-label="Hero slides"
        >
          {SLIDES.map((slide, index) => {
            const active = index === current;
            return (
              <button
                key={slide.badge}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Go to slide ${index + 1}: ${slide.badge}`}
                onClick={() => goTo(index)}
                className={cn(
                  "relative h-2 overflow-hidden rounded-full transition-all duration-300",
                  active
                    ? "w-10 bg-white/30"
                    : "w-2.5 bg-white/35 hover:bg-white/60",
                )}
              >
                {active && (
                  <span
                    key={current}
                    className="absolute inset-0 origin-left rounded-full bg-[#C9A96E]"
                    style={
                      reduced
                        ? { transform: "scaleX(1)" }
                        : {
                            animation: `heroProgress ${AUTO_INTERVAL_MS}ms linear forwards`,
                            animationPlayState: paused ? "paused" : "running",
                          }
                    }
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
