type ResponsiveHeroMediaProps = {
  src: string;
  alt?: string;
  backdropClassName?: string;
  imageClassName?: string;
};

/**
 * Keeps the full banner artwork visible at every aspect ratio. A softened
 * cover layer fills any letterbox space while the foreground uses contain,
 * so desktop, tablet and mobile never crop important parts of the image.
 */
export default function ResponsiveHeroMedia({
  src,
  alt = '',
  backdropClassName = 'opacity-40',
  imageClassName = 'opacity-70',
}: ResponsiveHeroMediaProps) {
  if (!src) return null;

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        aria-hidden="true"
        className={`absolute -inset-6 scale-110 bg-cover bg-center blur-2xl ${backdropClassName}`}
        style={{ backgroundImage: `url(${JSON.stringify(src)})` }}
      />
      <img
        src={src}
        alt={alt}
        className={`absolute inset-0 h-full w-full object-contain object-top lg:object-center ${imageClassName}`}
      />
    </div>
  );
}
