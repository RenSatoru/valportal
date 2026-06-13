import { createFileRoute, Link } from "@tanstack/react-router";
import { useFavorites } from "@/hooks/use-favorites";
import { PageHeader } from "@/components/site/page-header";
import { Heart, Trash2 } from "lucide-react";
import { EmptyState } from "@/components/site/error-state";
import { KIND_TO_ROUTE } from "@/lib/routes";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    meta: [
      { title: "Favorites — VALEX" },
      { name: "description", content: "Your saved Valorant items." },
      { property: "og:url", content: "/favorites" },
    ],
    links: [{ rel: "canonical", href: "/favorites" }],
  }),
  component: FavoritesPage,
});

function FavoritesPage() {
  const { items, remove } = useFavorites();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader eyebrow="Saved" title="Favorites" description="Items you've starred, stored locally on this device." />
      {items.length === 0 ? (
        <EmptyState title="No favorites yet" description="Tap the heart icon on any item to save it here." />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {items.map((it) => (
            <div
              key={`${it.kind}-${it.uuid}`}
              className="group relative overflow-hidden rounded-xl border border-border/60 bg-surface"
            >
              <Link
                to={KIND_TO_ROUTE[it.kind] as never}
                params={{ uuid: it.uuid } as never}
                className="block"
              >
                <div className="aspect-square bg-background/40 p-3">
                  {it.image ? (
                    <img src={it.image} alt={it.name} loading="lazy" className="size-full object-contain" />
                  ) : (
                    <div className="grid size-full place-items-center text-xs text-muted-foreground">
                      <Heart className="size-6" />
                    </div>
                  )}
                </div>
                <div className="border-t border-border/60 p-3">
                  <p className="truncate font-display text-sm font-semibold">{it.name}</p>
                  <p className="mt-0.5 text-xs uppercase tracking-widest text-muted-foreground">{it.kind}</p>
                </div>
              </Link>
              <button
                onClick={() => remove(it.kind, it.uuid)}
                className="absolute right-2 top-2 grid size-8 place-items-center rounded-full border border-border/60 bg-background/70 text-muted-foreground backdrop-blur transition-colors hover:text-destructive"
                aria-label="Remove"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
