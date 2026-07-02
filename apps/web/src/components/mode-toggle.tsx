"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, Laptop } from "lucide-react";
import { useTheme } from "next-themes";

/**
 * Premium Segmented Theme Toggle
 * Inspired by design systems of Stripe, Linear, and Vercel.
 *
 * Highlights:
 * - Fluid sliding backdrop transition.
 * - Full WCAG AA screen reader support (role="radiogroup").
 * - Hydration-safe rendering to prevent Next.js layout shifts.
 */
export function ModeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render a skeleton track with identical layout dimensions to prevent layout shift
    return (
      <div 
        className="w-[108px] h-9 rounded-full bg-secondary/30 border border-border/40 flex items-center p-1"
        aria-hidden="true"
      />
    );
  }

  const options = [
    { value: "light", icon: Sun, label: "Light Theme" },
    { value: "system", icon: Laptop, label: "System Theme" },
    { value: "dark", icon: Moon, label: "Dark Theme" },
  ] as const;

  // Compute indicator offset based on current active theme
  const getTranslateX = () => {
    switch (theme) {
      case "light":
        return "translate-x-0";
      case "system":
        return "translate-x-8";
      case "dark":
        return "translate-x-16";
      default:
        return "translate-x-8";
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Choose color theme"
      className="relative flex items-center p-1 rounded-full bg-secondary/30 border border-border/40 w-[108px] h-9 select-none"
    >
      {/* Sliding Active Pill Backdrop */}
      <div
        className={`absolute top-[3px] left-[3px] w-[30px] h-[28px] rounded-full bg-background border border-border/40 shadow-xs transition-transform duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] ${getTranslateX()}`}
        aria-hidden="true"
      />

      {/* Control Buttons */}
      {options.map((opt) => {
        const Icon = opt.icon;
        const isActive = theme === opt.value;

        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={opt.label}
            onClick={() => setTheme(opt.value)}
            className={`relative z-10 w-8 h-7 flex items-center justify-center rounded-full text-muted-foreground hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-2 outline-none transition-colors duration-150 cursor-pointer`}
          >
            <Icon 
              className={`h-[15px] w-[15px] transition-transform duration-200 ${
                isActive ? "scale-100 text-primary" : "scale-90 text-muted-foreground/75"
              }`} 
            />
          </button>
        );
      })}
    </div>
  );
}
