import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { agentsQuery } from "@/lib/api/queries";
import { PageHeader } from "@/components/site/page-header";
import { CollectionToolbar } from "@/components/site/collection-toolbar";
import { CardGrid } from "@/components/site/card-grid";
import { ItemCard } from "@/components/site/item-card";
import { LoadingGrid } from "@/components/site/loading-grid";
import { ErrorState, EmptyState } from "@/components/site/error-state";
import { Pagination } from "@/components/site/pagination";
import { useCollection } from "@/hooks/use-collection";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/agents")({
  head: () => ({
    meta: [
      { title: "Agents — VALEX" },
      { name: "description", content: "Browse every playable Valorant agent, sorted by role." },
      { property: "og:title", content: "Agents — VALEX" },
      { property: "og:description", content: "Every playable Valorant agent." },
      { property: "og:url", content: "/agents" },
    ],
    links: [{ rel: "canonical", href: "/agents" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(agentsQuery()),
  component: AgentsPage,
});

function AgentsPage() {
  const { data, isLoading, error, refetch } = useQuery(agentsQuery());
  const [role, setRole] = useState<string>("all");

  const roles = useMemo(() => {
    const set = new Set<string>();
    data?.forEach((a) => a.role?.displayName && set.add(a.role.displayName));
    return Array.from(set).sort();
  }, [data]);

  const col = useCollection({
    items: data,
    searchFields: [(a) => a.displayName, (a) => a.role?.displayName, (a) => a.description],
    sorters: {
      name: (a, b) => a.displayName.localeCompare(b.displayName),
      role: (a, b) =>
        (a.role?.displayName || "").localeCompare(b.role?.displayName || "") ||
        a.displayName.localeCompare(b.displayName),
    },
    defaultSort: "name",
    pageSize: 20,
    extraFilter: role === "all" ? undefined : (a) => a.role?.displayName === role,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader
        eyebrow="Roster"
        title="Agents"
        description="Every playable Valorant agent with role, abilities, and bio."
      />
      <CollectionToolbar
        query={col.query}
        onQuery={col.setQuery}
        sort={col.sort}
        onSort={col.setSort}
        sortOptions={[
          { value: "name", label: "Name (A→Z)" },
          { value: "role", label: "Role" },
        ]}
        total={data?.length ?? 0}
        filtered={col.filtered.length}
        extra={
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="h-10 rounded-md border border-border bg-surface px-3 text-sm outline-none focus:border-primary"
          >
            <option value="all">All roles</option>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        }
      />
      {isLoading && <LoadingGrid aspect="portrait" />}
      {error && <ErrorState error={error as Error} onRetry={() => refetch()} />}
      {!isLoading && !error && col.paged.length === 0 && <EmptyState description="No agents match your filters." />}
      {!isLoading && !error && col.paged.length > 0 && (
        <CardGrid>
          {col.paged.map((a) => (
            <ItemCard
              key={a.uuid}
              kind="agents"
              uuid={a.uuid}
              name={a.displayName}
              subtitle={a.role?.displayName}
              image={a.fullPortrait || a.displayIcon}
              aspect="portrait"
              to="/agents/$uuid"
              params={{ uuid: a.uuid }}
              imageClassName="object-cover p-0"
            />
          ))}
        </CardGrid>
      )}
      <Pagination page={col.page} pageCount={col.pageCount} onPage={col.setPage} />
    </div>
  );
}

// re-export Link so we keep the import in case of future use
export { Link };
