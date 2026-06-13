import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { playerCardsQuery } from "@/lib/api/queries";
import { PageHeader } from "@/components/site/page-header";
import { CollectionToolbar } from "@/components/site/collection-toolbar";
import { ItemCard } from "@/components/site/item-card";
import { LoadingGrid } from "@/components/site/loading-grid";
import { ErrorState, EmptyState } from "@/components/site/error-state";
import { Pagination } from "@/components/site/pagination";
import { useCollection } from "@/hooks/use-collection";

export const Route = createFileRoute("/player-cards")({
  head: () => ({
    meta: [
      { title: "Player Cards — VALEX" },
      { name: "description", content: "Browse every Valorant player card." },
      { property: "og:title", content: "Player Cards — VALEX" },
      { property: "og:description", content: "Every Valorant player card." },
      { property: "og:url", content: "/player-cards" },
    ],
    links: [{ rel: "canonical", href: "/player-cards" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(playerCardsQuery()),
  component: CardsPage,
});

function CardsPage() {
  const { data, isLoading, error, refetch } = useQuery(playerCardsQuery());
  const col = useCollection({
    items: data,
    searchFields: [(c) => c.displayName],
    sorters: { name: (a, b) => a.displayName.localeCompare(b.displayName) },
    defaultSort: "name",
    pageSize: 36,
    extraFilter: (c) => !!(c.largeArt || c.displayIcon),
  });
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader eyebrow="Profile" title="Player Cards" description="Every Valorant player card." />
      <CollectionToolbar
        query={col.query}
        onQuery={col.setQuery}
        sort={col.sort}
        onSort={col.setSort}
        sortOptions={[{ value: "name", label: "Name (A→Z)" }]}
        total={data?.length ?? 0}
        filtered={col.filtered.length}
      />
      {isLoading && <LoadingGrid aspect="portrait" />}
      {error && <ErrorState error={error as Error} onRetry={() => refetch()} />}
      {!isLoading && !error && col.paged.length === 0 && <EmptyState />}
      {!isLoading && !error && col.paged.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {col.paged.map((c) => (
            <ItemCard
              key={c.uuid}
              kind="player-cards"
              uuid={c.uuid}
              name={c.displayName}
              image={c.largeArt || c.displayIcon}
              aspect="portrait"
              to="/player-cards/$uuid"
              params={{ uuid: c.uuid }}
              imageClassName="object-cover p-0"
            />
          ))}
        </div>
      )}
      <Pagination page={col.page} pageCount={col.pageCount} onPage={col.setPage} />
    </div>
  );
}
