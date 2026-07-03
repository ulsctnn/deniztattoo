// Canonical site origin. Set NEXT_PUBLIC_SITE_URL in the deploy environment
// (e.g. https://www.denizenmutlu.com) — the fallback is only a dev placeholder.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://deniztattoo.vercel.app';
