import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ModeToggle } from "@/components/mode-toggle";

export const metadata: Metadata = {
  title: {
    default: "Kathavachak — We Tell Stories. You Leave Legacy.",
    template: "%s | Kathavachak",
  },
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-marketing">
      {/* ── Public Nav ── */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          {/* Wordmark */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-display text-xl tracking-tight text-foreground group-hover:text-primary transition-colors duration-200">
              Kathavachak
            </span>
          </Link>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <Link href="/#about" className="hover:text-foreground transition-colors duration-200">
              About
            </Link>
            <Link href="/#services" className="hover:text-foreground transition-colors duration-200">
              Services
            </Link>
            <Link href="/#process" className="hover:text-foreground transition-colors duration-200">
              Process
            </Link>
            <Link href="/#faq" className="hover:text-foreground transition-colors duration-200">
              FAQ
            </Link>
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <ModeToggle />
            <Link
              href="/login"
              className="hidden sm:inline-flex text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Team Login
            </Link>
            <Link
              href="/#start"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* ── Page Content ── */}
      <main className="flex-1">{children}</main>

      {/* ── Footer ── */}
      <footer className="border-t border-border/60 bg-background">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1">
              <p className="font-display text-lg text-foreground">Kathavachak</p>
              <p className="text-sm text-muted-foreground">
                We Tell Stories. You Leave Legacy.
              </p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-1">
              <p className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} Kathavachak. All rights reserved.
              </p>
              <p className="text-xs text-muted-foreground">
                Built with care in India.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
