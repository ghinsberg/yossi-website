import type { Metadata } from "next";
import PageIntro from "@/components/he/PageIntro";
import ListOrNothing from "@/components/he/ListOrNothing";
import VideoList from "@/components/he/VideoList";
import HeText from "@/components/he/HeText";
import { heVideos, heVideosPage as p, orderVideos } from "@/data/he/videos";
import { heHome } from "@/data/he/home";
import { hebrewAlternates, hebrewOpenGraph } from "@/lib/he/canonical";

export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.metaDescription,
  alternates: hebrewAlternates("/video"),
  ...hebrewOpenGraph("/video", { title: p.metaTitle, description: p.metaDescription }),
};

const h2 = "text-2xl md:text-3xl font-heading font-bold text-brand-text";

// Two groups: clips from Israeli stages ("he") first, then the rest. Each group
// renders only when it has clips, so no heading ever stands alone.
export default function Page() {
  // A row whose title was blanked is hidden.
  const ordered = orderVideos(heVideos).filter((v) => v.title.trim() !== "");
  const israel = ordered.filter((v) => v.language === "he");
  const world = ordered.filter((v) => v.language !== "he" && v.group !== "film");
  const film = ordered.filter((v) => v.group === "film");
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
      <PageIntro title={p.title} intro={p.intro} />
      {/* The top screen: the English speaker reel, until his Hebrew film replaces it. The Israeli talk follows in the list (owner, 2026-12-07). */}
      <figure className="mt-10">
        <div className="rounded-2xl overflow-hidden aspect-video bg-black">
          <video controls playsInline preload="none" poster="/images/stage/carousel_bkk_for_website.jpg" aria-label={heHome.reel.videoLabel} className="w-full h-full object-cover">
            <source src="/videos/speaker-reel.mp4" type="video/mp4" />
          </video>
        </div>
        <figcaption className="mt-3 text-brand-text-secondary">
          {heHome.reel.caption}
          {heHome.reel.duration ? <> {heHome.reel.duration}</> : null}
        </figcaption>
      </figure>
      <div className="mt-12 grid gap-16">
        <ListOrNothing items={israel}>
          {(items) => (
            <section>
              <h2 className={`mb-6 ${h2}`}>{p.hebrewHeading}</h2>
              <VideoList videos={items} embedTitlePrefix={p.embedTitlePrefix} />
            </section>
          )}
        </ListOrNothing>
        <ListOrNothing items={world}>
          {(items) => (
            <section>
              <h2 className={`mb-2 ${h2}`}>{p.englishHeading}</h2>
              {p.englishNote ? <p className="mb-6 text-brand-text-secondary">{p.englishNote}</p> : null}
              <VideoList videos={items} embedTitlePrefix={p.embedTitlePrefix} />
            </section>
          )}
        </ListOrNothing>
        <ListOrNothing items={film}>
          {(items) => (
            <section>
              <h2 className={`mb-2 ${h2}`}><HeText>{p.filmHeading}</HeText></h2>
              {p.filmNote ? <p className="mb-6 text-brand-text-secondary">{p.filmNote}</p> : null}
              <VideoList videos={items} embedTitlePrefix={p.embedTitlePrefix} />
            </section>
          )}
        </ListOrNothing>
      </div>
    </div>
  );
}
