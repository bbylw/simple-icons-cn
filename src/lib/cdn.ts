export const CDN_BASE = "https://cdn.simpleicons.org";

const SLUG_PATTERN = /^[a-z0-9]+(?:[a-z0-9.+-]*[a-z0-9]+)?$/;

/** 颜色支持 3/4/6/8 位十六进制，也支持 CSS 颜色关键字 */
const COLOR_PATTERN = /^(?:#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})|[a-zA-Z]+)$/;

export type CdnInput = {
  slug: string;
  color: string;
  darkColor: string;
  autoViewBox: boolean;
};

export type CdnField = "slug" | "color" | "darkColor";

export function slugError(slug: string): string | null {
  const value = slug.trim();
  if (!value) return "填写一个图标 slug，例如 github";
  if (!SLUG_PATTERN.test(value)) return "slug 只含小写字母、数字，以及 . + -";
  return null;
}

export function colorError(color: string): string | null {
  const value = color.trim();
  if (!value) return null;
  if (!COLOR_PATTERN.test(value)) return "填写十六进制颜色或 CSS 颜色关键字";
  return null;
}

export function fieldError(field: CdnField, value: string): string | null {
  return field === "slug" ? slugError(value) : colorError(value);
}

export function buildCdnUrl({ slug, color, darkColor, autoViewBox }: CdnInput): string {
  const parts = [CDN_BASE, "/", slug.trim()];
  const light = color.trim();
  const dark = darkColor.trim();

  if (light || dark) {
    parts.push("/", encodeURIComponent(light || "_"));
    if (dark) parts.push("/", encodeURIComponent(dark));
  }

  return parts.join("") + (autoViewBox ? "?viewbox=auto" : "");
}
