"use client";

import SignInForm from "@/components/sign-in-form";
import { ModeToggle } from "@/components/mode-toggle";
import { BRAND } from "@/config/branding";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-background font-marketing">
      {/* ── Left Side: Brand Editorial Panel (Hidden on Mobile) ── */}
      <div className="relative hidden w-1/2 flex-col justify-between bg-zinc-950 p-12 text-white md:flex">
        {/* Subtle grid pattern background */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" 
          aria-hidden="true" 
        />
        {/* Warm radial ambient glow */}
        <div 
          className="absolute top-1/3 left-1/4 h-[300px] w-[300px] rounded-full bg-primary/10 blur-[80px]" 
          aria-hidden="true" 
        />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-display text-lg font-bold">
            {BRAND.logo.symbol}
          </div>
          <span className="font-display text-xl font-semibold tracking-tight text-white">
            {BRAND.name}
          </span>
        </div>

        {/* Dynamic Typography Hero Quote */}
        <div className="relative z-10 my-auto max-w-lg space-y-6">
          <h1 className="font-display text-4xl lg:text-5xl font-semibold leading-tight tracking-tight text-white">
            Every founder has a story. <br />
            <span className="text-primary">We make it</span> legacy.
          </h1>
          <p className="text-sm leading-relaxed text-zinc-400">
            Kathavachak OS is the central workspace to design, edit, and organize narrative resources, client relationships, and premium copywriting workflows.
          </p>
        </div>

        {/* Testimonial Quote Footer */}
        <div className="relative z-10 border-zinc-800 border-t pt-6">
          <blockquote className="space-y-2">
            <p className="text-xs italic leading-relaxed text-zinc-300">
              "The storytelling format helped us distill our start-up's mission into clear, high-impact content. It transformed how our clients perceive our brand."
            </p>
            <footer className="text-[10px] text-zinc-500 font-semibold tracking-wider uppercase">
              Founder & Partner, Acme Ventures
            </footer>
          </blockquote>
        </div>
      </div>

      {/* ── Right Side: Dynamic Form Container (Mobile Friendly) ── */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-background relative">
        {/* Absolute top header for utility controls */}
        <div className="absolute top-6 right-6 flex items-center gap-3">
          <span className="text-xs text-muted-foreground hidden sm:inline">Theme</span>
          <ModeToggle />
        </div>

        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          {/* Logo representation on mobile */}
          <div className="flex items-center justify-center gap-3 md:hidden mb-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-display text-lg font-bold">
              {BRAND.logo.symbol}
            </div>
            <span className="font-display text-xl font-semibold tracking-tight text-foreground">
              {BRAND.name}
            </span>
          </div>

          <div className="space-y-2 text-center md:text-left">
            <h2 className="font-display text-2xl lg:text-3xl font-bold tracking-tight text-foreground">
              Welcome back
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Enter your credentials to manage your storytelling operations.
            </p>
          </div>

          {/* Form wrapper */}
          <div className="mt-8 rounded-2xl border border-border/50 bg-card/45 p-6 sm:p-8 shadow-xs backdrop-blur-xs">
            <SignInForm />
          </div>
        </div>
      </div>
    </div>
  );
}
