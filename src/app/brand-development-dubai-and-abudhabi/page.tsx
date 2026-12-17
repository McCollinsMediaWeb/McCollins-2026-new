import React from "react";
import styles from "./page.module.css";

import HeroSection from "./components/HeroSection";
import BrandsSection from "./components/BrandsSection";
import WhatIsIncludedSection from "./components/WhatIsIncludedSection";
import FiveStepSection from "./components/FiveStepSection";
import McCollinsEdgeSection from "./components/McCollinsEdgeSection";
import CardsSection from "./components/CardsSection";
import GifPlaceholder from "./components/GifPlaceholder";
import SelectedWorkSection from "./components/SelectedWorkSection";
import MasonrySection from "./components/MasonrySection";
import FaqSection from "./components/FaqSection";
import PrecisionCtaSection from "./components/PrecisionCtaSection";
import { SectionCtaBand } from "../../components/CTAButton";
import {
  ServiceShowcaseSection,
  ServingRegionalSection,
} from "../../components/LandingSeoSections";
import { BRAND_SERVICES, BRAND_ABU_DHABI_HIGHLIGHTS } from "./seo-data";

export const metadata = {
  title: "Branding Agency Dubai | McCollins Media",
  description:
    "McCollins Media is a brand development agency Dubai businesses choose for brand identity design Dubai, positioning strategy, and bilingual visual systems.",
  alternates: {
    canonical: "https://mccollinsmedia.com/brand-development-dubai-and-abudhabi",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function BrandDevelopmentDubaiAbuDhabiPage() {
  return (
    <main className={styles.mainContainer}>
      <HeroSection />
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
      {/* <CardsSection /> */}
      <GifPlaceholder />
      <SelectedWorkSection />
      <SectionCtaBand
        theme="light"
        heading="Want results like our featured regional brand transformations?"
        subheading="Request a tailored brand development scope and project proposal for your team."
      />
      <MasonrySection />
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
