import React from "react";
import type { Metadata } from "next";
import styles from "./page.module.css";

import HeroSection from "./components/HeroSection";
import MarqueeSection from "./components/MarqueeSection";
import WhatsIncludedSection from "./components/WhatsIncludedSection";
import PillarsSection from "./components/PillarsSection";
import TechStackSection from "./components/TechStackSection";
import FaqSection from "./components/FaqSection";
import PrecisionCtaSection from "./components/PrecisionCtaSection";
import TechStackSectionNoAnimation from "./components/TechStackSectionNoAnimation";
import WebsitesThatWorkSection from "./components/WebsitesThatWorkSection";
import { SectionCtaBand } from "../../components/CTAButton";

export const metadata: Metadata = {
  title: "Enterprise Web & App Engineering | McCollins Media",
  description:
    "McCollins Media designs and develops high-performance digital platforms, enterprise web apps, headless e-commerce, and bespoke digital experiences across Dubai, Abu Dhabi, and the GCC.",
  alternates: {
    canonical: "https://mccollinsmedia.com/web-development-agency",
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
        heading="Planning a high-converting website or custom web platform?"
        subheading="Request a technical discovery session and project estimate tailored to your business goals."
      />
      <PillarsSection />
      {/* <WebsitesThatWorkSection /> */}
      <TechStackSection />
      <SectionCtaBand
        theme="dark"
        heading="Build on enterprise-grade web architecture with proven Core Web Vitals."
        subheading="Get a custom scope, delivery timeline, and transparent quote from our Dubai engineering team."
      />
      {/* <TechStackSectionNoAnimation /> */}
      <FaqSection />
      <PrecisionCtaSection />
    </main>
  );
}
