import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { MusicToggle } from "./MusicToggle";

const NAV_ITEMS: { label: string; to: string }[] = [
  { label: "Home", to: "/" },
  { label: "The Journey", to: "/journey" },
  { label: "Gallery", to: "/gallery" },
  { label: "Founder's Collection", to: "/collection" },
  { label: "The Atelier", to: "/store" },
  { label: "About", to: "/about" },
  { label: "Settings", to: "/settings" },
];

/** Shared chrome: fixed gold-trimmed header + slide-in mobile menu. */
export function Layout() {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const location = useLocation();
  const isLanding = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="relative min-h-screen cosmic-bg">
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700",
          scrolled || !isLanding
            ? "border-b border-border/60 bg-background/70 backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
          <Link to="/" className="group flex items-center gap-3">
            <RoseMark className="h-7 w-7 text-gold transition-transform duration-700 group-hover:rotate-[20deg]" />
            <span className="font-display text-base font-semibold uppercase tracking-luxe text-foreground md:text-lg">
              Black Rose
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.slice(1).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "relative font-smallcaps text-[0.74rem] uppercase tracking-[0.2em] transition-colors",
                    isActive
                      ? "text-gold"
                      : "text-muted-foreground hover:text-foreground",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <MusicToggle className="hidden sm:flex" />
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 text-foreground transition-colors hover:border-primary/60 lg:hidden"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="gold-hairline opacity-60" />
      </header>

      {/* Mobile slide-in menu */}
      <div
        className={cn(
          "fixed inset-0 z-[60] transition-opacity duration-500 lg:hidden",
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        <aside
          className={cn(
            "absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col border-l border-border/60 bg-background/95 px-7 pb-10 pt-7 shadow-2xl transition-transform duration-500",
            menuOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="mb-10 flex items-center justify-between">
            <span className="font-display text-sm uppercase tracking-luxe text-gold">
              Menu
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "border-b border-border/30 py-4 font-display text-lg uppercase tracking-[0.18em] transition-colors",
                    isActive ? "text-gold" : "text-foreground/85 hover:text-gold",
                  )
                }
                style={{ transitionDelay: `${i * 30}ms` }}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto pt-8">
            <MusicToggle />
          </div>
        </aside>
      </div>

      <main className="relative">
        <Outlet />
      </main>

      {!isLanding && <SiteFooter />}
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="relative border-t border-border/50 px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 text-center">
        <RoseMark className="h-6 w-6 text-gold/80" />
        <p className="font-display text-xs uppercase tracking-luxe text-muted-foreground">
          Black Rose — Remastered Visual Edition
        </p>
        <p className="max-w-md text-sm italic text-muted-foreground/70">
          A living digital art book. The book remains the center; everything else
          supports the journey.
        </p>
      </div>
    </footer>
  );
}

/** Minimal engraved rose emblem used across the chrome. */
export function RoseMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 2.5c2.6 1.2 3.4 4 2.3 6.2 1.9-.6 3.8.4 4.4 2.4-2 .9-3.6.3-4.6-1 .8 1.9.2 4-1.6 5.2 0 0-.9-2-.5-3.7-1 1.5-2.9 2-4.6 1.2 0 0 .6-2 2.1-2.8-1.9.3-3.6-.7-4.1-2.6 2-.7 3.7 0 4.6 1.4-1.1-2.1-.4-5 2-6.9Z"
        fill="currentColor"
      />
      <path
        d="M12 13.5c0 4 0 6 0 8M8.5 19c1.5-.6 2.4-.5 3.5-.5M15.5 17.5c-1.4.3-2.4.6-3.5 1"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
