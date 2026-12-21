/**
 * Utilitários de links. Tudo que o usuário digita como URL passa por aqui antes
 * de virar `href` ou `src`, para nunca renderizar `javascript:` e similares.
 */

/** Normaliza o texto digitado para uma URL http(s) válida, ou `null`. */
export function toSafeUrl(value: string | null | undefined): string | null {
  const raw = value?.trim();
  if (!raw) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(withScheme);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

const bareHost = (hostname: string) => hostname.replace(/^(www|m)\./, "");

const YOUTUBE_ID = /^[\w-]{6,20}$/;

export function getYouTubeId(value: string): string | null {
  const safe = toSafeUrl(value);
  if (!safe) return null;
  const url = new URL(safe);
  const host = bareHost(url.hostname);
  let id: string | null | undefined = null;

  if (host === "youtu.be") {
    id = url.pathname.split("/")[1];
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (url.pathname === "/watch") id = url.searchParams.get("v");
    else id = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/)?.[1];
  }
  return id && YOUTUBE_ID.test(id) ? id : null;
}

const INSTAGRAM_NON_PROFILE = new Set(["p", "reel", "reels", "tv", "explore", "stories"]);

export function getInstagramHandle(value: string): string | null {
  const safe = toSafeUrl(value);
  if (!safe) return null;
  const url = new URL(safe);
  if (bareHost(url.hostname) !== "instagram.com") return null;
  const first = url.pathname.split("/")[1];
  if (!first || INSTAGRAM_NON_PROFILE.has(first)) return null;
  return first;
}

export type LinkKind = "instagram" | "youtube" | "other";

export interface LinkInfo {
  kind: LinkKind;
  href: string;
  label: string;
  youtubeId?: string;
}

/** Descreve um link para exibição: ícone/rótulo e, no caso do YouTube, o id do vídeo. */
export function describeLink(value: string | null | undefined): LinkInfo | null {
  const href = toSafeUrl(value);
  if (!href) return null;

  const youtubeId = getYouTubeId(href);
  if (youtubeId) return { kind: "youtube", href, label: "Trailer", youtubeId };

  const host = bareHost(new URL(href).hostname);
  if (host === "instagram.com") {
    const handle = getInstagramHandle(href);
    return { kind: "instagram", href, label: handle ? `@${handle}` : "Instagram" };
  }
  return { kind: "other", href, label: host };
}

export function mapsUrl(location: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
}
