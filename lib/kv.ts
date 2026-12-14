import "server-only";
import { Redis } from "@upstash/redis";
import type { Platform } from "./types";

const PLATFORMS_KEY = "dp:platforms";

let client: Redis | null = null;

function redis(): Redis {
  if (client) return client;
  // Vercel's Upstash Redis integration injects KV_REST_API_URL /
  // KV_REST_API_TOKEN (not the UPSTASH_REDIS_REST_* names Redis.fromEnv()
  // looks for), so read both — no copy-pasting a URL or key by hand either way.
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    throw new Error("Missing KV_REST_API_URL/KV_REST_API_TOKEN environment variables.");
  }
  client = new Redis({ url, token });
  return client;
}

function defaultPlatforms(): Platform[] {
  const items: Array<[string, Platform["brand"]]> = [
    ["Estados Financieros Chifa", "lungfung"],
    ["Estados Financieros Golden", "golden"],
    ["Detalle de EEFF Golden", "golden"],
    ["Seguimiento Infraestructura", "golden"],
    ["Seguimiento Movilidades Clientes", "golden"],
    ["Seguimiento movilidades Personal", "golden"],
  ];
  return items.map(([name, brand], i) => ({
    id: String(i + 1),
    name,
    brand,
    link: "",
    linkPassword: "",
    active: true,
    position: i + 1,
  }));
}

export async function listPlatforms(): Promise<Platform[]> {
  const existing = await redis().get<Platform[]>(PLATFORMS_KEY);
  if (existing && Array.isArray(existing)) {
    return [...existing].sort((a, b) => a.position - b.position);
  }
  const seeded = defaultPlatforms();
  await redis().set(PLATFORMS_KEY, seeded);
  return seeded;
}

async function saveAll(platforms: Platform[]): Promise<void> {
  await redis().set(PLATFORMS_KEY, platforms);
}

export async function createPlatform(input: {
  name: string;
  brand: Platform["brand"];
  link: string;
  linkPassword: string;
  active: boolean;
}): Promise<void> {
  const all = await listPlatforms();
  const nextPosition = all.length ? Math.max(...all.map((p) => p.position)) + 1 : 1;
  const id = all.length ? String(Math.max(...all.map((p) => Number(p.id))) + 1) : "1";
  all.push({ id, position: nextPosition, ...input });
  await saveAll(all);
}

export async function updatePlatform(
  id: string,
  input: {
    name: string;
    brand: Platform["brand"];
    link: string;
    linkPassword: string;
    active: boolean;
  }
): Promise<void> {
  const all = await listPlatforms();
  const next = all.map((p) => (p.id === id ? { ...p, ...input } : p));
  await saveAll(next);
}

export async function deletePlatform(id: string): Promise<void> {
  const all = await listPlatforms();
  await saveAll(all.filter((p) => p.id !== id));
}

export async function togglePlatformActive(id: string): Promise<void> {
  const all = await listPlatforms();
  const next = all.map((p) => (p.id === id ? { ...p, active: !p.active } : p));
  await saveAll(next);
}

export async function movePlatform(id: string, direction: "up" | "down"): Promise<void> {
  const all = await listPlatforms();
  const idx = all.findIndex((p) => p.id === id);
  if (idx < 0) return;
  const brand = all[idx].brand;
  let swapIdx = -1;
  if (direction === "up") {
    for (let i = idx - 1; i >= 0; i--) {
      if (all[i].brand === brand) {
        swapIdx = i;
        break;
      }
    }
  } else {
    for (let i = idx + 1; i < all.length; i++) {
      if (all[i].brand === brand) {
        swapIdx = i;
        break;
      }
    }
  }
  if (swapIdx === -1) return;
  const a = all[idx];
  const b = all[swapIdx];
  const posA = a.position;
  a.position = b.position;
  b.position = posA;
  await saveAll(all);
}
