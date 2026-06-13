import { useCallback } from "react";
import { useLocalStorage } from "./use-local-storage";

export type FavoriteKind =
  | "agents"
  | "weapons"
  | "skins"
  | "maps"
  | "player-cards"
  | "sprays"
  | "buddies";

export interface FavoriteItem {
  kind: FavoriteKind;
  uuid: string;
  name: string;
  image?: string | null;
  addedAt: number;
}

const KEY = "valorant.favorites.v1";

export function useFavorites() {
  const [items, setItems] = useLocalStorage<FavoriteItem[]>(KEY, []);

  const isFavorite = useCallback(
    (kind: FavoriteKind, uuid: string) =>
      items.some((i) => i.kind === kind && i.uuid === uuid),
    [items],
  );

  const toggle = useCallback(
    (item: Omit<FavoriteItem, "addedAt">) => {
      setItems((prev) => {
        const exists = prev.some((i) => i.kind === item.kind && i.uuid === item.uuid);
        if (exists) return prev.filter((i) => !(i.kind === item.kind && i.uuid === item.uuid));
        return [{ ...item, addedAt: Date.now() }, ...prev];
      });
    },
    [setItems],
  );

  const remove = useCallback(
    (kind: FavoriteKind, uuid: string) =>
      setItems((prev) => prev.filter((i) => !(i.kind === kind && i.uuid === uuid))),
    [setItems],
  );

  return { items, isFavorite, toggle, remove };
}
