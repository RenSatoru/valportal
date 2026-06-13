import { valorantFetch } from "./client";
import type {
  Agent,
  Weapon,
  WeaponSkin,
  GameMap,
  PlayerCard,
  Spray,
  Buddy,
  PlayerTitle,
  Season,
} from "./types";

export const api = {
  agents: {
    list: () => valorantFetch<Agent[]>("/agents?isPlayableCharacter=true"),
    get: (uuid: string) => valorantFetch<Agent>(`/agents/${uuid}`),
  },
  weapons: {
    list: () => valorantFetch<Weapon[]>("/weapons"),
    get: (uuid: string) => valorantFetch<Weapon>(`/weapons/${uuid}`),
  },
  skins: {
    list: () => valorantFetch<WeaponSkin[]>("/weapons/skins"),
    get: (uuid: string) => valorantFetch<WeaponSkin>(`/weapons/skins/${uuid}`),
  },
  maps: {
    list: () => valorantFetch<GameMap[]>("/maps"),
    get: (uuid: string) => valorantFetch<GameMap>(`/maps/${uuid}`),
  },
  playerCards: {
    list: () => valorantFetch<PlayerCard[]>("/playercards"),
    get: (uuid: string) => valorantFetch<PlayerCard>(`/playercards/${uuid}`),
  },
  sprays: {
    list: () => valorantFetch<Spray[]>("/sprays"),
    get: (uuid: string) => valorantFetch<Spray>(`/sprays/${uuid}`),
  },
  buddies: {
    list: () => valorantFetch<Buddy[]>("/buddies"),
    get: (uuid: string) => valorantFetch<Buddy>(`/buddies/${uuid}`),
  },
  titles: {
    list: () => valorantFetch<PlayerTitle[]>("/playertitles"),
  },
  seasons: {
    list: () => valorantFetch<Season[]>("/seasons"),
  },
};
