export const VALORANT_API_BASE = "https://valorant-api.com/v1";

export interface ValorantResponse<T> {
  status: number;
  data: T;
}

export async function valorantFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const url = path.startsWith("http") ? path : `${VALORANT_API_BASE}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: { Accept: "application/json", ...(init?.headers || {}) },
  });
  if (!res.ok) {
    throw new Error(`Valorant API ${res.status}: ${res.statusText}`);
  }
  const json = (await res.json()) as ValorantResponse<T>;
  return json.data;
}
