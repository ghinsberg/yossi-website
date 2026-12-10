import type { Metadata } from "next";
import PageIntro from "@/components/he/PageIntro";
import ListOrNothing from "@/components/he/ListOrNothing";
import MediaList from "@/components/he/MediaList";
import Image from "next/image";
import HeText from "@/components/he/HeText";
import HeVideoEmbed from "@/components/he/HeVideoEmbed";
import { heAsSeenIn, heIsraelMedia, heMedia, heMediaPage as p } from "@/data/he/media";
import { hebrewAlternates, hebrewOpenGraph } from "@/lib/he/canonical";

export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.metaDescription,
  alternates: hebrewAlternates("/tikshoret"),
  ...hebrewOpenGraph("/tikshoret", { title: p.metaTitle, description: p.metaDescription }),
};

const h2 = "text-2xl md:text-3xl font-heading font-bold text-brand-text";
const link = "font-semibold text-brand-gold underline underline-offset-4 hover:text-brand-text";
// An item whose title is "" is held back: it renders nothing, not even its link.
// Dated items first, newest on top, so the podcasts sit together; undated
// items keep their order after them. The data order itself is not touched.
const israelMedia = heIsraelMedia
  .filter((m) => m.title.trim() !== "")
  .map((m, i) => ({ m, i }))
  .sort((a, b) => (b.m.year ?? 0) - (a.m.year ?? 0) || a.i - b.i)
  .map(({ m }) => m);

export default function Page() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
      <PageIntro title={p.title} intro={p.intro} />
      {/* Israeli media first, as the design asks. */}
      <ListOrNothing items={israelMedia}>
        {(items) => (
          <section className="mt-12">
            <h2 className={h2}>{p.israelTitle}</h2>
            <ul className="mt-6 grid gap-4">
              {items.map((m) => (
                <li key={m.title} className="rounded-xl border border-brand-gold/20 p-5">
                  <p className="text-sm text-brand-gold">
                    <HeText>{m.outlet}</HeText>
                    {m.year ? <> · {m.year}</> : null}
                  </p>
                  <p className={m.publishedHeadline ? "mt-1 text-lg font-semibold text-brand-text" : "mt-1 text-brand-text-secondary"}>
                    <HeText>{m.title}</HeText>
                  </p>
                  {m.url ? (
                    <a href={m.url} className="mt-2 inline-block text-brand-gold underline" rel="noopener">
                      {p.readCta}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        )}
      </ListOrNothing>
      <section className="mt-12">
        <h2 className={h2}>{p.worldTitle}</h2>
        <ListOrNothing items={heMedia}>
          {(items) => (
            <div className="mt-6">
              <MediaList items={items} readCta={p.readCta} />
            </div>
          )}
        </ListOrNothing>
        {p.tvLinks.length > 0 ? (
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-brand-text-secondary">
            <span>{p.tvLinksTitle}</span>
            {p.tvLinks.map((l) => (
              <a key={l.url} href={l.url} className={link} rel="noopener">
                <bdi>{l.label}</bdi>
              </a>
            ))}
          </div>
        ) : null}
      </section>

      <section className="mt-16">
        <h2 className={h2}>{p.filmTitle}</h2>
        <p className="mt-4 text-lg font-semibold text-brand-text">
          <bdi lang="en">{p.film.titleEn}</bdi> · {p.film.year}
        </p>
        <p className="mt-2 text-lg leading-relaxed text-brand-text-secondary"><HeText>{p.film.body}</HeText></p>
        <div className="mt-6">
          <HeVideoEmbed youtubeId={p.film.trailerId} title={p.film.trailerTitle} />
        </div>
        <p className="mt-3 text-sm text-brand-text-secondary">{p.film.trailerNote}</p>
      </section>

      <section className="mt-16">
        <h2 className={h2}>{p.booksTitle}</h2>
        <ul className="mt-6 grid gap-10 sm:grid-cols-2">
          {p.books.map((b) => (
            <li key={b.titleEn}>
              <figure className="max-w-[12rem]">
                <Image
                  src={b.cover}
                  alt={b.coverAlt}
                  width={b.coverWidth}
                  height={b.coverHeight}
                  sizes="12rem"
                  className="w-full h-auto rounded-lg"
                />
                {b.coverCaption && (
                  <figcaption className="mt-2 text-xs text-brand-text-secondary"><HeText>{b.coverCaption}</HeText></figcaption>
                )}
              </figure>
              <h3 className="mt-4 text-xl font-heading font-bold text-brand-text">{b.title}</h3>
              <p className="mt-1 text-sm text-brand-text-secondary"><bdi lang="en">{b.titleEn}</bdi></p>
              <p className="mt-2 leading-relaxed text-brand-text-secondary">{b.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className={h2}>{p.albumTitle}</h2>
        <p className="mt-4 text-lg font-semibold text-brand-text">
          <bdi lang="en">{p.album.titleEn}</bdi> · {p.album.year}
        </p>
        <p className="mt-2 text-lg leading-relaxed text-brand-text-secondary"><HeText>{p.album.body}</HeText></p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {p.albumLinks.map((l) => (
            <a key={l.url} href={l.url} className={link} rel="noopener">
              <bdi>{l.label}</bdi>
            </a>
          ))}
        </p>
        {p.lawsAlbum.body && (
          <>
            <p className="mt-10 text-lg font-semibold text-brand-text">
              <bdi lang="en">{p.lawsAlbum.titleEn}</bdi>
            </p>
            <p className="mt-2 text-lg leading-relaxed text-brand-text-secondary"><HeText>{p.lawsAlbum.body}</HeText></p>
            <p className="mt-4">
              <a href={p.lawsAlbum.url} className={link} rel="noopener">
                <HeText>{p.lawsAlbum.linkLabel}</HeText>
              </a>
            </p>
          </>
        )}
      </section>

      <section className="mt-16">
        <h3 className="text-lg font-heading font-bold text-brand-text">{p.asSeenInTitle}</h3>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-brand-text-secondary">
          {heAsSeenIn.map((name) => (
            <li key={name}>
              <bdi>{name}</bdi>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
