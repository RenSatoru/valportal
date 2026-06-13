import { Link } from "@tanstack/react-router";
import { Heart, GitCompareArrows, Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/agents", label: "Agents" },
  { to: "/weapons", label: "Weapons" },
  { to: "/skins", label: "Skins" },
  { to: "/maps", label: "Maps" },
  { to: "/player-cards", label: "Cards" },
  { to: "/sprays", label: "Sprays" },
  { to: "/buddies", label: "Buddies" },
  { to: "/titles", label: "Titles" },
  { to: "/seasons", label: "Seasons" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-widest">
          <span className="inline-block size-2.5 rounded-full bg-primary shadow-neon" />
          <span className="text-glow-neon">VAL</span>
          <span className="text-accent text-glow-magenta">EX</span>
        </Link>

        <nav className="ml-4 hidden flex-1 items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground"
              activeProps={{ className: "text-primary bg-surface-elevated" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Link
            to="/search"
            className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-primary"
            aria-label="Search"
          >
            <Search className="size-4" />
          </Link>
          <Link
            to="/compare"
            className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-primary"
            aria-label="Compare"
          >
            <GitCompareArrows className="size-4" />
          </Link>
          <Link
            to="/favorites"
            className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-accent"
            aria-label="Favorites"
          >
            <Heart className="size-4" />
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            className="ml-1 flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>
      <div
        className={cn(
          "overflow-hidden border-t border-border/60 lg:hidden",
          open ? "max-h-96" : "max-h-0",
        )}
      >
        <nav className="grid grid-cols-3 gap-1 p-3 sm:grid-cols-4">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-center text-sm text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
              activeProps={{ className: "text-primary bg-surface-elevated" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
