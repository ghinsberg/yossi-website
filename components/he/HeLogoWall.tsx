import Image from "next/image";

// Client logos for the Hebrew home page: one light band, every logo in colour
// on the same background, in a still grid (no marquee, nothing duplicated).
// The tiles live in public/images/clients-light: 520x300, white background, so
// multiply blending melts the tile into the band. Brand names are Latin, so the
// grid runs left-to-right.
export default function HeLogoWall({ items }: { items: readonly { name: string; slug: string }[] }) {
  return (
    <ul dir="ltr" className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-4 md:gap-x-10 md:gap-y-6 items-center">
      {items.map((item) => (
        <li key={item.slug} className="flex items-center justify-center">
          <Image
            src={`/images/clients-light/${item.slug}.png`}
            alt={item.name}
            width={260}
            height={150}
            sizes="(min-width: 1024px) 180px, (min-width: 640px) 22vw, 30vw"
            className="h-auto w-full max-w-[180px] mix-blend-multiply"
            loading="lazy"
          />
        </li>
      ))}
    </ul>
  );
}
