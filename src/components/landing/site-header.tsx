"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Check } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/landing/container";
import { ThemeToggle } from "@/components/theme-toggle";
import { navLinks } from "@/lib/landing-content";
import { organization } from "@/lib/organization";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2.5 sm:px-6 sm:pt-3">
      <Container className="px-0">
        <div
          className={cn(
            "mx-auto flex h-[4.25rem] w-full max-w-6xl items-center justify-between rounded-4xl border px-3 sm:px-4",
            "text-zinc-100 backdrop-blur-xl transition-all duration-300",
            scrolled
              ? "border-white/10 bg-zinc-950/45 shadow-[0_8px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)]"
              : "border-white/10 bg-zinc-950/75 shadow-[0_8px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]"
          )}
        >
          {/* Compact Brand Lockup */}
          <Link
            href="/"
            onClick={closeMenu}
            className="group flex items-center gap-2 rounded-full py-1 pl-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-white text-zinc-950 shadow-sm transition-transform duration-200 group-hover:scale-105">
              <Check className="size-3.5 stroke-[3]" aria-hidden="true" />
            </span>
            <span className="text-[13px] font-semibold tracking-tight text-white">
              {organization.name ?? "Certiverify"}
            </span>
          </Link>

          {/* Desktop Navigation + Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <nav aria-label="Main" className="flex items-center gap-0.5">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-[13px] font-medium text-zinc-300 transition-colors duration-200",
                    "hover:bg-white/10 hover:text-white"
                  )}
                >
                  {label}
                </Link>
              ))}
            </nav>

            <span className="h-4 w-px bg-white/15" aria-hidden="true" />

            <div className="flex items-center gap-1.5">
              <div className="flex items-center justify-center text-zinc-300 [&_button]:size-8 [&_button]:rounded-full [&_button]:text-zinc-300 [&_button:hover]:bg-white/10 [&_button:hover]:text-white [&_svg]:size-4">
                <ThemeToggle />
              </div>

              <Link
                href="/login"
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "h-8 rounded-full bg-white px-4 text-[13px] font-semibold text-zinc-950 shadow-sm transition-all duration-200",
                  "hover:bg-zinc-200 active:scale-95"
                )}
              >
                Login
              </Link>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-1 md:hidden">
            <div className="text-zinc-300 [&_button]:size-8 [&_button]:rounded-full [&_button]:text-zinc-300 [&_button:hover]:bg-white/10 [&_svg]:size-4">
              <ThemeToggle />
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8 rounded-full text-zinc-200 hover:bg-white/10 hover:text-white"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </Button>
          </div>
        </div>

        {/* Compact Black Mobile Dropdown */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className={cn(
              "mx-auto mt-2 w-full max-w-6xl overflow-hidden rounded-2xl border p-2 md:hidden",
              "border-white/10 bg-zinc-950/70 text-zinc-100 shadow-2xl",
              "backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200"
            )}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-0.5">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  className="rounded-xl px-3.5 py-2 text-[13px] font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {label}
                </Link>
              ))}
            </nav>

            <div className="mt-2 border-t border-white/10 pt-2">
              <Link
                href="/login"
                onClick={closeMenu}
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "h-9 w-full rounded-xl bg-white text-[13px] font-semibold text-zinc-950 hover:bg-zinc-200"
                )}
              >
                Login
              </Link>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}