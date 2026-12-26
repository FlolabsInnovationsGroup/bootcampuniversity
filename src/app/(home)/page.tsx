import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./bcu-home.css";
import { JsonLd } from "@/components/json-ld";
import { faqAnswerText, faqItems } from "@/components/bcu-home/home-content";
import { Hero } from "@/components/bcu-home/hero";
import { ProjectRail } from "@/components/bcu-home/project-rail";
import { Reveals } from "@/components/bcu-home/reveals";
import { HomeFooter } from "@/components/bcu-home/site-footer";
import { SiteHeader } from "@/components/bcu-home/site-header";
import {
  CareersSection,
  CloseSection,
  EcosystemSection,
  FaqSection,
  HowSection,
  LearningSection,
  MattersSection,
  PodcastSection,
  TestimonialSection,
  WhySection
} from "@/components/bcu-home/sections";
import { jsonLdGraph, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { SITE_DESCRIPTION, absoluteUrl } from "@/lib/site";

// DM Sans as a variable font (weights 400-600 and the optical-size axis, as the v16 design loads it).
const dmSans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-dm-sans"
});

const HOME_TITLE = "Innovation Bootcamp University | Real Remote Internships";

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  absoluteTitle: true,
  description: SITE_DESCRIPTION,
  path: "/"
});

const homeJsonLd = jsonLdGraph(
  webPageJsonLd({
    name: HOME_TITLE,
    description: SITE_DESCRIPTION,
    path: "/"
  }),
  {
    "@type": "FAQPage",
    "@id": absoluteUrl("/#faq"),
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: faqAnswerText(item) }
    }))
  }
);

export default function HomePage() {
  return (
    <div className={`bcu16 ${dmSans.variable}`}>
      <a className="skip" href="#main">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main">
        <Hero />

        <section className="sec sec--rail" id="projects" aria-labelledby="cs-h">
          <div className="wrap">
            <p className="eyebrow">Case studies</p>
            <h2 id="cs-h">You&apos;ll be part of...</h2>
          </div>
          <ProjectRail />
        </section>

        <WhySection />
        <MattersSection />
        <HowSection />
        <CareersSection />
        <LearningSection />
        <EcosystemSection />
        <TestimonialSection />
        <PodcastSection />
        <FaqSection />
        <CloseSection />
      </main>

      <HomeFooter />
      <Reveals />
      <JsonLd data={homeJsonLd} />
    </div>
  );
}
