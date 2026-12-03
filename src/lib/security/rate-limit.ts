import crypto from "crypto";

interface RateBucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, RateBucket>();

export function hashIp(ip: string): string {
  const salt = process.env.RATE_LIMIT_SALT || "onr-default-salt";
  return crypto.createHash("sha256").update(`${ip}:${salt}`).digest("hex").slice(0, 16);
}

/**
 * Sliding-window rate limiter: max 8 requests per 10 minutes per IP hash.
 */
export function checkRateLimit(ip: string, maxRequests = 8, windowMs = 10 * 60 * 1000): {
  allowed: boolean;
  remaining: number;
} {
  const key = hashIp(ip);
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1 };
  }

  if (existing.count >= maxRequests) {
    return { allowed: false, remaining: 0 };
  }

  existing.count += 1;
  return { allowed: true, remaining: maxRequests - existing.count };
}
