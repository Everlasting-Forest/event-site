/**
 * Prefix a public-asset path with the configured `app.baseURL`.
 *
 * Hardcoded absolute paths like `/img/logo.webp` are not rewritten
 * automatically, so they break when the site is deployed under a sub-path
 * (e.g. GitHub Pages at `/<repo>/`). Route them through this helper so the
 * same path works in development (`/`) and in production (`/<repo>/`).
 */
export function useAsset() {
  const base = useRuntimeConfig().app.baseURL.replace(/\/$/, '')

  return (path: string) => `${base}${path}`
}

export function useActivePage() {
  return ref('home')
}
