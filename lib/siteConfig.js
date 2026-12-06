// SITE_URL is used by metadata, JSON-LD, sitemap.js and robots.js.
// Overridable per-deployment so pointing the portfolio at a real domain does
// not require a code change; the trailing slash is stripped because callers
// concatenate paths onto it.
//
// The fallback is the Vercel deployment URL, which is always live. Set
// NEXT_PUBLIC_SITE_URL to the custom domain once its DNS is verified.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-one-hazel-45.vercel.app'
).replace(/\/+$/, '')
