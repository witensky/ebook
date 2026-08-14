import { Redis } from "@upstash/redis";

const url =
  process.env.UPSTASH_REDIS_REST_URL ||
  process.env.KV_REST_API_URL;

const token =
  process.env.UPSTASH_REDIS_REST_TOKEN ||
  process.env.KV_REST_API_TOKEN;

let redis: Redis | null = null;
if (url && token) {
  redis = new Redis({ url, token });
}

function requireRedis() {
  if (!redis) {
    throw new Error(
      "Redis non configuré : aucune base connectée ou variables d'environnement manquantes."
    );
  }
  return redis;
}

export type Lead = {
  name: string;
  email: string;
  book: string;
  device: string;
  os: string;
  browser: string;
  ip: string;
  language: string;
  referer: string;
  userAgent: string;
  submittedAt: string;
};

export type Visit = {
  device: string;
  os: string;
  browser: string;
  ip: string;
  language: string;
  referer: string;
  userAgent: string;
  path: string;
  visitedAt: string;
};

const LEADS_KEY = "leads";
const VISITS_KEY = "visits";

export async function saveLead(lead: Lead) {
  await requireRedis().rpush(LEADS_KEY, JSON.stringify(lead));
}

export async function getAllLeads(): Promise<Lead[]> {
  const raw = await requireRedis().lrange<string | Lead>(LEADS_KEY, 0, -1);
  return raw.map((r) => (typeof r === "string" ? JSON.parse(r) : r)) as Lead[];
}

export async function saveVisit(visit: Visit) {
  const client = requireRedis();
  await client.rpush(VISITS_KEY, JSON.stringify(visit));
  await client.ltrim(VISITS_KEY, -5000, -1);
}

export async function getAllVisits(): Promise<Visit[]> {
  const raw = await requireRedis().lrange<string | Visit>(VISITS_KEY, 0, -1);
  return raw.map((r) => (typeof r === "string" ? JSON.parse(r) : r)) as Visit[];
}