import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { agentsQuery, weaponsQuery, mapsQuery, skinsQuery, spraysQuery, buddiesQuery, playerCardsQuery } from "@/lib/api/queries";
import { useDebounced } from "@/hooks/use-debounced";
import { PageHeader } from "@/components/site/page-header";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search — VALEX" },
      { name: "description", content: "Search every Valorant agent, weapon, skin, map and more." },
      { property: "og:url", content: "/search" },
    ],
    links: [{ rel: "canonical", href: "/search" }],
  }),
  component: SearchPage,
});

type Hit = { kind: string; uuid: string; name: string; image?: string | null; to: string };

function SearchPage() {
  const [q, setQ] = useState("");
  const debounced = useDebounced(q, 200);

  const agents = useQuery(agentsQuery());
  const weapons = useQuery(weaponsQuery());
  const maps = useQuery(mapsQuery());
  const skins = useQuery(skinsQuery());
  const sprays = useQuery(spraysQuery());
  const buddies = useQuery(buddiesQuery());
  const cards = useQuery(playerCardsQuery());

  const hits = useMemo<Record<string, Hit[]>>((): Record<string, Hit[]> => {
    const term = debounced.trim().toLowerCase();
    if (!term) return {} as Record<string, Hit[]>;
    const match = <T extends { uuid: string; displayName: string }>(
      items: T[] | undefined,
      kind: string,
      img: (i: T) => string | null | undefined,
      to: string,
    ): Hit[] =>
      (items ?? [])
        .filter((i) => i.displayName?.toLowerCase().includes(term))
        .slice(0, 12)
        .map((i) => ({ kind, uuid: i.uuid, name: i.displayName, image: img(i), to }));

    return {
      Agents: match(agents.data, "agents", (a) => a.displayIcon, "/agents/$uuid"),
      Weapons: match(weapons.data, "weapons", (w) => w.displayIcon, "/weapons/$uuid"),
      Skins: match(skins.data, "skins", (s: any) => s.chromas?.[0]?.fullRender || s.displayIcon, "/skins/$uuid"),
      Maps: match(maps.data, "maps", (m: any) => m.splash || m.listViewIcon, "/maps/$uuid"),
      "Player Cards": match(cards.data, "player-cards", (c: any) => c.displayIcon, "/player-cards/$uuid"),
      Sprays: match(sprays.data, "sprays", (s: any) => s.fullTransparentIcon || s.displayIcon, "/sprays/$uuid"),
      Buddies: match(buddies.data, "buddies", (b) => b.displayIcon, "/buddies/$uuid"),
    };
  }, [debounced, agents.data, weapons.data, skins.data, maps.data, cards.data, sprays.data, buddies.data]);

  const total = Object.values(hits).reduce((a, b) => a + b.length, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <PageHeader eyebrow="Find anything" title="Search" description="Search across every Valorant collection." />
      <div className="relative mb-8">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search agents, weapons, skins, maps…"
          className="h-14 w-full rounded-xl border border-border bg-surface pl-12 pr-4 text-lg outline-none transition-all placeholder:text-muted-foreground/60 focus:border-primary focus:shadow-neon"
        />
      </div>

      {!debounced ? (
        <p className="text-sm text-muted-foreground">Start typing to search.</p>
      ) : total === 0 ? (
        <p className="text-sm text-muted-foreground">No results for "{debounced}".</p>
      ) : (
        <div className="space-y-8">
          {Object.entries(hits).map(([group, results]) =>
            results.length === 0 ? null : (
              <section key={group}>
                <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{group}</h2>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                  {results.map((r) => (
                    <li key={`${r.kind}-${r.uuid}`}>
                      <Link
                        to={r.to}
                        params={{ uuid: r.uuid }}
                        className="flex items-center gap-3 rounded-lg border border-border/60 bg-surface p-2 transition-colors hover:border-primary/60"
                      >
                        <div className="grid size-12 shrink-0 place-items-center overflow-hidden rounded bg-background/40">
                          {r.image && <img src={r.image} alt="" loading="lazy" className="size-full object-contain" />}
                        </div>
                        <span className="truncate text-sm">{r.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ),
          )}
        </div>
      )}
    </div>
  );
}
