import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import HeText from "@/components/he/HeText";
import { heBeyond as b } from "@/data/he/beyond";
import { heSite } from "@/data/he/site";
import { hebrewAlternates, hebrewOpenGraph } from "@/lib/he/canonical";

export const metadata: Metadata = {
  title: b.metaTitle,
  description: b.metaDescription,
  alternates: hebrewAlternates("/meever-labama"),
  ...hebrewOpenGraph("/meever-labama", { title: b.metaTitle, description: b.metaDescription }),
};

const eyebrow = "text-sm font-semibold text-brand-gold";
const h2 = "mt-3 text-3xl md:text-4xl font-heading font-bold leading-snug text-brand-text";
const body = "mt-4 text-lg leading-relaxed text-brand-text-secondary";
const strong = "mt-4 text-lg leading-relaxed font-medium text-brand-text";
const textLink = "font-semibold text-brand-gold underline underline-offset-4 hover:text-brand-text";

function Paras({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.filter((p) => p.trim() !== "").map((p) => (
        <p key={p} className={body}><HeText>{p}</HeText></p>
      ))}
    </>
  );
}

// Order follows a journey without naming it: the return (Chalalan), the
// charge (ambassador), the gift (the community talk, the workshops), where he
// belongs (the Amazon), and what he builds now (Lino Cambi).
export default function Page() {
  return (
    <div className="pb-16 md:pb-24">
      {/* Hero: Yossi paddling on Chalalán lake (owner rejected the sun-squint river portrait, 2026-12-07). */}
      <section className="relative overflow-hidden">
        <div className="relative h-[55vh] min-h-[22rem] max-h-[40rem]">
          <Image
            src="/images/yossi/chalalan/yossi-canoe.jpg"
            alt={b.hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_60%] md:object-[center_85%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/50 to-transparent" />
        </div>
        <div className="relative -mt-40 md:-mt-48 max-w-3xl mx-auto px-6">
          <p className={eyebrow}>{b.hero.eyebrow}</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-heading font-extrabold leading-tight text-brand-text">{b.hero.title}</h1>
          <p className="mt-6 text-lg md:text-xl leading-relaxed text-brand-text-secondary">{b.hero.intro}</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6">
        <section className="mt-20 grid gap-10 md:grid-cols-[1fr_minmax(0,20rem)] md:gap-14 items-start">
          <div>
            <p className={eyebrow}>{b.chalalan.eyebrow}</p>
            <h2 className={h2}>{b.chalalan.title}</h2>
            <Paras items={b.chalalan.body} />
            <p className={strong}>{b.chalalan.turn}</p>
            <Paras items={b.chalalan.built} />
            <ul className="mt-6 grid gap-2 border-s-2 border-brand-gold/40 ps-4 text-brand-text-secondary">
              {b.chalalan.facts.filter((f) => f.trim() !== "").map((f) => (
                <li key={f}><HeText>{f}</HeText></li>
              ))}
            </ul>
            <p className={body}><HeText>{b.chalalan.now}</HeText></p>
            <p className="mt-6">
              <a href={b.chalalan.linkHref} className={textLink} rel="noopener">
                {b.chalalan.linkLabel}
              </a>
            </p>
          </div>
          <Image
            src="/images/yossi/chalalan/yossi-with-elder.jpg"
            alt={b.chalalan.imageAlt}
            width={1201}
            height={1800}
            sizes="(min-width: 768px) 20rem, 100vw"
            // The photo starts level with the section title, below the small label (owner, 2026-12-07).
            className="w-full h-auto rounded-xl md:mt-10"
          />
        </section>

        <section className="mt-20 grid gap-10 md:grid-cols-2 md:gap-14 items-center">
          <div>
            <p className={eyebrow}>{b.ambassador.eyebrow}</p>
            <h2 className={h2}>{b.ambassador.title}</h2>
            <Paras items={b.ambassador.body} />
          </div>
          <Image
            src="/images/yossi/yossi-uchupiamona.jpg"
            alt={b.ambassador.imageAlt}
            width={1920}
            height={1281}
            sizes="(min-width: 768px) 32rem, 100vw"
            className="w-full h-auto rounded-xl"
          />
        </section>

        {b.give.title ? (
        <section className="mt-20">
          <p className={eyebrow}>{b.give.eyebrow}</p>
          <h2 className={h2}>{b.give.title}</h2>
          <Image
            src="/images/yossi/buy-one-give-one.jpg"
            alt={b.give.imageAlt}
            width={1920}
            height={726}
            sizes="(min-width: 1024px) 64rem, 100vw"
            className="mt-8 w-full h-auto rounded-xl"
          />
          <div className="max-w-3xl">
            <Paras items={b.give.body} />
            <p className="mt-6 text-xl leading-relaxed font-medium text-brand-text">{b.give.close}</p>
          </div>
        </section>
        ) : null}

        <section className="mt-20 grid gap-10 md:grid-cols-2 md:gap-14 items-center">
          <div>
            <p className={eyebrow}>{b.workshops.eyebrow}</p>
            <h2 className={h2}>{b.workshops.title}</h2>
            <Paras items={b.workshops.body} />
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <Link href={b.workshops.workshopHref} className={textLink}>{b.workshops.workshopLabel}</Link>
              <Link href={b.workshops.techniquesHref} className={textLink}>{b.workshops.techniquesLabel}</Link>
            </p>
          </div>
          <Image
            src="/images/yossi/workshops/workshop-circle-under-tree.jpg"
            alt={b.workshops.imageAlt}
            width={1920}
            height={1280}
            sizes="(min-width: 768px) 32rem, 100vw"
            className="w-full h-auto rounded-xl"
          />
        </section>

        <section className="mt-20 grid gap-10 md:grid-cols-2 md:gap-14 items-center">
          <Image
            src="/images/adventure/community-house-sjdu.jpg"
            alt={b.amazon.imageAlt}
            width={1600}
            height={1066}
            sizes="(min-width: 768px) 32rem, 100vw"
            className="w-full h-auto rounded-xl md:order-last"
          />
          <div>
            <p className={eyebrow}>{b.amazon.eyebrow}</p>
            <h2 className={h2}>{b.amazon.title}</h2>
            <Paras items={b.amazon.body} />
            <p className="mt-6">
              <Link href={b.amazon.lawsHref} className={textLink}>{b.amazon.lawsLabel}</Link>
            </p>
          </div>
        </section>

        <section className="mt-20">
          <p className={eyebrow}><HeText>{b.linoCambi.eyebrow}</HeText></p>
          {/* The land and the sea as they are: a real aerial photograph, not a render (owner asked for the beauty of the place, 2026-12-07). */}
          <Image
            src="/images/yossi/lino-cambi/view-from-lino-cambi.jpg"
            alt={b.linoCambi.imageAlt}
            width={1920}
            height={1437}
            sizes="(min-width: 1024px) 64rem, 100vw"
            className="mt-6 w-full h-auto max-h-[34rem] object-cover rounded-xl"
          />
          <div className="max-w-3xl">
            <p className={body}><HeText>{b.linoCambi.body}</HeText></p>
            <p className="mt-6">
              <a href={b.linoCambi.linkHref} className={textLink} rel="noopener">
                <HeText>{b.linoCambi.linkLabel}</HeText>
              </a>
            </p>
          </div>
        </section>

        <section className="mt-20 border-t border-white/10 pt-12 text-center">
          <p className="text-lg text-brand-text-secondary">{b.cta.body}</p>
          <div className="mt-6">
            <Button variant="gold" size="lg" href={heSite.bookingHref}>
              {b.cta.book}
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
