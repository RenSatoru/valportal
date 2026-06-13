import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { playerCardQuery } from "@/lib/api/queries";
import { useTrackView } from "@/hooks/use-recently-viewed";
import { useFavorites } from "@/hooks/use-favorites";
import { Heart } from "lucide-react";
import { ErrorState } from "@/components/site/error-state";

export const Route = createFileRoute("/player-cards/$uuid")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(playerCardQuery(params.uuid)),
  head: ({ params }) => ({
    meta: [{ title: "Player Card — VALEX" }, { property: "og:url", content: `/player-cards/${params.uuid}` }],
    links: [{ rel: "canonical", href: `/player-cards/${params.uuid}` }],
  }),
  component: CardDetail,
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <ErrorState error={error as Error} />
    </div>
  ),
});

function CardDetail() {
  const { uuid } = Route.useParams();
  const { data: card } = useQuery(playerCardQuery(uuid));
  const { isFavorite, toggle } = useFavorites();
  useTrackView(
    card ? { kind: "player-cards", uuid: card.uuid, name: card.displayName, image: card.displayIcon } : null,
  );
  if (!card) return null;
  const fav = isFavorite("player-cards", card.uuid);
  return (
    <article className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        {card.wideArt && (
          <div className="overflow-hidden rounded-2xl border border-border/60 bg-surface">
            <img src={card.wideArt} alt={card.displayName} className="w-full" />
          </div>
        )}
        <div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight">{card.displayName}</h1>
          <button
            onClick={() =>
              toggle({ kind: "player-cards", uuid: card.uuid, name: card.displayName, image: card.displayIcon })
            }
            className={
              "mt-4 inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold " +
              (fav ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface hover:border-accent hover:text-accent")
            }
          >
            <Heart className={"size-4 " + (fav ? "fill-current" : "")} /> {fav ? "Favorited" : "Favorite"}
          </button>
          {card.largeArt && (
            <div className="mt-6 overflow-hidden rounded-xl border border-border/60 bg-surface">
              <img src={card.largeArt} alt="" className="w-full" />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
