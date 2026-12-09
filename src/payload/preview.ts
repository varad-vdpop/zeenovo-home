export const previewPath = (path: string) => `/next/preview?path=${encodeURIComponent(path)}`;

export function sameSitePath(request: Request, path: string | null): string | undefined {
  if (!path) return undefined;
  const origin = new URL(request.url).origin;
  const target = new URL(path, origin);
  return target.origin === origin && path.startsWith("/") ? `${target.pathname}${target.search}` : undefined;
}
