import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { spraysQuery } from "@/lib/api/queries";
import { PageHeader } from "@/components/site/page-header";
import { CollectionToolbar } from "@/components/site/collection-toolbar";
import { CardGrid } from "@/components/site/card-grid";
import { ItemCard } from "@/components/site/item-card";
import { LoadingGrid } from "@/components/site/loading-grid";
import { ErrorState, EmptyState } from "@/components/site/error-state";
import { Pagination } from "@/components/site/pagination";
import { useCollection } from "@/hooks/use-collection";

export const Route = createFileRoute("/sprays")({
  head: () => ({
    meta: [
      { title: "Sprays — VALEX" },
      { name: "description", content: "Browse every Valorant spray." },
      { property: "og:title", content: "Sprays — VALEX" },
      { property: "og:description", content: "Every Valorant spray." },
      { property: "og:url", content: "/sprays" },
    ],
    links: [{ rel: "canonical", href: "/sprays" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(spraysQuery()),
  component: SpraysPage,
});

function SpraysPage() {
  const { data, isLoading, error, refetch } = useQuery(spraysQuery());
  const col = useCollection({
    items: data,
    searchFields: [(s) => s.displayName],
    sorters: { name: (a, b) => a.displayName.localeCompare(b.displayName) },
    defaultSort: "name",
    pageSize: 30,
    extraFilter: (s) => !!(s.fullTransparentIcon || s.fullIcon || s.displayIcon),
  });
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader eyebrow="Tags" title="Sprays" description="Every Valorant spray you can pin to a wall." />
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
          {col.paged.map((s) => (
            <ItemCard
              key={s.uuid}
              kind="sprays"
              uuid={s.uuid}
              name={s.displayName}
              image={s.fullTransparentIcon || s.fullIcon || s.displayIcon}
              to="/sprays/$uuid"
              params={{ uuid: s.uuid }}
            />
          ))}
        </CardGrid>
      )}
      <Pagination page={col.page} pageCount={col.pageCount} onPage={col.setPage} />
    </div>
  );
}
