import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  page: number;
  pageCount: number;
  onPage: (p: number) => void;
}

export function Pagination({ page, pageCount, onPage }: Props) {
  if (pageCount <= 1) return null;
  const go = (p: number) => onPage(Math.max(1, Math.min(pageCount, p)));

  const pages: number[] = [];
  const push = (n: number) => {
    if (n >= 1 && n <= pageCount && !pages.includes(n)) pages.push(n);
  };
  push(1);
  for (let i = page - 1; i <= page + 1; i++) push(i);
  push(pageCount);
  pages.sort((a, b) => a - b);

  return (
    <nav className="mt-8 flex items-center justify-center gap-1">
      <button
        onClick={() => go(page - 1)}
        disabled={page === 1}
        className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-sm transition-colors hover:bg-surface-elevated disabled:opacity-40"
      >
        <ChevronLeft className="size-4" />
      </button>
      {pages.map((p, i) => {
        const prev = pages[i - 1];
        return (
          <span key={p} className="flex items-center gap-1">
            {prev !== undefined && p - prev > 1 && (
              <span className="px-1 text-xs text-muted-foreground">…</span>
            )}
            <button
              onClick={() => go(p)}
              className={
                "flex h-9 min-w-9 items-center justify-center rounded-md border px-2 text-sm tabular-nums transition-colors " +
                (p === page
                  ? "border-primary bg-primary text-primary-foreground shadow-neon"
                  : "border-border bg-surface hover:bg-surface-elevated")
              }
            >
              {p}
            </button>
          </span>
        );
      })}
      <button
        onClick={() => go(page + 1)}
        disabled={page === pageCount}
        className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-sm transition-colors hover:bg-surface-elevated disabled:opacity-40"
      >
        <ChevronRight className="size-4" />
      </button>
    </nav>
  );
}
