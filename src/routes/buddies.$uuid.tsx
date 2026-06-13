import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { buddyQuery } from "@/lib/api/queries";
import { useTrackView } from "@/hooks/use-recently-viewed";
import { useFavorites } from "@/hooks/use-favorites";
import { Heart } from "lucide-react";
import { ErrorState } from "@/components/site/error-state";

export const Route = createFileRoute("/buddies/$uuid")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(buddyQuery(params.uuid)),
  head: ({ params }) => ({
    meta: [{ title: "Buddy — VALEX" }, { property: "og:url", content: `/buddies/${params.uuid}` }],
    links: [{ rel: "canonical", href: `/buddies/${params.uuid}` }],
  }),
  component: BuddyDetail,
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <ErrorState error={error as Error} />
    </div>
  ),
});

function BuddyDetail() {
  const { uuid } = Route.useParams();
  const { data: buddy } = useQuery(buddyQuery(uuid));
  const { isFavorite, toggle } = useFavorites();
  useTrackView(
    buddy ? { kind: "buddies", uuid: buddy.uuid, name: buddy.displayName, image: buddy.displayIcon } : null,
  );
  if (!buddy) return null;
  const fav = isFavorite("buddies", buddy.uuid);
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <div className="grid aspect-square place-items-center rounded-2xl border border-border/60 bg-surface p-12">
        {buddy.displayIcon && <img src={buddy.displayIcon} alt={buddy.displayName} className="max-h-full" />}
      </div>
      <div className="mt-6 flex items-center justify-between">
        <h1 className="font-display text-3xl font-extrabold tracking-tight">{buddy.displayName}</h1>
        <button
          onClick={() => toggle({ kind: "buddies", uuid: buddy.uuid, name: buddy.displayName, image: buddy.displayIcon })}
          className={
            "inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold " +
            (fav ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface hover:border-accent hover:text-accent")
          }
        >
          <Heart className={"size-4 " + (fav ? "fill-current" : "")} /> {fav ? "Favorited" : "Favorite"}
        </button>
      </div>
    </article>
  );
}
