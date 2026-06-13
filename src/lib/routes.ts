import type { FavoriteKind } from "@/hooks/use-favorites";

export const KIND_TO_ROUTE: Record<FavoriteKind, string> = {
  agents: "/agents/$uuid",
  weapons: "/weapons/$uuid",
  skins: "/skins/$uuid",
  maps: "/maps/$uuid",
  "player-cards": "/player-cards/$uuid",
  sprays: "/sprays/$uuid",
  buddies: "/buddies/$uuid",
};
