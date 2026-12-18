import React from "react";
import type { Metadata } from "next";
import styles from "./page.module.css";

import HeroSection from "./components/HeroSection";
import MarqueeSection from "./components/MarqueeSection";
import WhatsIncludedSection from "./components/WhatsIncludedSection";
import SocialMetricsMapSection from "./components/SocialMetricsMapSection";
import FaqSection from "./components/FaqSection";
import PrecisionDarkCtaSection from "../../components/PrecisionDarkCtaSection";
import { SectionCtaBand } from "../../components/CTAButton";
import {
  ServiceShowcaseSection,
  ServingRegionalSection,
  type SeoServiceItem,
} from "../../components/LandingSeoSections";

const SOCIAL_SERVICES: SeoServiceItem[] = [
  {
    title: "Instagram Marketing Agency Dubai",
    description:
      "Scroll-stopping Reels, curated grid storytelling, Stories funnels, and paid amplification built to capture high-intent regional followers.",
  },
  {
    title: "TikTok Marketing Agency Dubai",
    description:
      "Platform-native short-form video hooks, trending audio agility, and creator-style shoots engineered for organic discovery in the UAE.",
  },
  {
    title: "LinkedIn Marketing Agency Dubai",
    description:
      "Executive thought leadership, company page growth, and targeted lead generation built for decision-makers across Gulf enterprises.",
  },
  {
    title: "Facebook Ads Agency Dubai",
    description:
      "Full-funnel Meta campaign architecture combining hyper-targeted creative testing, lookalike audiences, and conversion tracking.",
  },
  {
    title: "Social Media Content Creation Dubai",
    description:
      "In-house studio shoots, bilingual copywriting, motion graphics, and short-form video production crafted specifically for social feeds.",
  },
  {
    title: "Social Media Strategy Agency Dubai",
    description:
      "Data-driven content pillars, publishing cadences, and channel positioning tailored around your audience behavior and revenue targets.",
  },
  {
    title: "Influencer Marketing Agency Dubai",
    description:
      "Vetted creator matchmaking, campaign briefing, usage rights negotiation, and performance attribution across macro and micro talent.",
  },
  {
    title: "Social Media Marketing for Restaurants Dubai",
    description:
      "Mouth-watering food videography, table-booking campaigns, and geo-targeted influencer tastings tailored for F&B venues.",
  },
  {
    title: "Social Media Marketing for Real Estate Dubai",
    description:
      "High-intent investor lead campaigns, property showcase Reels, and project launch buzz designed for developers and brokerages.",
  },
  {
    title: "Social Media Marketing for Small Business Dubai",
    description:
      "Agile retainers combining consistent content output, local discovery, and measurable lead capture built for growing SMEs.",
  },
  {
    title: "B2B Social Media Agency Dubai",
    description:
      "Account-based social campaigns, executive branding, and pipeline nurturing built for enterprise software, industrial, and advisory firms.",
  },
  {
    title: "Social Media Community Management Dubai",
    description:
      "Seven-day bilingual inbox replies, proactive comment moderation, and rapid sentiment escalation to protect and grow customer loyalty.",
  },
];

const SOCIAL_ABU_DHABI_HIGHLIGHTS: SeoServiceItem[] = [
  {
    title: "Social Media Agency Abu Dhabi",
    description:
      "Bilingual editorial calendars and creative production supporting destinations, government programs, and hospitality leaders across Abu Dhabi.",
  },
  {
    title: "Social Media Marketing Company Abu Dhabi",
    description:
      "Integrated organic storytelling and paid social media marketing services Abu Dhabi businesses trust for measurable lead flow.",
  },
  {
    title: "Social Media Management Abu Dhabi",
    description:
      "Consistent day-to-day publishing, community care, and cultural campaign activations tailored to audiences in the capital.",
  },
  {
    title: "Instagram Marketing Agency Abu Dhabi",
    description:
      "High-craft visual reels, creator partnerships, and localized paid campaigns built for lifestyle, retail, and cultural venues.",
  },
];

export const metadata: Metadata = {
  title: "Social Media Agency Dubai | McCollins Media",
  description:
    "McCollins Media is a results-driven social media marketing agency Dubai brands trust for social media management Dubai, short-form reels, and paid social across the UAE.",
  alternates: {
    canonical: "https://mccollinsmedia.com/social-media-marketing-agency",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SocialMediaWebsiteDevelopmentPage() {
  return (
    <main className={styles.mainContainer}>
      <HeroSection />
      <MarqueeSection />
      <WhatsIncludedSection />
      <ServiceShowcaseSection
        theme="dark"
        kicker="CHANNEL & INDUSTRY EXPERTISE"
        heading="Specialized Social Media Services in Dubai"
        subheading="Targeted channel execution, studio production, and industry-specific campaigns built for measurable engagement and pipeline growth."
        items={SOCIAL_SERVICES}
      />
      <SectionCtaBand
        theme="dark"
        heading="Ready to turn social attention into measurable revenue?"
        subheading="Get a tailored content, community, and paid social roadmap from our Dubai team."
      />
      <SocialMetricsMapSection />
      <SectionCtaBand
        theme="dark"
        heading="See how structured social KPIs accelerate pipeline growth."
        subheading="Share your brand goals and receive a custom social media retainer proposal within 24 hours."
      />
      <ServingRegionalSection
        theme="dark"
        heading="Serving Dubai & Abu Dhabi"
        intro="Our strategists, bilingual copywriters, and production teams operate on-ground across Dubai and Abu Dhabi to capture real stories and grow local communities."
        highlights={SOCIAL_ABU_DHABI_HIGHLIGHTS}
      />
      <FaqSection />
      <PrecisionDarkCtaSection
        headline="SCALE YOUR BRAND"
        headlineItalic="across every social feed."
        description="Our social media strategists and creative studio in Dubai are ready to scale your brand presence across the UAE."
      />
    </main>
  );
}
