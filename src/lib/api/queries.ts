import { queryOptions } from "@tanstack/react-query";
import { api } from "./endpoints";

const STALE = 1000 * 60 * 60; // 1 hour

export const agentsQuery = () =>
  queryOptions({ queryKey: ["agents"], queryFn: api.agents.list, staleTime: STALE });
export const agentQuery = (uuid: string) =>
  queryOptions({ queryKey: ["agents", uuid], queryFn: () => api.agents.get(uuid), staleTime: STALE });

export const weaponsQuery = () =>
  queryOptions({ queryKey: ["weapons"], queryFn: api.weapons.list, staleTime: STALE });
export const weaponQuery = (uuid: string) =>
  queryOptions({ queryKey: ["weapons", uuid], queryFn: () => api.weapons.get(uuid), staleTime: STALE });

export const skinsQuery = () =>
  queryOptions({ queryKey: ["skins"], queryFn: api.skins.list, staleTime: STALE });
export const skinQuery = (uuid: string) =>
  queryOptions({ queryKey: ["skins", uuid], queryFn: () => api.skins.get(uuid), staleTime: STALE });

export const mapsQuery = () =>
  queryOptions({ queryKey: ["maps"], queryFn: api.maps.list, staleTime: STALE });
export const mapQuery = (uuid: string) =>
  queryOptions({ queryKey: ["maps", uuid], queryFn: () => api.maps.get(uuid), staleTime: STALE });

export const playerCardsQuery = () =>
  queryOptions({ queryKey: ["playerCards"], queryFn: api.playerCards.list, staleTime: STALE });
export const playerCardQuery = (uuid: string) =>
  queryOptions({ queryKey: ["playerCards", uuid], queryFn: () => api.playerCards.get(uuid), staleTime: STALE });

export const spraysQuery = () =>
  queryOptions({ queryKey: ["sprays"], queryFn: api.sprays.list, staleTime: STALE });
export const sprayQuery = (uuid: string) =>
  queryOptions({ queryKey: ["sprays", uuid], queryFn: () => api.sprays.get(uuid), staleTime: STALE });

export const buddiesQuery = () =>
  queryOptions({ queryKey: ["buddies"], queryFn: api.buddies.list, staleTime: STALE });
export const buddyQuery = (uuid: string) =>
  queryOptions({ queryKey: ["buddies", uuid], queryFn: () => api.buddies.get(uuid), staleTime: STALE });

export const titlesQuery = () =>
  queryOptions({ queryKey: ["titles"], queryFn: api.titles.list, staleTime: STALE });

export const seasonsQuery = () =>
  queryOptions({ queryKey: ["seasons"], queryFn: api.seasons.list, staleTime: STALE });
