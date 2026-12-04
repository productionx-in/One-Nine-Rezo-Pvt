import crypto from "crypto";

const secret = () =>
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.RATE_LIMIT_SALT || "onr-brochure-dev";

/** Short-lived signed token so the PDF is only reachable after the lead form is submitted. */
export function signBrochureToken(slug: string, ttlMs = 30 * 60 * 1000): string {
  const exp = Date.now() + ttlMs;
  const sig = crypto.createHmac("sha256", secret()).update(`${slug}.${exp}`).digest("hex");
  return `${exp}.${sig}`;
}

export function verifyBrochureToken(slug: string, token: string | null): boolean {
  if (!token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const expected = crypto.createHmac("sha256", secret()).update(`${slug}.${exp}`).digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
