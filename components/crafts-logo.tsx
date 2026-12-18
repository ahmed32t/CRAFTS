import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * CRAFTS brand monogram + optional wordmark.
 */
export function CraftsLogo({
  size = "sm",
  variant = "dark",
  showWordmark = true,
  className,
}: {
  size?: "sm" | "md";
  variant?: "dark" | "light";
  showWordmark?: boolean;
  className?: string;
}) {
  const iconBox = size === "md" ? "h-11 w-11 rounded-xl" : "h-8 w-8 rounded-lg";
  const iconSize = size === "md" ? "h-5 w-5" : "h-4 w-4";
  const wordmarkSize = size === "md" ? "text-xl" : "text-base";

  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex items-center justify-center border shadow-sm",
          iconBox,
          variant === "light"
            ? "border-white/25 bg-white/10 text-[#E5C9A1]"
            : "border-[#C9A96E]/40 bg-[#2C241E] text-[#E5C9A1]",
        )}
      >
        <Sparkles className={iconSize} strokeWidth={1.75} />
      </span>
      {showWordmark && (
        <span
          className={cn(
            "font-display font-semibold tracking-[0.18em] uppercase",
            wordmarkSize,
            variant === "light" ? "text-[#FAF7F2]" : "text-[#2C241E] dark:text-[#FAF7F2]",
          )}
        >
          Crafts
        </span>
      )}
    </span>
  );
}
