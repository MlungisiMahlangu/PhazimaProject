import { createHash } from "node:crypto";

/**
 * Enquiry rate limiting.
 *
 * Uses Upstash Redis over its REST API when `UPSTASH_REDIS_REST_URL` and
 * `UPSTASH_REDIS_REST_TOKEN` are configured (recommended on serverless), and
 * falls back to a best-effort in-memory window otherwise.
 *
 * Limits: 5 submissions per IP per 10 minutes, 3 per email address per hour.
 */

const IP_LIMIT = 5;
const IP_WINDOW_SECONDS = 10 * 60;
const EMAIL_LIMIT = 3;
const EMAIL_WINDOW_SECONDS = 60 * 60;

type MemoryEntry = { count: number; resetAt: number };

const memory = new Map<string, MemoryEntry>();

function memoryIncrement(key: string, windowSeconds: number): number {
  const now = Date.now();
  const existing = memory.get(key);

  if (!existing || now > existing.resetAt) {
    memory.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    return 1;
  }

  existing.count += 1;
  return existing.count;
}

async function upstashIncrement(key: string, windowSeconds: number): Promise<number | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!url || !token) return null;

  try {
    const response = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, windowSeconds, "NX"],
      ]),
      cache: "no-store",
    });

    if (!response.ok) return null;

    const results = (await response.json()) as { result?: unknown }[];
    const count = results[0]?.result;
    return typeof count === "number" ? count : null;
  } catch {
    return null;
  }
}

async function increment(key: string, windowSeconds: number): Promise<number> {
  const remote = await upstashIncrement(key, windowSeconds);
  if (remote !== null) return remote;
  return memoryIncrement(key, windowSeconds);
}

export type RateLimitResult = { limited: false } | { limited: true; scope: "ip" | "email" };

function emailKey(email: string): string {
  const digest = createHash("sha256").update(email.trim().toLowerCase()).digest("hex");
  return `rl:email:${digest.slice(0, 32)}`;
}

export async function checkRateLimit({
  ip,
  email,
}: {
  ip: string;
  email: string;
}): Promise<RateLimitResult> {
  const [ipCount, emailCount] = await Promise.all([
    increment(`rl:ip:${ip}`, IP_WINDOW_SECONDS),
    increment(emailKey(email), EMAIL_WINDOW_SECONDS),
  ]);

  if (ipCount > IP_LIMIT) return { limited: true, scope: "ip" };
  if (emailCount > EMAIL_LIMIT) return { limited: true, scope: "email" };
  return { limited: false };
}
