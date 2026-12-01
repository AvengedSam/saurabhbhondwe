// A screenshot in a post or case study, with an optional caption. Wide ones break out of the text column.
import Image from "next/image";

export default function Shot({
  src,
  alt,
  w,
  h,
  caption,
  wide = false,
}: {
  src: string;
  alt: string;
  w: number;
  h: number;
  caption?: string;
  wide?: boolean;
}) {
  return (
    <figure className={`not-prose my-9 ${wide ? "lg:-mx-24" : ""}`}>
      <Image src={src} alt={alt} width={w} height={h} className="h-auto w-full rounded-xl ring-1 ring-line" sizes="(min-width: 1024px) 900px, 100vw" />
      {caption && <figcaption className="mt-3 font-sans text-sm leading-relaxed text-ink-3">{caption}</figcaption>}
    </figure>
  );
}
