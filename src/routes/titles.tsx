import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { titlesQuery } from "@/lib/api/queries";
import { PageHeader } from "@/components/site/page-header";
import { CollectionToolbar } from "@/components/site/collection-toolbar";
import { ErrorState, EmptyState } from "@/components/site/error-state";
import { Pagination } from "@/components/site/pagination";
import { useCollection } from "@/hooks/use-collection";

export const Route = createFileRoute("/titles")({
  head: () => ({
    meta: [
      { title: "Player Titles — VALEX" },
      { name: "description", content: "Browse every Valorant player title." },
      { property: "og:title", content: "Player Titles — VALEX" },
      { property: "og:description", content: "Every Valorant player title." },
      { property: "og:url", content: "/titles" },
    ],
    links: [{ rel: "canonical", href: "/titles" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(titlesQuery()),
  component: TitlesPage,
});

function TitlesPage() {
  const { data, isLoading, error, refetch } = useQuery(titlesQuery());
  const col = useCollection({
    items: data,
    searchFields: [(t) => t.displayName, (t) => t.titleText],
    sorters: {
      name: (a, b) => a.displayName.localeCompare(b.displayName),
      text: (a, b) => (a.titleText || "").localeCompare(b.titleText || ""),
    },
    defaultSort: "name",
    pageSize: 60,
    extraFilter: (t) => !!t.titleText,
  });
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <PageHeader eyebrow="Flair" title="Player Titles" description="Every unlockable Valorant title tag." />
      <CollectionToolbar
        query={col.query}
        onQuery={col.setQuery}
        sort={col.sort}
        onSort={col.setSort}
        sortOptions={[
          { value: "name", label: "Name (A→Z)" },
          { value: "text", label: "Text (A→Z)" },
        ]}
        total={data?.length ?? 0}
        filtered={col.filtered.length}
      />
      {isLoading && <div className="h-64 animate-pulse rounded-xl bg-surface" />}
      {error && <ErrorState error={error as Error} onRetry={() => refetch()} />}
      {!isLoading && !error && col.paged.length === 0 && <EmptyState />}
      {!isLoading && !error && col.paged.length > 0 && (
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {col.paged.map((t) => (
            <li
              key={t.uuid}
              className="flex flex-col rounded-lg border border-border/60 bg-surface px-4 py-3 transition-colors hover:border-primary/60"
            >
              <span className="font-display text-sm font-semibold text-primary">«{t.titleText}»</span>
              <span className="mt-1 text-xs text-muted-foreground">{t.displayName}</span>
            </li>
          ))}
        </ul>
      )}
      <Pagination page={col.page} pageCount={col.pageCount} onPage={col.setPage} />
    </div>
  );
}
