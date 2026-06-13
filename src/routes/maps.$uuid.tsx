import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { mapQuery } from "@/lib/api/queries";
import { useTrackView } from "@/hooks/use-recently-viewed";
import { ErrorState } from "@/components/site/error-state";

export const Route = createFileRoute("/maps/$uuid")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(mapQuery(params.uuid)),
  head: ({ params }) => ({
    meta: [{ title: "Map — VALEX" }, { property: "og:url", content: `/maps/${params.uuid}` }],
    links: [{ rel: "canonical", href: `/maps/${params.uuid}` }],
  }),
  component: MapDetail,
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <ErrorState error={error as Error} />
    </div>
  ),
});

function MapDetail() {
  const { uuid } = Route.useParams();
  const { data: map } = useQuery(mapQuery(uuid));
  useTrackView(
    map ? { kind: "maps", uuid: map.uuid, name: map.displayName, image: map.splash || map.listViewIcon } : null,
  );

  if (!map) return null;
  return (
    <article>
      <section className="relative h-[60vh] overflow-hidden border-b border-border/60">
        {map.splash && (
          <img src={map.splash} alt={map.displayName} className="absolute inset-0 size-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-10">
          {map.coordinates && (
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary">{map.coordinates}</p>
          )}
          <h1 className="font-display text-6xl font-extrabold tracking-tight sm:text-8xl">{map.displayName}</h1>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-2">
        {map.tacticalDescription && (
          <div className="rounded-xl border border-border/60 bg-surface p-6">
            <h2 className="mb-3 font-display text-lg font-bold text-primary">Tactical</h2>
            <p className="text-sm text-muted-foreground">{map.tacticalDescription}</p>
          </div>
        )}
        {map.narrativeDescription && (
          <div className="rounded-xl border border-border/60 bg-surface p-6">
            <h2 className="mb-3 font-display text-lg font-bold text-accent">Narrative</h2>
            <p className="text-sm text-muted-foreground">{map.narrativeDescription}</p>
          </div>
        )}
      </section>
      {map.displayIcon && (
        <section className="mx-auto max-w-7xl px-4 pb-16">
          <h2 className="mb-4 font-display text-xl font-bold">Minimap</h2>
          <div className="rounded-xl border border-border/60 bg-surface p-6">
            <img src={map.displayIcon} alt={`${map.displayName} minimap`} className="mx-auto max-h-[600px]" />
          </div>
        </section>
      )}
    </article>
  );
}
