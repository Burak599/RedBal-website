const FALLBACK_SITE_URL = "http://localhost:3000";

/**
 * Canonical site URL for metadata, sitemap and robots.
 * Priority: NEXT_PUBLIC_SITE_URL → Vercel production URL → current Vercel URL → localhost.
 */
export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : FALLBACK_SITE_URL);

  return raw.replace(/\/+$/, "");
}
