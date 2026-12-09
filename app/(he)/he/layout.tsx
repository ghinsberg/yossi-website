import type { Metadata } from "next";
import { preload } from "react-dom";
import "@/app/fonts-he.css";
import "@/app/(en)/globals.css";
import HeHeader from "@/components/he/HeHeader";
import HeFooter from "@/components/he/HeFooter";
import HeChat from "@/components/he/HeChat";
import HeMobileCTA from "@/components/he/HeMobileCTA";
import HeStructuredData from "@/components/he/HeStructuredData";
import HeDraftBanner from "@/components/he/HeDraftBanner";
import HeEditSlot from "@/components/he/dev/HeEditSlot";
import { heSite } from "@/data/he/site";
import { AGENT_ORDER_SCRIPT } from "@/lib/he/agentOrder";
import { HE_SHARE_DESCRIPTION, HE_SHARE_IMAGE, hebrewOpenGraphBase, shareTitle } from "@/lib/he/canonical";

// Heebo for both roles for now; alternatives (Assistant, Rubik) are judged in preview.
// Self-hosted in app/fonts-he.css with the weights the Hebrew pages use (normal,
// medium, semibold, bold, extrabold) and bound to the English layout's two CSS
// variable names, so font-heading / font-body just work.

const canonicalHost = process.env.HE_CANONICAL_HOST;
const live = process.env.HE_LIVE === "1";
// Visit counting (owner, 2026-12-10): the host's own counter, Vercel Web Analytics. No cookies, no
// visitor identity. Only on the launched site: the script exists only on the production project,
// and counting the draft would say nothing.
const countVisits = live && process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  // Never the English domain. Unset (relative URLs) until the Hebrew host is known.
  ...(canonicalHost ? { metadataBase: new URL(`https://${canonicalHost}`) } : {}),
  title: { default: heSite.meta.titleDefault, template: heSite.meta.titleTemplate },
  description: heSite.meta.description,
  // The Hebrew share image (WhatsApp and social previews). Relative URLs resolve
  // against metadataBase once the Hebrew host is set.
  openGraph: hebrewOpenGraphBase(),
  twitter: {
    card: "summary_large_image",
    // Draft prefix until launch, as on Open Graph; the tab title above has none.
    title: shareTitle(heSite.meta.titleDefault, live),
    description: HE_SHARE_DESCRIPTION,
    images: [HE_SHARE_IMAGE.url],
  },
  robots: live ? { index: true, follow: true } : { index: false, follow: false },
};

// Heebo's latin and hebrew subsets render above the fold on every Hebrew page.
// preload() emits one <link rel="preload"> each in <head>.
const FONT_PRELOADS = ["heebo-latin", "heebo-hebrew"];
const FONT_PRELOAD = { as: "font", type: "font/woff2", crossOrigin: "anonymous" } as const;

export default function HebrewRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  for (const f of FONT_PRELOADS) preload(`/fonts/${f}.woff2`, FONT_PRELOAD);
  return (
    // suppressHydrationWarning: the inline script below may set
    // data-agent-order on <html> before React hydrates.
    <html lang="he" dir="rtl" className="h-full" suppressHydrationWarning>
      <head>
        {/* Render-blocking and tiny: decides this visit's agent order before the
            first paint, so the booking page never shows a swap (lib/he/agentOrder.ts). */}
        <script dangerouslySetInnerHTML={{ __html: AGENT_ORDER_SCRIPT }} />
        {countVisits ? (
          <>
            <script dangerouslySetInnerHTML={{ __html: "window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};" }} />
            <script defer src="/_vercel/insights/script.js" />
          </>
        ) : null}
      </head>
      {/* --he-banner-h is the draft banner's height; the sticky header sits below it. Both go at launch. */}
      <body className="bg-brand-bg text-brand-text font-body antialiased [--he-banner-h:2rem]">
        {/* Needs an absolute origin, so only once the Hebrew canonical host is set. */}
        {canonicalHost ? <HeStructuredData base={`https://${canonicalHost}`} /> : null}
        <HeDraftBanner />
        <HeHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <HeMobileCTA />
        {/* Yossi.ai in writing, Hebrew only, no voice yet (owner, 2026-12-09). */}
        <HeChat />
        <HeFooter />
        {/* Development only (npm run he:edit): renders nothing in a production build. */}
        <HeEditSlot />
      </body>
    </html>
  );
}
