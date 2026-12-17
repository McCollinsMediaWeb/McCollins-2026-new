import React from "react";
import type { Metadata } from "next";
import styles from "./page.module.css";

import HeroSection from "./components/HeroSection";
import MarqueeSection from "./components/MarqueeSection";
import WhatsIncludedSection from "./components/WhatsIncludedSection";
import SocialMetricsMapSection from "./components/SocialMetricsMapSection";
import FaqSection from "./components/FaqSection";
import PrecisionCtaSection from "./components/PrecisionCtaSection";
import { SectionCtaBand } from "../../components/CTAButton";
export const metadata: Metadata = {
  title: "Social Media Agency Dubai | McCollins Media",
  description:
    "McCollins Media is a social media agency in Dubai helping brands grow through strategic social media marketing, content creation, paid campaigns, and engaging digital experiences across Dubai, Abu Dhabi, and the GCC.",
  alternates: {
    canonical: "https://mccollinsmedia.com/social-media-agency",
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
      <FaqSection />
      <PrecisionCtaSection />
    </main>
  );
}
