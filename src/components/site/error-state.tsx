import { AlertTriangle, RotateCw } from "lucide-react";

export function ErrorState({ error, onRetry }: { error: Error; onRetry?: () => void }) {
  return (
    <div className="grid place-items-center rounded-xl border border-destructive/40 bg-destructive/5 p-12 text-center">
      <AlertTriangle className="mb-3 size-8 text-destructive" />
      <h2 className="font-display text-lg font-semibold">Something broke</h2>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">{error.message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium hover:bg-surface-elevated"
        >
          <RotateCw className="size-4" /> Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = "Nothing here", description }: { title?: string; description?: string }) {
  return (
    <div className="grid place-items-center rounded-xl border border-border/60 bg-surface p-12 text-center">
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      {description && <p className="mt-1 max-w-md text-sm text-muted-foreground">{description}</p>}
    </div>
  );
}
