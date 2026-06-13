export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-background/60">
      <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-muted-foreground">
        <p>
          Data from{" "}
          <a
            href="https://valorant-api.com"
            className="text-primary hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            valorant-api.com
          </a>
          . Not affiliated with Riot Games.
        </p>
        <p className="mt-1 opacity-70">VALEX · Valorant Collection Explorer</p>
      </div>
    </footer>
  );
}
