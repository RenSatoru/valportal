import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { seasonsQuery } from "@/lib/api/queries";
import { PageHeader } from "@/components/site/page-header";
import { CollectionToolbar } from "@/components/site/collection-toolbar";
import { ErrorState, EmptyState } from "@/components/site/error-state";
import { Pagination } from "@/components/site/pagination";
import { useCollection } from "@/hooks/use-collection";

export const Route = createFileRoute("/seasons")({
  head: () => ({
    meta: [
      { title: "Seasons — VALEX" },
      { name: "description", content: "All Valorant acts and episodes with dates." },
      { property: "og:title", content: "Seasons — VALEX" },
      { property: "og:description", content: "All Valorant acts and episodes." },
      { property: "og:url", content: "/seasons" },
    ],
    links: [{ rel: "canonical", href: "/seasons" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(seasonsQuery()),
  component: SeasonsPage,
});

const fmt = (s?: string) => (s ? new Date(s).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "—");

function SeasonsPage() {
  const { data, isLoading, error, refetch } = useQuery(seasonsQuery());
  const col = useCollection({
    items: data,
    searchFields: [(s) => s.displayName, (s) => s.type],
    sorters: {
      date: (a, b) => (new Date(b.startTime || 0).valueOf() - new Date(a.startTime || 0).valueOf()),
      dateAsc: (a, b) => (new Date(a.startTime || 0).valueOf() - new Date(b.startTime || 0).valueOf()),
      name: (a, b) => a.displayName.localeCompare(b.displayName),
    },
    defaultSort: "date",
    pageSize: 40,
  });
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <PageHeader eyebrow="Timeline" title="Seasons" description="Every Valorant act and episode." />
      <CollectionToolbar
        query={col.query}
        onQuery={col.setQuery}
        sort={col.sort}
        onSort={col.setSort}
        sortOptions={[
          { value: "date", label: "Newest first" },
          { value: "dateAsc", label: "Oldest first" },
          { value: "name", label: "Name (A→Z)" },
        ]}
        total={data?.length ?? 0}
        filtered={col.filtered.length}
      />
      {isLoading && <div className="h-64 animate-pulse rounded-xl bg-surface" />}
      {error && <ErrorState error={error as Error} onRetry={() => refetch()} />}
      {!isLoading && !error && col.paged.length === 0 && <EmptyState />}
      {!isLoading && !error && col.paged.length > 0 && (
        <ul className="divide-y divide-border/60 overflow-hidden rounded-xl border border-border/60 bg-surface">
          {col.paged.map((s) => (
            <li key={s.uuid} className="flex items-center justify-between gap-4 px-4 py-3">
              <div>
                <p className="font-display text-sm font-semibold">{s.displayName}</p>
                {s.type && (
                  <p className="text-xs text-muted-foreground">{s.type.split("::").pop()}</p>
                )}
              </div>
              <div className="text-right text-xs tabular-nums text-muted-foreground">
                <p>{fmt(s.startTime)}</p>
                <p className="opacity-60">→ {fmt(s.endTime)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      <Pagination page={col.page} pageCount={col.pageCount} onPage={col.setPage} />
    </div>
  );
}
