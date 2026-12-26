const DEFAULT_SITE_URL = "https://www.mtmultispecialitydental.com";

function normalizeSiteUrl(rawUrl: string | undefined): string {
  const trimmed = (rawUrl || "").trim().replace(/\/+$/, "");
  if (!trimmed) return DEFAULT_SITE_URL;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, "");
    }
  } catch {
    // Fall back to canonical production URL if env var is malformed
  }
  return DEFAULT_SITE_URL;
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
export const CLINIC_ID = `${SITE_URL}/#clinic`;

export function toAbsoluteUrl(pathOrUrl: string | null | undefined): string | undefined {
  const value = (pathOrUrl || "").trim();
  if (!value) return undefined;
  if (value.startsWith("http://") || value.startsWith("https://")) {
    try {
      return new URL(value).toString();
    } catch {
      return undefined;
    }
  }
  const normalizedPath = value.startsWith("/") ? value : `/${value}`;
  return `${SITE_URL}${normalizedPath}`;
}

export function getValidExternalUrls(values: Array<string | null | undefined>): string[] {
  const valid: string[] = [];
  for (const val of values) {
    const trimmed = (val || "").trim();
    if (!trimmed) continue;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        valid.push(parsed.toString());
      }
    } catch {
      // Ignore malformed URLs
    }
  }
  return valid;
}

export function buildCanonicalPath(path: string): string {
  if (!path || path === "/") return "/";
  return path.startsWith("/") ? path.replace(/\/+$/, "") : `/${path.replace(/\/+$/, "")}`;
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}
