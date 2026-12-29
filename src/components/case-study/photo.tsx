import stationF from '@/images/case-studies/station-f.webp';

const photos = { 'station-f': stationF };

/** A photo in a case study, as wide as the text. The files are already in black and white. */
export function Photo({
  name,
  alt,
  caption,
}: {
  name: keyof typeof photos;
  alt: string;
  caption: string;
}) {
  const { src, width, height } = photos[name];
  return (
    <figure className="mt-7">
      <img
        src={src}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-auto w-full"
      />
      <figcaption className="mt-2 text-small text-ink-2">{caption}</figcaption>
    </figure>
  );
}
