interface YouTubeEmbedProps {
  url: string;
}

function extractVideoId(url: string): string | null {
  try {
    const patterns = [
      /youtu\.be\/([^/?#]+)/,
      /youtube\.com\/watch\?v=([^&#]+)/,
      /youtube\.com\/embed\/([^/?#]+)/,
      /youtube\.com\/shorts\/([^/?#]+)/,
    ];
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  } catch {
    return null;
  }
}

export function YouTubeEmbed({ url }: YouTubeEmbedProps) {
  const videoId = extractVideoId(url);
  if (!videoId) return null;

  return (
    <div className="w-full overflow-hidden rounded-lg border border-border">
      <iframe
        title="Trailer"
        src={`https://www.youtube.com/embed/${videoId}`}
        width="100%"
        height="200"
        style={{ border: 0 }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
