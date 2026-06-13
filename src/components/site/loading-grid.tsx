export function LoadingGrid({ count = 20, aspect = "square" }: { count?: number; aspect?: "square" | "wide" | "portrait" }) {
  const aspectCls =
    aspect === "portrait" ? "aspect-[3/4]" : aspect === "wide" ? "aspect-video" : "aspect-square";
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-xl border border-border/60 bg-surface"
        >
          <div className={`${aspectCls} animate-pulse bg-surface-elevated/60`} />
          <div className="space-y-2 p-3">
            <div className="h-3 w-3/4 animate-pulse rounded bg-surface-elevated/60" />
            <div className="h-2 w-1/2 animate-pulse rounded bg-surface-elevated/40" />
          </div>
        </div>
      ))}
    </div>
  );
}
