import React from "react";
import type { Metadata } from "next";
import styles from "./page.module.css";

import HeroSection from "./components/HeroSection";
import MarqueeSection from "./components/MarqueeSection";
import WhatsIncludedSection from "./components/WhatsIncludedSection";
import PillarsSection from "./components/PillarsSection";
import TechStackSection from "./components/TechStackSection";
import FaqSection from "./components/FaqSection";
import PrecisionDarkCtaSection from "../../components/PrecisionDarkCtaSection";
import TechStackSectionNoAnimation from "./components/TechStackSectionNoAnimation";
import WebsitesThatWorkSection from "./components/WebsitesThatWorkSection";
import { SectionCtaBand } from "../../components/CTAButton";
import {
  ServiceShowcaseSection,
  ServingRegionalSection,
  type SeoServiceItem,
} from "../../components/LandingSeoSections";

const WEB_SERVICES: SeoServiceItem[] = [
  {
    title: "Ecommerce Website Development Dubai",
    description:
      "Fast, conversion-focused online stores integrated with UAE payment gateways, local logistics, and real-time ERP inventory management.",
  },
  {
    title: "Shopify Development Company Dubai",
    description:
      "Scalable Shopify and Shopify Plus architectures with custom apps, multi-currency checkouts, and localized retail storefronts.",
  },
  {
    title: "Shopify Website Design Dubai",
    description:
      "Editorial product merchandising, mobile-first navigation, and high-speed storefronts tailored for fashion, beauty, and D2C brands.",
  },
  {
    title: "WooCommerce Development Dubai",
    description:
      "Flexible WooCommerce platforms built for tailored catalog structures, subscription workflows, and full ownership of your commerce stack.",
  },
  {
    title: "WordPress Development Company Dubai",
    description:
      "Clean custom themes, hardened security, and intuitive editorial workflows backed by clean modular code and enterprise hosting.",
  },
  {
    title: "WordPress Website Design Dubai",
    description:
      "Bespoke layouts that transform content-heavy corporate and publishing websites into responsive digital destinations.",
  },
  {
    title: "Custom Web Application Development Dubai",
    description:
      "Full-stack Next.js and React web applications engineered for booking engines, client portals, and internal business automation.",
  },
  {
    title: "Website Redesign Dubai",
    description:
      "UI/UX overhauls and technical migrations that modernize dated digital properties while preserving search rankings and improving conversion.",
  },
  {
    title: "Arabic English Bilingual Website Dubai",
    description:
      "Native right-to-left Arabic and left-to-right English digital experiences built for seamless language switching and regional search visibility.",
  },
  {
    title: "Website Development for Startups Dubai",
    description:
      "Launch-ready MVPs, investor showcase sites, and growth-focused web funnels engineered for ambitious founders moving quickly.",
  },
  {
    title: "Corporate Website Design Dubai",
    description:
      "Authoritative multi-page digital experiences tailored for regional holdings, consulting firms, and listed organizations across the UAE.",
  },
  {
    title: "Website Maintenance Company Dubai",
    description:
      "Proactive security patching, uptime monitoring, Core Web Vitals tuning, and dedicated monthly development retainers.",
  },
];

const WEB_ABU_DHABI_HIGHLIGHTS: SeoServiceItem[] = [
  {
    title: "Web Development Company Abu Dhabi",
    description:
      "Robust digital engineering for government entities, healthcare providers, real estate groups, and enterprises headquartered in Abu Dhabi.",
  },
  {
    title: "Website Development Agency Abu Dhabi",
    description:
      "Dedicated technical teams delivering comprehensive web design and development Abu Dhabi organizations rely on for speed and compliance.",
  },
  {
    title: "Website Design Company Abu Dhabi",
    description:
      "Research-backed UX/UI design and Arabic-English accessibility built around how local customers and stakeholders browse on mobile and desktop.",
  },
  {
    title: "Ecommerce Website Development Abu Dhabi",
    description:
      "Scalable online retail platforms, localized checkout flows, and ERP integrations built to convert shoppers across the capital.",
  },
];

export const metadata: Metadata = {
  title: "Web Development Company Dubai | McCollins Media",
  description:
    "McCollins Media is a website development company Dubai enterprises choose for custom web development Dubai, fast Next.js platforms, and e-commerce across the UAE.",
  alternates: {
    canonical: "https://mccollinsmedia.com/website-development-agency",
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
        kicker="SPECIALIZED WEB PLATFORMS"
        heading="Tailored Web & E-Commerce Services in Dubai"
        subheading="From high-speed custom applications to flexible commerce stores, every build is engineered for maintainability and measurable conversion."
        items={WEB_SERVICES}
      />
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
      <ServingRegionalSection
        theme="dark"
        heading="Serving Dubai & Abu Dhabi"
        intro="Our engineers and product designers collaborate with public and private organizations across Dubai and Abu Dhabi to ship fast, secure, bilingual web platforms."
        highlights={WEB_ABU_DHABI_HIGHLIGHTS}
      />
      <FaqSection />
      <PrecisionDarkCtaSection
        headline="ENGINEER YOUR PLATFORM"
        headlineItalic="with our Dubai team."
        description="Our senior web architects and full-stack developers in Dubai are ready to scope your digital platform."
      />
    </main>
  );
}
