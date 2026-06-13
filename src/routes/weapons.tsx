import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { weaponsQuery } from "@/lib/api/queries";
import { PageHeader } from "@/components/site/page-header";
import { CollectionToolbar } from "@/components/site/collection-toolbar";
import { CardGrid } from "@/components/site/card-grid";
import { ItemCard } from "@/components/site/item-card";
import { LoadingGrid } from "@/components/site/loading-grid";
import { ErrorState, EmptyState } from "@/components/site/error-state";
import { Pagination } from "@/components/site/pagination";
import { useCollection } from "@/hooks/use-collection";

export const Route = createFileRoute("/weapons")({
  head: () => ({
    meta: [
      { title: "Weapons — VALEX" },
      { name: "description", content: "Browse every Valorant weapon with stats and shop info." },
      { property: "og:title", content: "Weapons — VALEX" },
      { property: "og:description", content: "Every Valorant weapon." },
      { property: "og:url", content: "/weapons" },
    ],
    links: [{ rel: "canonical", href: "/weapons" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(weaponsQuery()),
  component: WeaponsPage,
});

function WeaponsPage() {
  const { data, isLoading, error, refetch } = useQuery(weaponsQuery());
  const col = useCollection({
    items: data,
    searchFields: [(w) => w.displayName, (w) => w.shopData?.categoryText],
    sorters: {
      name: (a, b) => a.displayName.localeCompare(b.displayName),
      cost: (a, b) => (a.shopData?.cost ?? 0) - (b.shopData?.cost ?? 0),
      costDesc: (a, b) => (b.shopData?.cost ?? 0) - (a.shopData?.cost ?? 0),
    },
    defaultSort: "name",
    pageSize: 24,
  });
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader eyebrow="Arsenal" title="Weapons" description="Every Valorant weapon with cost and category." />
      <CollectionToolbar
        query={col.query}
        onQuery={col.setQuery}
        sort={col.sort}
        onSort={col.setSort}
        sortOptions={[
          { value: "name", label: "Name (A→Z)" },
          { value: "cost", label: "Cost (low→high)" },
          { value: "costDesc", label: "Cost (high→low)" },
        ]}
        total={data?.length ?? 0}
        filtered={col.filtered.length}
      />
      {isLoading && <LoadingGrid aspect="wide" />}
      {error && <ErrorState error={error as Error} onRetry={() => refetch()} />}
      {!isLoading && !error && col.paged.length === 0 && <EmptyState />}
      {!isLoading && !error && col.paged.length > 0 && (
        <CardGrid>
          {col.paged.map((w) => (
            <ItemCard
              key={w.uuid}
              kind="weapons"
              uuid={w.uuid}
              name={w.displayName}
              subtitle={
                w.shopData?.cost
                  ? `${w.shopData.categoryText ?? ""} · ${w.shopData.cost}¢`
                  : w.shopData?.categoryText || "Free"
              }
              image={w.displayIcon}
              to="/weapons/$uuid"
              params={{ uuid: w.uuid }}
            />
          ))}
        </CardGrid>
      )}
      <Pagination page={col.page} pageCount={col.pageCount} onPage={col.setPage} />
    </div>
  );
}
