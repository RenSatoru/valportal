import { useCallback, useEffect } from "react";
import { useLocalStorage } from "./use-local-storage";
import type { FavoriteKind } from "./use-favorites";

export interface RecentItem {
  kind: FavoriteKind;
  uuid: string;
  name: string;
  image?: string | null;
  at: number;
}

const KEY = "valorant.recent.v1";
const MAX = 12;

export function useRecentlyViewed() {
  const [items, setItems] = useLocalStorage<RecentItem[]>(KEY, []);

  const track = useCallback(
    (item: Omit<RecentItem, "at">) => {
      setItems((prev) => {
        const filtered = prev.filter((i) => !(i.kind === item.kind && i.uuid === item.uuid));
        return [{ ...item, at: Date.now() }, ...filtered].slice(0, MAX);
      });
    },
    [setItems],
  );

  return { items, track };
}

export function useTrackView(item: Omit<RecentItem, "at"> | null) {
  const { track } = useRecentlyViewed();
  useEffect(() => {
    if (item && item.uuid && item.name) track(item);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item?.kind, item?.uuid]);
}
