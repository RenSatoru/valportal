import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Suspense } from "react";
import {
  agentsQuery,
  buddiesQuery,
  weaponsQuery,
  skinsQuery,
  mapsQuery,
  playerCardsQuery,
  spraysQuery,
  titlesQuery,
  seasonsQuery,
} from "@/lib/api/queries";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRecentlyViewed } from "@/hooks/use-recently-viewed";
import { formatNumber } from "@/lib/format";
import { KIND_TO_ROUTE } from "@/lib/routes";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VALEX — Explore the Valorant Universe" },
      {
        name: "description",
        content:
          "Browse every Valorant agent, weapon, skin, map, spray and buddy in a fast, modern explorer.",
      },
      { property: "og:title", content: "VALEX — Explore the Valorant Universe" },
      { property: "og:description", content: "Browse every Valorant agent, weapon, skin, map and more." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(agentsQuery());
    context.queryClient.ensureQueryData(weaponsQuery());
    context.queryClient.ensureQueryData(skinsQuery());
    context.queryClient.ensureQueryData(mapsQuery());
    context.queryClient.ensureQueryData(playerCardsQuery());
    context.queryClient.ensureQueryData(spraysQuery());
    context.queryClient.ensureQueryData(buddiesQuery());
    context.queryClient.ensureQueryData(titlesQuery());
    context.queryClient.ensureQueryData(seasonsQuery());
  },
  component: Home,
});

function Home() {
  return (
    <div>
      <Hero />
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Collections</p>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Pick your loadout
            </h2>
          </div>
        </div>
        <Suspense fallback={<CategorySkeleton />}>
          <Categories />
        </Suspense>
      </section>
      <RecentlyViewedSection />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 40% at 30% 30%, oklch(0.87 0.18 180 / 25%), transparent 60%), radial-gradient(ellipse 50% 40% at 80% 60%, oklch(0.65 0.27 5 / 22%), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.87 0.18 180) 1px, transparent 1px), linear-gradient(90deg, oklch(0.87 0.18 180) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
          <Sparkles className="size-3" />
          Live from valorant-api.com
        </div>
        <h1 className="mt-6 max-w-3xl font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
          The full Valorant{" "}
          <span className="text-primary text-glow-neon">arsenal</span>,
          <br />
          <span className="text-accent text-glow-magenta">indexed</span>.
        </h1>
        <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
          Every agent, weapon, skin, map, spray, buddy and more — searchable,
          filterable, and beautifully presented.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/agents"
            className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-neon transition-transform hover:-translate-y-0.5"
          >
            Browse agents
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            to="/skins"
            className="inline-flex items-center gap-2 rounded-md border border-accent/60 bg-accent/10 px-5 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            View skins
          </Link>
        </div>
      </div>
    </section>
  );
}

interface Card {
  kind: string;
  label: string;
  to: string;
  query: ReturnType<
    | typeof agentsQuery
    | typeof weaponsQuery
    | typeof skinsQuery
    | typeof mapsQuery
    | typeof playerCardsQuery
    | typeof spraysQuery
    | typeof buddiesQuery
    | typeof titlesQuery
    | typeof seasonsQuery
  >;
  image: (data: any) => string | null | undefined;
  accent?: boolean;
}

function Categories() {
  const cards: Card[] = [
    {
      kind: "agents",
      label: "Agents",
      to: "/agents",
      query: agentsQuery(),
      image: (d) => d?.[0]?.fullPortrait || d?.[0]?.displayIcon,
      accent: true,
    },
    {
      kind: "weapons",
      label: "Weapons",
      to: "/weapons",
      query: weaponsQuery(),
      image: (d) => d?.find((w: any) => w.displayIcon)?.displayIcon,
    },
    {
      kind: "skins",
      label: "Weapon Skins",
      to: "/skins",
      query: skinsQuery(),
      image: (d) => d?.find((s: any) => s.chromas?.[0]?.fullRender)?.chromas?.[0]?.fullRender,
    },
    {
      kind: "maps",
      label: "Maps",
      to: "/maps",
      query: mapsQuery(),
      image: (d) => d?.find((m: any) => m.splash)?.splash,
    },
    {
      kind: "player-cards",
      label: "Player Cards",
      to: "/player-cards",
      query: playerCardsQuery(),
      image: (d) => d?.find((c: any) => c.largeArt)?.largeArt,
    },
    {
      kind: "sprays",
      label: "Sprays",
      to: "/sprays",
      query: spraysQuery(),
      image: (d) =>
        d?.find((s: any) => s.fullTransparentIcon || s.displayIcon)?.fullTransparentIcon ||
        d?.find((s: any) => s.displayIcon)?.displayIcon,
    },
    {
      kind: "buddies",
      label: "Buddies",
      to: "/buddies",
      query: buddiesQuery(),
      image: (d) => d?.find((b: any) => b.displayIcon)?.displayIcon,
    },
    {
      kind: "titles",
      label: "Player Titles",
      to: "/titles",
      query: titlesQuery(),
      image: () => "https://media.valorant-api.com/playercards/1711d20d-4b1c-c64a-14be-d4ae58a457c6/largeart.png",
    },
    {
      kind: "seasons",
      label: "Seasons",
      to: "/seasons",
      query: seasonsQuery(),
      image: () => "https://media.valorant-api.com/maps/7eaecc1b-4337-bbf6-6ab9-04b8f06b3319/splash.png",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {cards.map((c) => (
        <CategoryCard key={c.kind} card={c} />
      ))}
    </div>
  );
}

function CategoryCard({ card }: { card: Card }) {
  const { data } = useSuspenseQuery(card.query as never) as { data: any[] };
  const image = card.image(data);
  const count = data?.length ?? 0;
  return (
    <Link
      to={card.to}
      className="group relative block aspect-[4/5] overflow-hidden rounded-xl border border-border/60 bg-surface transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-neon"
    >
      {image ? (
        <img
          src={image}
          alt={card.label}
          loading="lazy"
          className="absolute inset-0 size-full object-contain p-6 transition-transform duration-500 group-hover:scale-110"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4">
        <div className="flex items-end justify-between">
          <div>
            <h3 className="font-display text-xl font-bold tracking-wide">{card.label}</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {formatNumber(count)} items
            </p>
          </div>
          <ArrowRight className="size-5 text-primary transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

function CategorySkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 9 }).map((_, i) => (
        <div
          key={i}
          className="aspect-[4/5] animate-pulse rounded-xl border border-border/60 bg-surface"
        />
      ))}
    </div>
  );
}

function RecentlyViewedSection() {
  const { items } = useRecentlyViewed();
  if (items.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <h2 className="mb-6 font-display text-xl font-bold tracking-tight">Recently viewed</h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
        {items.map((it) => (
          <Link
            key={`${it.kind}-${it.uuid}`}
            to={KIND_TO_ROUTE[it.kind] as never}
            params={{ uuid: it.uuid } as never}
            className="group block overflow-hidden rounded-lg border border-border/60 bg-surface transition-colors hover:border-primary/60"
          >
            <div className="aspect-square bg-background/40 p-2">
              {it.image ? (
                <img src={it.image} alt={it.name} loading="lazy" className="size-full object-contain" />
              ) : null}
            </div>
            <p className="truncate border-t border-border/60 px-2 py-1.5 text-xs">{it.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
