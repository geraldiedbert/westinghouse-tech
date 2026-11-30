// Prefixes a root-relative path with the deploy base (e.g. "/westinghouse-tech" on GitHub Pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => (path === '/' ? `${base}/` : `${base}${path}`);
