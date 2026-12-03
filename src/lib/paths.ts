/** Prefix site paths with Astro `base` so GitHub Pages project URLs resolve. */
export function withBase(path = '/') {
  const raw = import.meta.env.BASE_URL || '/';
  const base = raw.endsWith('/') ? raw : `${raw}/`;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;

  const hashIndex = path.indexOf('#');
  const pathname = hashIndex === -1 ? path : path.slice(0, hashIndex);
  const hash = hashIndex === -1 ? '' : path.slice(hashIndex);

  if (!pathname || pathname === '/') {
    return hash ? `${base}${hash}` : base;
  }

  return `${base}${pathname.replace(/^\//, '')}${hash}`;
}

export function withoutBase(path: string) {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  if (!base) return path || '/';
  if (path === base || path === `${base}/`) return '/';
  return path.startsWith(`${base}/`) ? path.slice(base.length) : path;
}
