// Prefix an internal path with the site's base (e.g. /icb-portfolio).
// External links (http..., mailto:) pass through unchanged.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) =>
  /^[a-z]+:/i.test(path) ? path : `${base}${path.startsWith('/') ? path : `/${path}`}`;
