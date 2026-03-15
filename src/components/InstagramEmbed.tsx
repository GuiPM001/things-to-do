import { Instagram } from "lucide-react";

interface InstagramEmbedProps {
  url: string;
}

function extractUsername(url: string): string | null {
  try {
    const match = url.match(/instagram\.com\/([^/?#]+)/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

export function InstagramEmbed({ url }: InstagramEmbedProps) {
  const username = extractUsername(url);
  if (!username) return null;

  const embedUrl = `https://www.instagram.com/${username}/embed`;

  return (
    <div className="w-full space-y-2">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <Instagram className="h-4 w-4" />
        <span>@{username}</span>
      </a>
      <div className="w-full overflow-hidden rounded-lg border border-border">
        <iframe
          title={`Instagram de @${username}`}
          src={embedUrl}
          width="100%"
          height="320"
          style={{ border: 0 }}
          loading="lazy"
          allowTransparency
        />
      </div>
    </div>
  );
}
