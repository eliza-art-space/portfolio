/**
 * Prefix a /public path with the GitHub Pages base path (if any).
 * NEXT_PUBLIC_MEDIA_BASE overrides it (used only for relative-path preview builds).
 */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_MEDIA_BASE ?? process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${path}`;
}
