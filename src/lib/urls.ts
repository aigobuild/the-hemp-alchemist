/**
 * Deployment-aware URL helpers.
 *
 * Local + custom domain:   no env needed.
 * GitHub Pages project site: set NEXT_PUBLIC_BASE_PATH=/the-hemp-alchemist
 *                            and NEXT_PUBLIC_SITE_URL=https://<user>.github.io
 */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
export const SITE_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thehempalchemist.com"
).replace(/\/$/, "");

/** Prefix a public asset path with the deployment base path (for raw <img>, icons, etc.). */
export const asset = (path: string) => `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;

/** Absolute URL for an asset or route on the current deployment. */
export const absoluteUrl = (path = "/") => `${SITE_ORIGIN}${asset(path)}`;
