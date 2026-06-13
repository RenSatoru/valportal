import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useFavorites, type FavoriteKind } from "@/hooks/use-favorites";

interface Props {
  kind: FavoriteKind;
  uuid: string;
  name: string;
  image?: string | null;
  subtitle?: string;
  to: string;
  params?: Record<string, string>;
  imageClassName?: string;
  aspect?: "square" | "portrait" | "wide";
}

export function ItemCard({
  kind,
  uuid,
  name,
  image,
  subtitle,
  to,
  params,
  imageClassName,
  aspect = "square",
}: Props) {
  const { isFavorite, toggle } = useFavorites();
  const fav = isFavorite(kind, uuid);

  const aspectCls =
    aspect === "portrait" ? "aspect-[3/4]" : aspect === "wide" ? "aspect-video" : "aspect-square";

  return (
    <div className="group relative">
      <Link
        to={to}
        params={params as never}
        className="block overflow-hidden rounded-xl border border-border/60 bg-surface transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-neon"
      >
        <div className={cn("relative overflow-hidden bg-background/40", aspectCls)}>
          {image ? (
            <img
              src={image}
              alt={name}
              loading="lazy"
              className={cn(
                "size-full object-contain p-3 transition-transform duration-300 group-hover:scale-105",
                imageClassName,
              )}
            />
          ) : (
            <div className="grid size-full place-items-center text-xs text-muted-foreground">
              No image
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <div className="border-t border-border/60 p-3">
          <h3 className="truncate font-display text-sm font-semibold tracking-wide">{name}</h3>
          {subtitle && (
            <p className="mt-0.5 truncate text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </Link>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggle({ kind, uuid, name, image });
        }}
        aria-label={fav ? "Remove favorite" : "Add favorite"}
        className={cn(
          "absolute right-2 top-2 grid size-8 place-items-center rounded-full border border-border/60 bg-background/70 backdrop-blur transition-all hover:scale-110",
          fav ? "text-accent" : "text-muted-foreground hover:text-accent",
        )}
      >
        <Heart className={cn("size-4", fav && "fill-current")} />
      </button>
    </div>
  );
}
