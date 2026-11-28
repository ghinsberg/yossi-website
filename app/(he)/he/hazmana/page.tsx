import type { Metadata } from "next";
import PageIntro from "@/components/he/PageIntro";
import HeAgentCards from "@/components/he/HeAgentCards";
import HeBookingForm from "@/components/he/HeBookingForm";
import { heBooking as p } from "@/data/he/booking";
import { hebrewAlternates, hebrewOpenGraph } from "@/lib/he/canonical";

// Any query string is ignored and the canonical has none. Both agents always
// show, and the visitor chooses one in the form (no default).
export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.metaDescription,
  alternates: hebrewAlternates("/hazmana"),
  ...hebrewOpenGraph("/hazmana", { title: p.metaTitle, description: p.metaDescription }),
};

export default function Page() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
      <PageIntro title={p.title} intro={p.intro} />
      <div className="mt-10">
        {/* Both agents, equally, then the form with its required choice of agent. */}
        <HeAgentCards />
        <HeBookingForm />
      </div>
    </div>
  );
}
