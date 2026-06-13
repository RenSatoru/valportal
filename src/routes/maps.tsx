import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { mapsQuery } from "@/lib/api/queries";
import { PageHeader } from "@/components/site/page-header";
import { CollectionToolbar } from "@/components/site/collection-toolbar";
import { ItemCard } from "@/components/site/item-card";
import { LoadingGrid } from "@/components/site/loading-grid";
import { ErrorState, EmptyState } from "@/components/site/error-state";
import { Pagination } from "@/components/site/pagination";
import { useCollection } from "@/hooks/use-collection";

export const Route = createFileRoute("/maps")({
  head: () => ({
    meta: [
      { title: "Maps — VALEX" },
      { name: "description", content: "Every Valorant map with splash art and tactical details." },
      { property: "og:title", content: "Maps — VALEX" },
      { property: "og:description", content: "Every Valorant map." },
      { property: "og:url", content: "/maps" },
    ],
    links: [{ rel: "canonical", href: "/maps" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(mapsQuery()),
  component: MapsPage,
});

function MapsPage() {
  const { data, isLoading, error, refetch } = useQuery(mapsQuery());
  const col = useCollection({
    items: data,
    searchFields: [(m) => m.displayName, (m) => m.coordinates],
    sorters: { name: (a, b) => a.displayName.localeCompare(b.displayName) },
    defaultSort: "name",
    pageSize: 24,
    extraFilter: (m) => !!m.displayName && m.displayName !== "Range",
  });
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader eyebrow="Battlegrounds" title="Maps" description="Splash art and tactical info for every map." />
      <CollectionToolbar
        query={col.query}
        onQuery={col.setQuery}
        sort={col.sort}
        onSort={col.setSort}
        sortOptions={[{ value: "name", label: "Name (A→Z)" }]}
        total={data?.length ?? 0}
        filtered={col.filtered.length}
      />
      {isLoading && <LoadingGrid aspect="wide" />}
      {error && <ErrorState error={error as Error} onRetry={() => refetch()} />}
      {!isLoading && !error && col.paged.length === 0 && <EmptyState />}
      {!isLoading && !error && col.paged.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {col.paged.map((m) => (
            <ItemCard
              key={m.uuid}
              kind="maps"
              uuid={m.uuid}
              name={m.displayName}
              subtitle={m.coordinates}
              image={m.splash || m.listViewIcon}
              aspect="wide"
              to="/maps/$uuid"
              params={{ uuid: m.uuid }}
              imageClassName="object-cover p-0"
            />
          ))}
        </div>
      )}
      <Pagination page={col.page} pageCount={col.pageCount} onPage={col.setPage} />
    </div>
  );
}
