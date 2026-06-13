import { createFileRoute, notFound } from "@tanstack/react-router";
import { skinQuery } from "@/lib/api/queries";
import { Heart, ExternalLink } from "lucide-react";
import { useFavorites } from "@/hooks/use-favorites";
import { useTrackView } from "@/hooks/use-recently-viewed";
import { useState } from "react";
import { ErrorState } from "@/components/site/error-state";

export const Route = createFileRoute("/skins/$uuid")({
  loader: async ({ context, params }) => {
    const skin = await context.queryClient.ensureQueryData(skinQuery(params.uuid));
    if (!skin) {
      throw notFound();
    }
    return skin;
  },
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
  const skin = Route.useLoaderData();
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
  const fav = isFavorite("skins", skin.uuid);
  const chroma = skin.chromas?.[chromaIdx];
  const hero = chroma?.fullRender || skin.displayIcon;
  const heroVideo = chroma?.streamedVideo || skin.levels?.find((level) => level.streamedVideo)?.streamedVideo;
  const baseName = skin.displayName.split(" ").at(-1) || skin.displayName;
  const chromaLabel =
    chroma?.displayName
      .replace(skin.displayName, "")
      .replace(/[()]/g, "")
      .replace(/\s+/g, " ")
      .trim() || "Default";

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
          {heroVideo ? (
            <video
              key={heroVideo}
              src={heroVideo}
              poster={hero || skin.wallpaper || undefined}
              controls
              playsInline
              className="relative z-10 max-h-full max-w-full rounded-xl object-contain shadow-neon"
            />
          ) : hero && (
            <img
              src={hero}
              alt={skin.displayName}
              className="relative z-10 max-h-full max-w-full object-contain drop-shadow-[0_0_40px_oklch(0.87_0.18_180_/_25%)]"
            />
          )}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Weapon Skin</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight">{skin.displayName}</h1>
          <p className="mt-2 text-sm text-muted-foreground">Weapon: {baseName}</p>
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

          <section className="mt-8 grid gap-3 sm:grid-cols-2">
            <MetaCard label="Theme UUID" value={skin.themeUuid} />
            <MetaCard label="Content Tier UUID" value={skin.contentTierUuid} />
            <MetaCard label="Asset Path" value={skin.assetPath} className="sm:col-span-2" />
            <MetaCard label="Selected Chroma" value={chromaLabel} />
            <MetaCard label="Has Video" value={heroVideo ? "Yes" : "No"} />
          </section>

          {skin.displayIcon && (
            <section className="mt-8">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">Assets</h2>
              <div className="flex flex-wrap gap-2 text-sm">
                <AssetLink href={skin.displayIcon} label="Display icon" />
                {skin.wallpaper && <AssetLink href={skin.wallpaper} label="Wallpaper" />}
                {hero && <AssetLink href={hero} label="Current render" />}
                {heroVideo && <AssetLink href={heroVideo} label="Current video" />}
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
                    className="rounded-md border border-border/60 bg-surface px-3 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid size-6 place-items-center rounded-full bg-primary/20 text-xs font-semibold text-primary">
                        {i + 1}
                      </span>
                      <span className="text-sm">{l.displayName}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                      {l.levelItem && <span className="rounded bg-background/50 px-2 py-1">{l.levelItem}</span>}
                      {l.assetPath && <span className="rounded bg-background/50 px-2 py-1">{l.assetPath}</span>}
                    </div>
                    {(l.displayIcon || l.streamedVideo) && (
                      <div className="mt-3 flex flex-wrap gap-2 text-sm">
                        {l.displayIcon && <AssetLink href={l.displayIcon} label="Level icon" />}
                        {l.streamedVideo && <AssetLink href={l.streamedVideo} label="Level video" />}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </div>

      {skin.chromas && skin.chromas.length > 0 && (
        <section className="mt-12">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="font-display text-xl font-bold">All chromas</h2>
            <span className="text-xs text-muted-foreground">{skin.chromas.length}</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {skin.chromas.map((c, i) => {
              const render = c.fullRender || c.displayIcon;
              const swatchLabel =
                c.displayName.replace(skin.displayName, "").replace(/[()]/g, "").replace(/\s+/g, " ").trim() ||
                `Default ${i + 1}`;
              return (
                <div key={c.uuid} className="overflow-hidden rounded-xl border border-border/60 bg-surface">
                  <div className="relative aspect-video bg-background/40 p-4">
                    {render ? <img src={render} alt={c.displayName} className="size-full object-contain" /> : null}
                  </div>
                  <div className="space-y-3 border-t border-border/60 p-4">
                    <div>
                      <h3 className="font-display text-sm font-semibold tracking-wide">{swatchLabel}</h3>
                      <p className="mt-1 break-all text-xs text-muted-foreground">{c.uuid}</p>
                    </div>
                    {c.swatch && (
                      <div className="flex items-center gap-3">
                        <img src={c.swatch} alt="" className="size-10 rounded-md border border-border/60 object-cover" />
                        <span className="text-xs text-muted-foreground">Swatch preview</span>
                      </div>
                    )}
                    {c.assetPath && <p className="break-all text-xs text-muted-foreground">{c.assetPath}</p>}
                    <div className="flex flex-wrap gap-2 text-sm">
                      {c.displayIcon && <AssetLink href={c.displayIcon} label="Display icon" />}
                      {c.fullRender && <AssetLink href={c.fullRender} label="Full render" />}
                      {c.swatch && <AssetLink href={c.swatch} label="Swatch" />}
                      {c.streamedVideo && <AssetLink href={c.streamedVideo} label="Video" />}
                    </div>
                    {c.streamedVideo && (
                      <video
                        src={c.streamedVideo}
                        controls
                        playsInline
                        className="w-full rounded-lg border border-border/60 bg-background"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}

function MetaCard({ label, value, className }: { label: string; value?: string | null; className?: string }) {
  return (
    <div className={"rounded-lg border border-border/60 bg-surface p-3 " + (className || "")}>
      <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-1 break-all text-sm">{value || "—"}</p>
    </div>
  );
}

function AssetLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 rounded-md border border-border/60 bg-background/50 px-3 py-1.5 text-xs hover:border-primary/60 hover:text-primary"
    >
      {label}
      <ExternalLink className="size-3" />
    </a>
  );
}
