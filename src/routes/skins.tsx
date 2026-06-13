import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { skinsQuery } from "@/lib/api/queries";
import { PageHeader } from "@/components/site/page-header";
import { CollectionToolbar } from "@/components/site/collection-toolbar";
import { ItemCard } from "@/components/site/item-card";
import { LoadingGrid } from "@/components/site/loading-grid";
import { ErrorState, EmptyState } from "@/components/site/error-state";
import { Pagination } from "@/components/site/pagination";
import { useCollection } from "@/hooks/use-collection";

export const Route = createFileRoute("/skins")({
  head: () => ({
    meta: [
      { title: "Weapon Skins — VALEX" },
      { name: "description", content: "Browse every Valorant weapon skin with chromas and levels." },
      { property: "og:title", content: "Weapon Skins — VALEX" },
      { property: "og:description", content: "Every Valorant weapon skin." },
      { property: "og:url", content: "/skins" },
    ],
    links: [{ rel: "canonical", href: "/skins" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(skinsQuery()),
  component: SkinsPage,
});

function SkinsPage() {
  const { data, isLoading, error, refetch } = useQuery(skinsQuery());
  const col = useCollection({
    items: data,
    searchFields: [(s) => s.displayName],
    sorters: {
      name: (a, b) => a.displayName.localeCompare(b.displayName),
    },
    defaultSort: "name",
    pageSize: 24,
    extraFilter: (s) => !!(s.chromas?.[0]?.fullRender || s.displayIcon),
  });
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader eyebrow="Collection" title="Weapon Skins" description="Every released Valorant weapon skin." />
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
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {col.paged.map((s) => (
            <ItemCard
              key={s.uuid}
              kind="skins"
              uuid={s.uuid}
              name={s.displayName}
              image={s.chromas?.[0]?.fullRender || s.displayIcon}
              aspect="wide"
              to="/skins/$uuid"
              params={{ uuid: s.uuid }}
            />
          ))}
        </div>
      )}
      <Pagination page={col.page} pageCount={col.pageCount} onPage={col.setPage} />
    </div>
  );
}
