interface MapEmbedProps {
  location: string;
}

export function MapEmbed({ location }: MapEmbedProps) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(location)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="w-full overflow-hidden rounded-lg border border-border">
      <iframe
        title={`Mapa de ${location}`}
        src={src}
        width="100%"
        height="200"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
