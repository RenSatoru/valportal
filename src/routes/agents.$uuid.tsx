import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { agentQuery } from "@/lib/api/queries";
import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/use-favorites";
import { useTrackView } from "@/hooks/use-recently-viewed";
import { LoadingGrid } from "@/components/site/loading-grid";
import { ErrorState } from "@/components/site/error-state";

export const Route = createFileRoute("/agents/$uuid")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(agentQuery(params.uuid)),
  head: ({ params }) => ({
    meta: [
      { title: `Agent — VALEX` },
      { property: "og:url", content: `/agents/${params.uuid}` },
    ],
    links: [{ rel: "canonical", href: `/agents/${params.uuid}` }],
  }),
  component: AgentDetail,
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <ErrorState error={error as Error} />
    </div>
  ),
  pendingComponent: () => (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <LoadingGrid count={4} />
    </div>
  ),
});

function AgentDetail() {
  const { uuid } = Route.useParams();
  const { data: agent } = useQuery(agentQuery(uuid));
  const { isFavorite, toggle } = useFavorites();

  useTrackView(
    agent
      ? { kind: "agents", uuid: agent.uuid, name: agent.displayName, image: agent.displayIcon }
      : null,
  );

  if (!agent) return null;
  const fav = isFavorite("agents", agent.uuid);
  const bg = agent.backgroundGradientColors?.[0];

  return (
    <article>
      <section
        className="relative overflow-hidden border-b border-border/60"
        style={
          bg
            ? {
                backgroundImage: `linear-gradient(135deg, #${bg}55, transparent 60%)`,
              }
            : undefined
        }
      >
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-[1fr_400px] md:py-20">
          <div>
            {agent.role && (
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
                {agent.role.displayIcon && (
                  <img src={agent.role.displayIcon} alt="" className="size-3" />
                )}
                {agent.role.displayName}
              </div>
            )}
            <h1 className="font-display text-5xl font-extrabold tracking-tight sm:text-7xl">
              {agent.displayName}
            </h1>
            {agent.description && (
              <p className="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
                {agent.description}
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-2">
              <button
                onClick={() =>
                  toggle({ kind: "agents", uuid: agent.uuid, name: agent.displayName, image: agent.displayIcon })
                }
                className={
                  "inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition-colors " +
                  (fav
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-surface hover:border-accent hover:text-accent")
                }
              >
                <Heart className={"size-4 " + (fav ? "fill-current" : "")} />
                {fav ? "Favorited" : "Favorite"}
              </button>
              <Link
                to="/agents"
                className="inline-flex items-center rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium hover:bg-surface-elevated"
              >
                All agents
              </Link>
            </div>
          </div>
          <div className="relative">
            {(agent.fullPortrait || agent.bustPortrait) && (
              <img
                src={agent.fullPortrait || agent.bustPortrait || ""}
                alt={agent.displayName}
                className="mx-auto w-full max-w-md drop-shadow-[0_0_40px_oklch(0.87_0.18_180_/_30%)]"
              />
            )}
          </div>
        </div>
      </section>

      {agent.abilities && agent.abilities.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12">
          <h2 className="mb-6 font-display text-2xl font-bold">Abilities</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {agent.abilities.map((ab, i) => (
              <div
                key={i}
                className="rounded-xl border border-border/60 bg-surface p-5 transition-colors hover:border-primary/60"
              >
                <div className="flex items-center gap-3">
                  {ab.displayIcon && (
                    <div className="grid size-12 place-items-center rounded-md bg-background/60">
                      <img src={ab.displayIcon} alt="" className="size-8 object-contain" />
                    </div>
                  )}
                  <div>
                    <p className="text-xs uppercase tracking-widest text-primary">{ab.slot}</p>
                    <h3 className="font-display font-semibold">{ab.displayName}</h3>
                  </div>
                </div>
                {ab.description && (
                  <p className="mt-3 text-sm text-muted-foreground">{ab.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
