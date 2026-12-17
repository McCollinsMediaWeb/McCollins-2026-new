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

export const metadata = {
  title: "Brand Development Company in Dubai & Abu Dhabi | McCollins Media",
  description: "Award-winning brand development and positioning agency in Dubai & Abu Dhabi. Crafting iconic brand identities and bilingual visual systems across the GCC.",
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
      <FaqSection />
      <PrecisionCtaSection />
    </main>
  );
}
