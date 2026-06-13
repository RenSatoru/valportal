import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { agentsQuery, weaponsQuery } from "@/lib/api/queries";
import { PageHeader } from "@/components/site/page-header";
import { X } from "lucide-react";
import type { Agent, Weapon } from "@/lib/api/types";
import { formatNumber } from "@/lib/format";

export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "Compare — VALEX" },
      { name: "description", content: "Compare Valorant agents and weapons side-by-side." },
      { property: "og:url", content: "/compare" },
    ],
    links: [{ rel: "canonical", href: "/compare" }],
  }),
  component: ComparePage,
});

function ComparePage() {
  const [mode, setMode] = useState<"agents" | "weapons">("agents");
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader eyebrow="Side by side" title="Compare" description="Stack agents or weapons next to each other." />
      <div className="mb-6 inline-flex rounded-lg border border-border bg-surface p-1">
        {(["agents", "weapons"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={
              "rounded-md px-4 py-1.5 text-sm font-medium capitalize transition-colors " +
              (mode === m ? "bg-primary text-primary-foreground shadow-neon" : "text-muted-foreground hover:text-foreground")
            }
          >
            {m}
          </button>
        ))}
      </div>
      {mode === "agents" ? <CompareAgents /> : <CompareWeapons />}
    </div>
  );
}

function CompareAgents() {
  const { data } = useQuery(agentsQuery());
  const [picks, setPicks] = useState<string[]>([]);
  const selected = picks.map((p) => data?.find((a) => a.uuid === p)).filter(Boolean) as Agent[];

  return (
    <div>
      <Picker
        items={data ?? []}
        picks={picks}
        onPicks={setPicks}
        label={(a) => a.displayName}
        subtitle={(a) => a.role?.displayName}
        image={(a) => a.displayIcon}
      />
      {selected.length > 0 && (
        <div className="mt-6 grid gap-4" style={{ gridTemplateColumns: `repeat(${selected.length}, minmax(0, 1fr))` }}>
          {selected.map((a) => (
            <div key={a.uuid} className="rounded-xl border border-border/60 bg-surface p-4">
              {a.fullPortrait && <img src={a.fullPortrait} alt={a.displayName} className="mx-auto h-48 object-contain" />}
              <h3 className="mt-2 text-center font-display text-lg font-bold">{a.displayName}</h3>
              <p className="text-center text-xs text-primary">{a.role?.displayName}</p>
              <ul className="mt-4 space-y-2 text-xs">
                {a.abilities?.map((ab, i) => (
                  <li key={i} className="rounded bg-background/40 p-2">
                    <span className="font-semibold text-primary">{ab.slot}: </span>
                    {ab.displayName}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CompareWeapons() {
  const { data } = useQuery(weaponsQuery());
  const [picks, setPicks] = useState<string[]>([]);
  const selected = picks.map((p) => data?.find((w) => w.uuid === p)).filter(Boolean) as Weapon[];

  const stat = (s?: number) => (s !== undefined ? formatNumber(s) : "—");

  return (
    <div>
      <Picker
        items={data ?? []}
        picks={picks}
        onPicks={setPicks}
        label={(w) => w.displayName}
        subtitle={(w) => w.shopData?.categoryText}
        image={(w) => w.displayIcon}
      />
      {selected.length > 0 && (
        <div className="mt-6 overflow-x-auto rounded-xl border border-border/60">
          <table className="w-full text-sm">
            <thead className="bg-surface-elevated text-xs uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Stat</th>
                {selected.map((w) => (
                  <th key={w.uuid} className="px-4 py-3 text-left">{w.displayName}</th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-surface">
              <Row label="Cost" cells={selected.map((w) => (w.shopData?.cost ? `${w.shopData.cost}¢` : "—"))} />
              <Row label="Category" cells={selected.map((w) => w.shopData?.categoryText || "—")} />
              <Row label="Fire rate" cells={selected.map((w) => stat(w.weaponStats?.fireRate))} />
              <Row label="Magazine" cells={selected.map((w) => stat(w.weaponStats?.magazineSize))} />
              <Row label="Reload (s)" cells={selected.map((w) => stat(w.weaponStats?.reloadTimeSeconds))} />
              <Row label="Run speed" cells={selected.map((w) => stat(w.weaponStats?.runSpeedMultiplier))} />
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function Row({ label, cells }: { label: string; cells: string[] }) {
  return (
    <tr className="border-t border-border/60">
      <td className="px-4 py-2 font-semibold text-muted-foreground">{label}</td>
      {cells.map((c, i) => (
        <td key={i} className="px-4 py-2 tabular-nums">{c}</td>
      ))}
    </tr>
  );
}

interface PickerProps<T extends { uuid: string }> {
  items: T[];
  picks: string[];
  onPicks: (v: string[]) => void;
  label: (i: T) => string;
  subtitle?: (i: T) => string | undefined | null;
  image: (i: T) => string | null | undefined;
}

function Picker<T extends { uuid: string }>({ items, picks, onPicks, label, subtitle, image }: PickerProps<T>) {
  const add = (uuid: string) => {
    if (picks.includes(uuid)) return;
    if (picks.length >= 4) return;
    onPicks([...picks, uuid]);
  };
  const remove = (uuid: string) => onPicks(picks.filter((p) => p !== uuid));

  return (
    <div className="space-y-4">
      {picks.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {picks.map((uuid) => {
            const item = items.find((i) => i.uuid === uuid);
            if (!item) return null;
            return (
              <button
                key={uuid}
                onClick={() => remove(uuid)}
                className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-primary"
              >
                {label(item)} <X className="size-3" />
              </button>
            );
          })}
        </div>
      )}
      <select
        value=""
        onChange={(e) => e.target.value && add(e.target.value)}
        className="h-10 w-full max-w-md rounded-md border border-border bg-surface px-3 text-sm outline-none focus:border-primary"
      >
        <option value="">{picks.length >= 4 ? "Max 4 selected" : `Add… (${picks.length}/4)`}</option>
        {items
          .filter((i) => !picks.includes(i.uuid))
          .map((i) => (
            <option key={i.uuid} value={i.uuid}>
              {label(i)}
              {subtitle?.(i) ? ` — ${subtitle(i)}` : ""}
            </option>
          ))}
      </select>
      {/* keep image fn referenced */}
      <span className="hidden">{items[0] && image(items[0])}</span>
    </div>
  );
}
