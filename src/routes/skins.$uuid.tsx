import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { skinQuery } from "@/lib/api/queries";
import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/use-favorites";
import { useTrackView } from "@/hooks/use-recently-viewed";
import { useState } from "react";
import { ErrorState } from "@/components/site/error-state";

export const Route = createFileRoute("/skins/$uuid")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(skinQuery(params.uuid)),
  head: ({ params }) => ({
    meta: [{ title: "Skin — VALEX" }, { property: "og:url", content: `/skins/${params.uuid}` }],
    links: [{ rel: "canonical", href: `/skins/${params.uuid}` }],
  }),
  component: SkinDetail,
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <ErrorState error={error as Error} />
    </div>
  ),
});

function SkinDetail() {
  const { uuid } = Route.useParams();
  const { data: skin } = useQuery(skinQuery(uuid));
  const { isFavorite, toggle } = useFavorites();
  const [chromaIdx, setChromaIdx] = useState(0);
  useTrackView(
    skin
      ? {
          kind: "skins",
          uuid: skin.uuid,
          name: skin.displayName,
          image: skin.chromas?.[0]?.fullRender || skin.displayIcon,
        }
      : null,
  );

  if (!skin) return null;
  const fav = isFavorite("skins", skin.uuid);
  const chroma = skin.chromas?.[chromaIdx];
  const hero = chroma?.fullRender || skin.displayIcon;

  return (
    <article className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div
          className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-border/60 bg-surface p-8"
          style={
            skin.wallpaper
              ? { backgroundImage: `url(${skin.wallpaper})`, backgroundSize: "cover", backgroundPosition: "center" }
              : undefined
          }
        >
          <div className="absolute inset-0 bg-background/70" />
          {hero && (
            <img
              src={hero}
              alt={skin.displayName}
              className="relative z-10 max-h-full max-w-full object-contain drop-shadow-[0_0_40px_oklch(0.87_0.18_180_/_25%)]"
            />
          )}
        </div>
        <div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight">{skin.displayName}</h1>
          <button
            onClick={() =>
              toggle({
                kind: "skins",
                uuid: skin.uuid,
                name: skin.displayName,
                image: skin.chromas?.[0]?.fullRender || skin.displayIcon,
              })
            }
            className={
              "mt-6 inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold " +
              (fav ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface hover:border-accent hover:text-accent")
            }
          >
            <Heart className={"size-4 " + (fav ? "fill-current" : "")} />
            {fav ? "Favorited" : "Favorite"}
          </button>

          {skin.chromas && skin.chromas.length > 1 && (
            <section className="mt-8">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">Chromas</h2>
              <div className="flex flex-wrap gap-2">
                {skin.chromas.map((c, i) => (
                  <button
                    key={c.uuid}
                    onClick={() => setChromaIdx(i)}
                    className={
                      "rounded-md border px-3 py-2 text-xs transition-colors " +
                      (i === chromaIdx
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-surface hover:border-primary/60")
                    }
                  >
                    {c.swatch && <img src={c.swatch} alt="" className="mr-2 inline-block size-4 rounded" />}
                    {c.displayName.replace(skin.displayName, "").replace(/[()]/g, "").trim() || "Default"}
                  </button>
                ))}
              </div>
            </section>
          )}

          {skin.levels && skin.levels.length > 0 && (
            <section className="mt-8">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">Levels</h2>
              <ol className="space-y-2">
                {skin.levels.map((l, i) => (
                  <li
                    key={l.uuid}
                    className="flex items-center gap-3 rounded-md border border-border/60 bg-surface px-3 py-2"
                  >
                    <span className="grid size-6 place-items-center rounded-full bg-primary/20 text-xs font-semibold text-primary">
                      {i + 1}
                    </span>
                    <span className="text-sm">{l.displayName}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
