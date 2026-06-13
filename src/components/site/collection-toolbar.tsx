import { Search } from "lucide-react";
import { formatNumber } from "@/lib/format";

interface Props {
  query: string;
  onQuery: (v: string) => void;
  sort: string;
  onSort: (v: string) => void;
  sortOptions: Array<{ value: string; label: string }>;
  total: number;
  filtered: number;
  extra?: React.ReactNode;
}

export function CollectionToolbar({
  query,
  onQuery,
  sort,
  onSort,
  sortOptions,
  total,
  filtered,
  extra,
}: Props) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search…"
          className="h-10 w-full rounded-md border border-border bg-surface pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:shadow-neon"
        />
      </div>
      {extra}
      <select
        value={sort}
        onChange={(e) => onSort(e.target.value)}
        className="h-10 rounded-md border border-border bg-surface px-3 text-sm outline-none focus:border-primary"
      >
        {sortOptions.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <div className="text-xs text-muted-foreground tabular-nums">
        {formatNumber(filtered)} / {formatNumber(total)}
      </div>
    </div>
  );
}
