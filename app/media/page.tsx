import Button from "@/components/ui/Button";
import YoutubeEmbed from "@/components/ui/YoutubeEmbed";
import { mediaLogos } from "@/data/clients";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Media & Books",
  description:
    "Bestselling author of Jungle (1M+ copies, 20 languages). Daniel Radcliffe film. Discovery Channel. TEDx. Press kit and speaker resources.",
  openGraph: {
    title: "Media & Books | Yossi Ghinsberg",
    description:
      "Bestselling author of Jungle (1M+ copies, 20 languages). Daniel Radcliffe film. Discovery Channel. TEDx. Press kit and speaker resources.",
    images: [
      {
        url: "https://yossighinsberg.com/images/headshots/yossi-headshot-1.jpg",
        width: 1200,
        height: 630,
        alt: "Yossi Ghinsberg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Media & Books | Yossi Ghinsberg",
    description:
      "Bestselling author of Jungle (1M+ copies, 20 languages). Daniel Radcliffe film. Discovery Channel. TEDx. Press kit and speaker resources.",
    images: ["https://yossighinsberg.com/images/headshots/yossi-headshot-1.jpg"],
  },
};


export default function MediaPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="bg-brand-bg py-24 md:py-32 text-center px-6">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-text">
          Media &amp; Books
        </h1>
        <p className="text-lg md:text-xl text-brand-text-secondary mt-4 max-w-2xl mx-auto leading-relaxed">
          From bestselling books to a Hollywood film, Discovery Channel features,
          and stages around the world &mdash; Yossi&apos;s story has reached
          millions across every medium.
        </p>
        <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-8" />
      </section>

      {/* 2. As Seen In */}
      <section className="bg-brand-bg pb-16 md:pb-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-sm uppercase tracking-[0.2em] text-brand-text-secondary mb-10">
            As Seen In
          </p>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-8 items-center justify-items-center">
            {mediaLogos.map((logo) => (
              <div key={logo.slug} className="flex flex-col items-center gap-2">
                <img
                  src={`/images/media/${logo.slug}.svg`}
                  alt={logo.name}
                  loading="lazy"
                  className="h-10 md:h-12 w-auto opacity-60 hover:opacity-100 transition-opacity duration-300 brightness-0 invert"
                />
                <span className="text-xs text-brand-text-secondary/60">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Books Section */}
      <section className="bg-brand-light-bg py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 text-center mb-4">
            Books
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-xl mx-auto">
            Two books that distill a lifetime of survival, leadership, and the
            wisdom of nature.
          </p>

          {/* Jungle */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-20">
            <div className="flex justify-center">
              <img
                src="/images/books/jungle-book.jpg"
                alt="Jungle by Yossi Ghinsberg"
                className="w-56 md:w-64 rounded-lg shadow-2xl"
              />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-gray-900">
                Jungle
              </h3>
              <p className="text-brand-gold font-semibold text-sm uppercase tracking-wide mt-1 mb-4">
                International Bestseller
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                The gripping true story of survival that captivated readers
                worldwide. Lost and alone in the Bolivian Amazon for 20 days,
                Yossi faced starvation, predators, and the limits of human
                endurance &mdash; and emerged with a story that changed millions
                of lives.
              </p>
              <ul className="space-y-2 text-gray-600 mb-8">
                <li className="flex items-start gap-2">
                  <span className="text-brand-gold mt-1">&#9679;</span>
                  1M+ copies sold worldwide
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-gold mt-1">&#9679;</span>
                  Published in 20 languages
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-gold mt-1">&#9679;</span>
                  Available as Audible audiobook, narrated by Yossi
                </li>
              </ul>
              <Button variant="gold" href="https://www.amazon.com/Jungle-Harrowing-Adventure-Danger-Survival/dp/1849538824">
                Buy on Amazon &rarr;
              </Button>
            </div>
          </div>

          {/* Laws of the Jungle */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="order-2 md:order-1">
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-gray-900">
                Laws of the Jungle
              </h3>
              <p className="text-brand-teal font-semibold text-sm uppercase tracking-wide mt-1 mb-4">
                Leadership &amp; Nature
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                What can the jungle teach us about leading through disruption?
                Published by Brockman Inc., this book applies nature&apos;s
                principles to modern leadership &mdash; from resilience and
                adaptation to the ecosystems that sustain high-performing teams.
              </p>
              <ul className="space-y-2 text-gray-600 mb-8">
                <li className="flex items-start gap-2">
                  <span className="text-brand-teal mt-1">&#9679;</span>
                  Published by Brockman Inc.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-teal mt-1">&#9679;</span>
                  ISBN: 978-1-7225-0053-9
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-teal mt-1">&#9679;</span>
                  Nature&apos;s principles applied to leadership
                </li>
              </ul>
              <Button variant="teal" href="https://www.amazon.com/Laws-Jungle-Jaguars-Self-help-Books/dp/0977171914">
                Buy on Amazon &rarr;
              </Button>
            </div>
            <div className="flex justify-center order-1 md:order-2">
              <img
                src="/images/books/laws-of-the-jungle-book.jpg"
                alt="Laws of the Jungle by Yossi Ghinsberg"
                className="w-56 md:w-64 rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Film Section */}
      <section className="bg-brand-bg py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-text text-center mb-4">
            The Film
          </h2>
          <p className="text-center text-brand-text-secondary mb-16 max-w-xl mx-auto">
            Yossi&apos;s survival story brought to life on the big screen.
          </p>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Video embed */}
            <div className="aspect-video rounded-xl overflow-hidden shadow-2xl bg-gray-900">
              <iframe
                src="https://www.youtube.com/embed/Zlztb8QXGTg"
                title="Jungle (2017) Official Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="w-full h-full"
              />
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-brand-text">
                Jungle (2017)
              </h3>
              <p className="text-brand-gold text-sm uppercase tracking-wide font-semibold mt-1 mb-4">
                Starring Daniel Radcliffe
              </p>
              <p className="text-brand-text-secondary leading-relaxed mb-6">
                Directed by Greg McLean, this feature film brings Yossi&apos;s
                harrowing 20-day survival in the Bolivian Amazon to vivid
                cinematic life. Daniel Radcliffe delivers a raw, physical
                performance that captures the terror and triumph of one
                man&apos;s fight to stay alive against impossible odds.
              </p>
              <div className="flex flex-wrap gap-3 text-sm">
                <span className="px-3 py-1 rounded-full bg-brand-surface text-brand-text-secondary">
                  Drama
                </span>
                <span className="px-3 py-1 rounded-full bg-brand-surface text-brand-text-secondary">
                  Adventure
                </span>
                <span className="px-3 py-1 rounded-full bg-brand-surface text-brand-text-secondary">
                  Based on a True Story
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TV Section */}
      <section className="bg-brand-surface py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-text mb-4">
            Television
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mb-12" />

          <div className="bg-brand-bg/50 rounded-2xl p-8 md:p-12">
            <p className="text-brand-gold text-sm uppercase tracking-[0.2em] font-semibold mb-2">
              Discovery Channel / Animal Planet
            </p>
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-brand-text mb-2">
              &ldquo;I Shouldn&apos;t Be Alive&rdquo;
            </h3>
            <p className="text-brand-text-secondary text-sm mb-6">
              Season 1, Episode 3 &mdash; &ldquo;Escape from the
              Amazon&rdquo; (2005)
            </p>
            <p className="text-brand-text-secondary leading-relaxed max-w-2xl mx-auto mb-8">
              Yossi&apos;s survival story was dramatised for the hit Discovery
              Channel series that chronicles real-life tales of people who
              narrowly escaped death. The episode takes viewers deep into the
              Bolivian Amazon, recreating the 20 days that would change
              Yossi&apos;s life forever.
            </p>

            {/* Full episode — click to play */}
            <div className="aspect-video rounded-xl overflow-hidden shadow-2xl mb-8 max-w-3xl mx-auto">
              <YoutubeEmbed
                videoId="myPx-zAA_1Q"
                title="I Shouldn't Be Alive — Escape from the Amazon (Full Episode)"
              />
            </div>

            {/* Streaming links */}
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://tubitv.com/tv-shows/540753/s01-e03-escape-from-the-amazon"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-brand-gold/20 transition-colors"
              >
                Watch Free on Tubi
              </a>
              <a
                href="https://www.primevideo.com/detail/0MQBI5Y0ZM4LQ4P0UD5KKPLQZB"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-brand-text-secondary text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-white/10 transition-colors"
              >
                Amazon Prime Video
              </a>
              <a
                href="https://tv.apple.com/show/i-shouldnt-be-alive/umc.cmc.198vh3o8m0352lj4f33whq4f"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-brand-text-secondary text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-white/10 transition-colors"
              >
                Apple TV
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Album */}
      <section className="bg-brand-bg py-20 md:py-28 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-text text-center mb-4">
            Music
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mb-12" />
          <div className="max-w-3xl mx-auto">
            <h3 className="text-xl md:text-2xl font-heading font-bold text-brand-gold mb-5">
              Mr Sleep and the Flying Green Toad
            </h3>
            <p className="text-brand-text-secondary text-lg leading-relaxed">
              In 2008, Yossi released an album of world music and global fusion
              with musicians Avishai Barnatan and Amir Paiss. Thirteen tracks.
              Every lyric written by him.
            </p>
            <p className="text-brand-text-secondary text-lg leading-relaxed mt-4">
              &ldquo;A musical journey that will enchant children and adults alike.&rdquo;
              A completely different side of the same man. Available on Spotify
              and Apple Music.
            </p>
            <div className="flex flex-wrap gap-4 mt-7">
              <a
                href="https://open.spotify.com/track/5itX3vGLG1W2Ym8kEbisEB"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gold border border-brand-gold/40 px-5 py-2.5 rounded-full hover:bg-brand-gold/10 transition-colors"
              >
                Listen on Spotify
              </a>
              <a
                href="https://music.apple.com/au/album/mr-sleep-and-the-flying-green-toad/275222572"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-text-secondary border border-white/10 px-5 py-2.5 rounded-full hover:bg-white/5 transition-colors"
              >
                Apple Music
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Press Kit */}
      <section className="bg-brand-bg py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-text mb-4">
            Press &amp; Media Inquiries
          </h2>
          <p className="text-brand-text-secondary leading-relaxed mb-8">
            Need materials for your event? High-resolution photos, bios, and
            speaker one-sheets are available on request.
          </p>
          <a
            href="/yossi-ghinsberg-speaker-onesheet.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm border border-brand-gold text-brand-gold font-semibold hover:bg-brand-gold hover:text-black transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
            </svg>
            Download Speaker One-Sheet
          </a>
          <p className="text-brand-text-secondary text-sm mt-8">
            For press inquiries, contact{" "}
            <a
              href="mailto:michael@encorespeakers.com.au"
              className="text-brand-gold hover:text-brand-gold-light transition-colors underline underline-offset-4"
            >
              michael@encorespeakers.com.au
            </a>
          </p>
        </div>
      </section>

      {/* 7. Bottom CTA */}
      <section className="bg-brand-gold py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-black mb-4">
            Bring Yossi to Your Next Event
          </h2>
          <p className="text-black/70 mb-8 max-w-xl mx-auto">
            The story that inspired a bestseller, a Hollywood film, and millions
            of people &mdash; delivered live to your audience.
          </p>
          <Button
            variant="outline"
            size="lg"
            href="/book-yossi"
            className="border-black text-black hover:bg-black hover:text-brand-gold"
          >
            Book Yossi &rarr;
          </Button>
        </div>
      </section>
    </>
  );
}
