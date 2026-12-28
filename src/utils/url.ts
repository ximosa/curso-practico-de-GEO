/**
 * Resolves an internal path safely against Astro's configured `base` path.
 * External URLs, anchors, mailto, and tel links are returned unchanged.
 */
export function withBase(path: string): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');

  if (!path || path === '/') {
    return base ? `${base}/` : '/';
  }

  if (/^(https?:|mailto:|tel:|data:|#)/i.test(path)) {
    return path;
  }

  const hashIdx = path.indexOf('#');
  const pathname = hashIdx >= 0 ? path.slice(0, hashIdx) : path;
  const hash = hashIdx >= 0 ? path.slice(hashIdx) : '';

  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${normalized}${hash}`;
}

/**
 * Generates an absolute URL for canonical links, Open Graph, and JSON-LD.
 */
export function getCanonicalUrl(site: URL | undefined, pathname: string): string {
  const origin = site ? site.origin : 'https://ximosa.github.io';
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${origin}${cleanPath}`;
}

/**
 * Helper for safe external link attributes.
 */
export const externalLinkProps = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;
