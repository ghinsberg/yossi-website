import Link from "next/link";
import { heSite } from "@/data/he/site";
import { siteConfig } from "@/data/siteConfig";

export default function HeFooter() {
  const f = heSite.footer;
  return (
    <footer className="bg-brand-bg border-t border-brand-gold/20 pt-16 pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid grid-cols-1 gap-12 ${f.contactPlaceholder ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
          <div>
            <Link href="/" className="font-heading font-extrabold text-2xl text-brand-text">
              {heSite.name}
            </Link>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-brand-gold mb-4">{f.navTitle}</h2>
            <nav aria-label={heSite.ui.footerNav}>
            <ul className="space-y-3">
              {heSite.nav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1 text-sm text-brand-text-secondary hover:text-brand-text transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            </nav>
          </div>

          {f.more.length > 0 ? (
            <div>
              <h2 className="text-sm font-semibold text-brand-gold mb-4">{f.moreTitle}</h2>
              <ul className="space-y-3">
                {f.more.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1 text-sm text-brand-text-secondary hover:text-brand-text transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* Shown only while contactPlaceholder has text (cleared 2026-11-24). Both agents' phone, WhatsApp and email live on the booking page cards. */}
          {f.contactPlaceholder ? (
            <div>
              <h2 className="text-sm font-semibold text-brand-gold mb-4">{f.contactTitle}</h2>
              <p className="text-sm text-brand-text-secondary">{f.contactPlaceholder}</p>
            </div>
          ) : null}
        </div>

        {/* His social accounts, the same six as on the English site (owner, 2026-12-09). Brand names stay in Latin. */}
        <div className="mt-12">
          <div className="flex items-center gap-4">
            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white/50 hover:text-brand-gold transition">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-white/50 hover:text-brand-gold transition">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a href={siteConfig.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-white/50 hover:text-brand-gold transition">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z" />
              </svg>
            </a>
            <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-white/50 hover:text-brand-gold transition">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href={siteConfig.social.x} target="_blank" rel="noopener noreferrer" aria-label="X" className="text-white/50 hover:text-brand-gold transition">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.264 5.633 5.9-5.633zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/50 hover:text-brand-gold transition">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-brand-text-secondary">
          <nav aria-label={heSite.ui.legalNav}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {f.legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-2 hover:text-brand-text transition">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          </nav>
          {/* The label is Hebrew, so no lang="en"; hrefLang marks the English target. */}
          <p>
            <a
              href={heSite.englishSiteUrl}
              hrefLang="en"
              className="inline-block py-2 hover:text-brand-text transition"
            >
              {heSite.englishSiteLabel}
            </a>
          </p>
          <p>{f.rights}</p>
        </div>
      </div>
    </footer>
  );
}
