import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { sprayQuery } from "@/lib/api/queries";
import { useTrackView } from "@/hooks/use-recently-viewed";
import { useFavorites } from "@/hooks/use-favorites";
import { Heart } from "lucide-react";
import { ErrorState } from "@/components/site/error-state";

export const Route = createFileRoute("/sprays/$uuid")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(sprayQuery(params.uuid)),
  head: ({ params }) => ({
    meta: [{ title: "Spray — VALEX" }, { property: "og:url", content: `/sprays/${params.uuid}` }],
    links: [{ rel: "canonical", href: `/sprays/${params.uuid}` }],
  }),
  component: SprayDetail,
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <ErrorState error={error as Error} />
    </div>
  ),
});

function SprayDetail() {
  const { uuid } = Route.useParams();
  const { data: spray } = useQuery(sprayQuery(uuid));
  const { isFavorite, toggle } = useFavorites();
  useTrackView(
    spray
      ? { kind: "sprays", uuid: spray.uuid, name: spray.displayName, image: spray.displayIcon }
      : null,
  );
  if (!spray) return null;
  const fav = isFavorite("sprays", spray.uuid);
  const hero = spray.animationGif || spray.fullTransparentIcon || spray.fullIcon || spray.displayIcon;
  return (
    <article className="mx-auto max-w-5xl px-4 py-12">
      <div className="grid gap-8 sm:grid-cols-[1fr_1fr]">
        <div className="grid aspect-square place-items-center rounded-2xl border border-border/60 bg-surface p-8">
          {hero && <img src={hero} alt={spray.displayName} className="max-h-full max-w-full" />}
        </div>
        <div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight">{spray.displayName}</h1>
          {spray.category && (
            <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-primary">
              {spray.category.split("::").pop()}
            </p>
          )}
          <button
            onClick={() => toggle({ kind: "sprays", uuid: spray.uuid, name: spray.displayName, image: spray.displayIcon })}
            className={
              "mt-6 inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold " +
              (fav ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface hover:border-accent hover:text-accent")
            }
          >
            <Heart className={"size-4 " + (fav ? "fill-current" : "")} /> {fav ? "Favorited" : "Favorite"}
          </button>
        </div>
      </div>
    </article>
  );
}
