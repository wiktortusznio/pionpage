// Buduje ścieżkę z uwzględnieniem podkatalogu GitHub Pages (np. /pionpage/).
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  return `${base}/${clean}`;
}
