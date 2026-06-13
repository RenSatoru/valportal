import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { weaponQuery } from "@/lib/api/queries";
import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/use-favorites";
import { useTrackView } from "@/hooks/use-recently-viewed";
import { ErrorState } from "@/components/site/error-state";
import { formatNumber } from "@/lib/format";

export const Route = createFileRoute("/weapons/$uuid")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(weaponQuery(params.uuid)),
  head: ({ params }) => ({
    meta: [{ title: "Weapon — VALEX" }, { property: "og:url", content: `/weapons/${params.uuid}` }],
    links: [{ rel: "canonical", href: `/weapons/${params.uuid}` }],
  }),
  component: WeaponDetail,
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <ErrorState error={error as Error} />
    </div>
  ),
});

function WeaponDetail() {
  const { uuid } = Route.useParams();
  const { data: weapon } = useQuery(weaponQuery(uuid));
  const { isFavorite, toggle } = useFavorites();
  useTrackView(
    weapon ? { kind: "weapons", uuid: weapon.uuid, name: weapon.displayName, image: weapon.displayIcon } : null,
  );

  if (!weapon) return null;
  const fav = isFavorite("weapons", weapon.uuid);
  const stats = weapon.weaponStats;

  return (
    <article className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
        <div className="flex items-center justify-center rounded-2xl border border-border/60 bg-surface p-10">
          {weapon.displayIcon && (
            <img
              src={weapon.displayIcon}
              alt={weapon.displayName}
              className="max-h-[400px] w-full object-contain drop-shadow-[0_0_40px_oklch(0.87_0.18_180_/_25%)]"
            />
          )}
        </div>
        <div>
          {weapon.shopData?.categoryText && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {weapon.shopData.categoryText}
            </p>
          )}
          <h1 className="mt-2 font-display text-5xl font-extrabold tracking-tight">{weapon.displayName}</h1>
          {weapon.shopData?.cost ? (
            <p className="mt-3 font-display text-2xl text-accent">{formatNumber(weapon.shopData.cost)}¢</p>
          ) : (
            <p className="mt-3 text-muted-foreground">Free</p>
          )}

          <button
            onClick={() =>
              toggle({ kind: "weapons", uuid: weapon.uuid, name: weapon.displayName, image: weapon.displayIcon })
            }
            className={
              "mt-6 inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold " +
              (fav ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface hover:border-accent hover:text-accent")
            }
          >
            <Heart className={"size-4 " + (fav ? "fill-current" : "")} />
            {fav ? "Favorited" : "Favorite"}
          </button>

          {stats && (
            <div className="mt-8 grid grid-cols-2 gap-3">
              <Stat label="Fire rate" value={stats.fireRate} suffix="/s" />
              <Stat label="Magazine" value={stats.magazineSize} />
              <Stat label="Run speed" value={stats.runSpeedMultiplier} />
              <Stat label="Equip time" value={stats.equipTimeSeconds} suffix="s" />
              <Stat label="Reload" value={stats.reloadTimeSeconds} suffix="s" />
            </div>
          )}
        </div>
      </div>

      {stats?.damageRanges && stats.damageRanges.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 font-display text-xl font-bold">Damage</h2>
          <div className="overflow-hidden rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-surface-elevated text-left text-xs uppercase tracking-widest text-muted-foreground">
                <tr>
                  <th className="px-4 py-2">Range (m)</th>
                  <th className="px-4 py-2 text-accent">Head</th>
                  <th className="px-4 py-2 text-primary">Body</th>
                  <th className="px-4 py-2">Leg</th>
                </tr>
              </thead>
              <tbody className="bg-surface">
                {stats.damageRanges.map((r, i) => (
                  <tr key={i} className="border-t border-border/60">
                    <td className="px-4 py-2 tabular-nums">
                      {r.rangeStartMeters} – {r.rangeEndMeters}
                    </td>
                    <td className="px-4 py-2 tabular-nums text-accent">{r.headDamage}</td>
                    <td className="px-4 py-2 tabular-nums text-primary">{r.bodyDamage}</td>
                    <td className="px-4 py-2 tabular-nums">{r.legDamage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {weapon.skins && weapon.skins.length > 0 && (
        <section className="mt-12">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="font-display text-xl font-bold">Skins</h2>
            <span className="text-xs text-muted-foreground">{weapon.skins.length}</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {weapon.skins.slice(0, 24).map((s) => {
              const img = s.chromas?.[0]?.fullRender || s.displayIcon;
              return (
                <Link
                  key={s.uuid}
                  to="/skins/$uuid"
                  params={{ uuid: s.uuid }}
                  className="group block overflow-hidden rounded-xl border border-border/60 bg-surface hover:border-primary/60 hover:shadow-neon"
                >
                  <div className="aspect-video bg-background/40 p-3">
                    {img && <img src={img} alt={s.displayName} loading="lazy" className="size-full object-contain" />}
                  </div>
                  <div className="border-t border-border/60 px-3 py-2">
                    <p className="truncate text-sm font-medium">{s.displayName}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}

function Stat({ label, value, suffix }: { label: string; value?: number; suffix?: string }) {
  return (
    <div className="rounded-lg border border-border/60 bg-surface p-3">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-lg tabular-nums">
        {value ?? "—"}
        {value !== undefined && suffix}
      </p>
    </div>
  );
}
