import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import MeditationPlayer from "@/components/he/MeditationPlayer";
import { heMeditations as p, heMeditationDays as days, heMeditationsPlaylistUrl as playlist } from "@/data/he/meditations";

// The meditations series ("Lashevet beyachad"): his 100 guided meditations, free. Hidden until he says yes: not in the menu,
// not in the sitemap, never indexed (brief 2026-12-27, docs/plans/2026-12-27-meditations-page-brief.md).
export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.metaDescription,
  robots: { index: false, follow: false },
};

export default function Page() {
  const itemList = days.length
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: p.title,
        itemListElement: days.map((d) => ({
          "@type": "ListItem",
          position: d.day,
          url: `https://www.youtube.com/watch?v=${d.videoId}`,
          name: `${p.dayLabel} ${d.day}: ${d.title}`,
        })),
      }
    : null;
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
      <header className="max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-brand-text">{p.title}</h1>
        <p className="mt-5 text-xl leading-relaxed text-brand-text-secondary">{p.lead}</p>
      </header>

      {days[0] ? (
        <div className="mt-10 relative aspect-video rounded-2xl overflow-hidden bg-black max-w-3xl">
          <MeditationPlayer videoId={days[0].videoId} label={`${p.playLabel} ${days[0].day}`} />
        </div>
      ) : null}

      <section className="mt-14 max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-text">{p.storyTitle}</h2>
        <div className="mt-5 grid gap-4 text-lg leading-relaxed text-brand-text-secondary">
          {p.story.filter((s) => s.trim() !== "").map((s) => <p key={s}>{s}</p>)}
        </div>
      </section>

      <section className="mt-14 max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-text">{p.howTitle}</h2>
        <ul className="mt-5 grid gap-3 text-lg text-brand-text-secondary">
          {p.how.filter((s) => s.trim() !== "").map((s) => (
            <li key={s} className="border-s-2 border-brand-gold/40 ps-4">{s}</li>
          ))}
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="days">
        <h2 id="days" className="text-2xl md:text-3xl font-heading font-bold text-brand-text">{p.daysTitle}</h2>
        {days.length ? (
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {days.map((d) => (
              <li key={d.day}>
                <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
                  <MeditationPlayer videoId={d.videoId} label={`${p.playLabel} ${d.day}`} />
                </div>
                <p className="mt-3 text-brand-text">
                  <span className="text-brand-gold">{p.dayLabel} {d.day}</span> · {d.title}
                </p>
                {d.duration ? <p className="text-sm text-brand-text-secondary">{d.duration}</p> : null}
              </li>
            ))}
          </ol>
        ) : (
          <p data-coming-soon className="mt-6 text-lg text-brand-text-secondary">{p.comingSoon}</p>
        )}
      </section>

      <div className="mt-16 flex flex-col sm:flex-row gap-4">
        {playlist ? (
          <Button variant="gold" href={playlist}>
            {p.playlistLabel}
          </Button>
        ) : null}
        <Button variant="outline" href="/">
          {p.home}
        </Button>
      </div>

      {itemList ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} /> : null}
    </div>
  );
}
