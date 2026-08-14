import Image from "next/image";

/**
 * Grey-framed image treatment: a thin mat around every artifact, with a
 * mono caption below. This is the site's visual signature — it appears
 * consistently across every case study so the reader learns to expect it.
 */
export function FramedImage({
  src,
  alt,
  caption,
  width = 1400,
  height = 900,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}) {
  return (
    <figure className="my-8">
      <div className="border border-line bg-white p-2 md:p-3">
        <div className="border border-line/70">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="w-full h-auto"
          />
        </div>
      </div>
      {caption && (
        <figcaption className="mt-2 font-mono text-xs uppercase tracking-wider text-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
