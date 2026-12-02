import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { homeClientContent } from "@/lib/content-client";
import { ORGANIZATION_ID, SITE_URL, absoluteUrl } from "@/lib/seo";
import { ContentProvider } from "@/components/providers/content-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/layout/navbar";
import AtlasHero from "@/components/sections/hero";
import WhyAttend from "@/components/sections/why-attend";
import KeynoteIntro from "@/components/sections/keynote-intro";
import HowItWorks from "@/components/sections/how-it-works";
import FUIBentoGridDark from "@/components/sections/tracks";
import FieldsBeam from "@/components/sections/fields-beam";
import Speakers from "@/components/sections/speakers";
import CallForSpeakers from "@/components/sections/call-for-speakers";
import Agenda from "@/components/sections/agenda";
import StickyFeatureSection from "@/components/sections/highlights";
import Gallery from "@/components/sections/gallery";
import TestimonialsMarquee from "@/components/sections/testimonials";
import Tickets from "@/components/sections/tickets";
import Travel from "@/components/sections/travel";
import Sponsors from "@/components/sections/sponsors";
import CtaBanner from "@/components/sections/cta-banner";
import Faq from "@/components/sections/faq";
import Blog from "@/components/sections/blog-preview";
import SiteFooter from "@/components/layout/site-footer";
import Tone from "@/components/layout/tone";

// Sections hidden for now. Nothing is deleted: set one back to `true` to show it again.
const SHOW = {
  howItWorks: false, // "Three simple steps to your seat."
  tracks: false, // TRACKS
  tickets: false, // TICKETS
};

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Page() {
  const content = await getContent();
  return (
    <ContentProvider value={homeClientContent(content)}>
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      <div className="container mx-auto px-4">
        <Navbar />
      </div>
      <main>
      <AtlasHero />
      <KeynoteIntro />
      <Tone tone="white">
        <WhyAttend id="why" />
      </Tone>
      {SHOW.howItWorks && <HowItWorks />}
      {SHOW.tracks && (
        <Tone tone="dark">
          <FUIBentoGridDark id="tracks" />
        </Tone>
      )}
      <FieldsBeam id="fields" />
      <Speakers id="speakers" />
      <CallForSpeakers id="cfp" />
      <Tone tone="white">
        <Agenda id="agenda" />
      </Tone>
      <StickyFeatureSection />
      <Gallery id="gallery" />
      <Tone tone="dark">
        <TestimonialsMarquee />
      </Tone>
      {SHOW.tickets && (
        <Tone tone="white">
          <Tickets id="tickets" />
        </Tone>
      )}
      <Travel id="travel" />
      <Sponsors id="sponsors" />
      <Tone tone="white">
        <Blog id="blog" />
      </Tone>
      <CtaBanner id="register" />
      <Faq id="faq" />
      </main>
      <SiteFooter id="contact" />
    </div>
      <HomeSchema faqs={content.faqs} summary={content.conferenceSettings.flagship.summary} />
    </ContentProvider>
  );
}

/** The summit and its FAQ for search engines. No prices or street address: those are not confirmed yet. */
function HomeSchema({ faqs, summary }: { faqs: { q: string; a: string }[]; summary: string }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Event",
            name: "Atlas Global Summit 2026",
            description: summary,
            startDate: "2026-11-18T09:00:00+05:30",
            endDate: "2026-11-20T18:00:00+05:30",
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
            location: [
              { "@type": "Place", name: "Hyderabad", address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" } },
              { "@type": "VirtualLocation", url: SITE_URL },
            ],
            image: [absoluteUrl("/og.jpg")],
            url: SITE_URL,
            organizer: { "@id": ORGANIZATION_ID },
          },
          {
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ],
      }}
    />
  );
}
