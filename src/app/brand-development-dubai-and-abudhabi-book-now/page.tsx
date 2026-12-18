import React from "react";
import styles from "../brand-development-agency/page.module.css";

import HeroSection from "../brand-development-agency/components/HeroSection";
import BrandsSection from "../brand-development-agency/components/BrandsSection";
import WhatIsIncludedSection from "../brand-development-agency/components/WhatIsIncludedSection";
import FiveStepSection from "../brand-development-agency/components/FiveStepSection";
import McCollinsEdgeSection from "../brand-development-agency/components/McCollinsEdgeSection";
import SelectedWorkSection from "../brand-development-agency/components/SelectedWorkSection";
import FaqSection from "../brand-development-agency/components/FaqSection";
import PrecisionCtaSection from "../brand-development-agency/components/PrecisionCtaSection";
import { SectionCtaBand } from "../../components/CTAButton";
import {
  ServiceShowcaseSection,
  ServingRegionalSection,
} from "../../components/LandingSeoSections";
import {
  BRAND_SERVICES,
  BRAND_ABU_DHABI_HIGHLIGHTS,
} from "../brand-development-agency/seo-data";

const BOOKING_URL = "https://calendar.app.google/fDDFuq6of1BqucZf6";

export const metadata = {
  title: "Book a Branding Agency Dubai Call | McCollins Media",
  description:
    "Book a strategy call with McCollins Media, a brand development agency Dubai companies rely on for corporate branding and bilingual visual identity across the UAE.",
  alternates: {
    canonical:
      "https://mccollinsmedia.com/brand-development-dubai-and-abudhabi-book-now",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function BrandDevelopmentBookNowPage() {
  return (
    <main className={styles.mainContainer}>
      <HeroSection bookingUrl={BOOKING_URL} />
      <BrandsSection />
      <WhatIsIncludedSection />
      <ServiceShowcaseSection
        theme="light"
        kicker="SPECIALIZED BRANDING SERVICES"
        heading="End-to-End Brand Capabilities Built for the UAE"
        subheading="Every engagement combines strategic rigor and regional craft tailored to your growth stage."
        items={BRAND_SERVICES}
      />
      <SectionCtaBand
        theme="light"
        heading="Ready to build a brand that leads in Dubai & Abu Dhabi?"
        subheading="Speak with our brand strategists for positioning, identity systems, and rollout timelines."
      />
      <FiveStepSection />
      <McCollinsEdgeSection />
      <SelectedWorkSection />
      <SectionCtaBand
        theme="light"
        heading="Want results like our featured regional brand transformations?"
        subheading="Request a tailored brand development scope and project proposal for your team."
      />
      <ServingRegionalSection
        theme="light"
        heading="Serving Dubai & Abu Dhabi"
        intro="Our senior strategists and designers partner with ambitious organizations across Dubai Media City, Abu Dhabi, and the wider UAE to craft cohesive brands built for regional authority."
        highlights={BRAND_ABU_DHABI_HIGHLIGHTS}
      />
      <FaqSection />
      <PrecisionCtaSection />
    </main>
  );
}
