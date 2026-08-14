import { Redis } from "@upstash/redis";

const redis = Redis.fromEnv();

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

const KEY = "leads";

export async function saveLead(lead: Lead) {
  await redis.rpush(KEY, JSON.stringify(lead));
}

export async function getAllLeads(): Promise<Lead[]> {
  const raw = await redis.lrange<string | Lead>(KEY, 0, -1);
  return raw.map((r) => (typeof r === "string" ? JSON.parse(r) : r)) as Lead[];
}