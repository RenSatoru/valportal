import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { buddiesQuery } from "@/lib/api/queries";
import { PageHeader } from "@/components/site/page-header";
import { CollectionToolbar } from "@/components/site/collection-toolbar";
import { CardGrid } from "@/components/site/card-grid";
import { ItemCard } from "@/components/site/item-card";
import { LoadingGrid } from "@/components/site/loading-grid";
import { ErrorState, EmptyState } from "@/components/site/error-state";
import { Pagination } from "@/components/site/pagination";
import { useCollection } from "@/hooks/use-collection";

export const Route = createFileRoute("/buddies")({
  head: () => ({
    meta: [
      { title: "Buddies — VALEX" },
      { name: "description", content: "Browse every Valorant weapon buddy." },
      { property: "og:title", content: "Buddies — VALEX" },
      { property: "og:description", content: "Every Valorant weapon buddy." },
      { property: "og:url", content: "/buddies" },
    ],
    links: [{ rel: "canonical", href: "/buddies" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(buddiesQuery()),
  component: BuddiesPage,
});

function BuddiesPage() {
  const { data, isLoading, error, refetch } = useQuery(buddiesQuery());
  const col = useCollection({
    items: data,
    searchFields: [(b) => b.displayName],
    sorters: { name: (a, b) => a.displayName.localeCompare(b.displayName) },
    defaultSort: "name",
    pageSize: 30,
    extraFilter: (b) => !!b.displayIcon,
  });
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader eyebrow="Charms" title="Buddies" description="Tiny weapon companions, indexed." />
      <CollectionToolbar
        query={col.query}
        onQuery={col.setQuery}
        sort={col.sort}
        onSort={col.setSort}
        sortOptions={[{ value: "name", label: "Name (A→Z)" }]}
        total={data?.length ?? 0}
        filtered={col.filtered.length}
      />
      {isLoading && <LoadingGrid />}
      {error && <ErrorState error={error as Error} onRetry={() => refetch()} />}
      {!isLoading && !error && col.paged.length === 0 && <EmptyState />}
      {!isLoading && !error && col.paged.length > 0 && (
        <CardGrid>
          {col.paged.map((b) => (
            <ItemCard
              key={b.uuid}
              kind="buddies"
              uuid={b.uuid}
              name={b.displayName}
              image={b.displayIcon}
              to="/buddies/$uuid"
              params={{ uuid: b.uuid }}
            />
          ))}
        </CardGrid>
      )}
      <Pagination page={col.page} pageCount={col.pageCount} onPage={col.setPage} />
    </div>
  );
}
