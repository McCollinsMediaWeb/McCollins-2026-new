"use client";

import React, { useRef, useState } from "react";
import styles from "../page.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CAPABILITIES = [
  {
    index: "01 // ARCHITECTURE",
    title: "CUSTOM WEB DEVELOPMENT DUBAI",
    desc: "Tailored engineering built to stand out, elevate brand value, and integrate seamlessly with CRM, ERP, and cloud APIs.",
    action: "TECH SPEC",
  },
  {
    index: "02 // PERFORMANCE",
    title: "BUSINESS WEBSITE DEVELOPMENT DUBAI",
    desc: "Modern React, Next.js, and headless builds designed by an agile website development agency Dubai companies partner with for speed.",
    action: "FRAMEWORKS",
  },
  {
    index: "03 // COMMERCE",
    title: "E-COMMERCE DEVELOPMENT",
    desc: "High-converting Shopify Plus, WooCommerce, and headless commerce builds crafted to maximize checkout completion and retention.",
    action: "COMMERCE LAB",
  },
  {
    index: "04 // ENTERPRISE",
    title: "CORPORATE WEBSITE DEVELOPMENT DUBAI",
    desc: "Resilient digital flagships engineered for conglomerates, government entities, and luxury brands across the region.",
    action: "VIEW STANDARDS",
  },
  {
    index: "05 // GROWTH",
    title: "LEAD GENERATION FUNNELS",
    desc: "Conversion-focused architecture from a senior website design company Dubai marketers choose to turn ad clicks into pipeline.",
    action: "CONVERSION PROTOCOL",
  },
  {
    index: "06 // RELIABILITY",
    title: "ANNUAL MAINTENANCE & SLA",
    desc: "24/7 security patching, uptime monitoring, cloud hosting orchestration, and continuous feature sprints directly from Dubai.",
    action: "SLA DETAILS",
  },
  {
    index: "07 // VISIBILITY",
    title: "TECHNICAL SEO & SPEED",
    desc: "Core Web Vitals excellence, structured JSON-LD schemas, clean semantic markup, and bilingual search engine readiness.",
    action: "SPEED AUDIT",
  },
  {
    index: "08 // SECURITY",
    title: "ENTERPRISE COMPLIANCE",
    desc: "Bank-grade SSL, UAE data protection compliance, ISO security standards, and disciplined CI/CD deployment practices trusted alongside top web development companies Dubai offers.",
    action: "SECURITY BRIEFS",
  },
];

const SCOPE_PILLS = [
  "NEXT.JS / REACT",
  "SHOPIFY PLUS",
  "HEADLESS CMS",
  "TAILORED UI/UX",
  "MOBILE-FIRST PWA",
  "ENTERPRISE SECURITY",
];

export default function WhatsIncludedSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (!gridRef.current) return;
    const container = gridRef.current;
    const item = container.firstElementChild as HTMLElement | null;
    const itemWidth = item ? item.offsetWidth + 14 : 280;
    const index = Math.round(container.scrollLeft / itemWidth);
    setActiveIndex(Math.min(Math.max(index, 0), CAPABILITIES.length - 1));
  };

  const scrollToIndex = (index: number) => {
    if (!gridRef.current) return;
    const container = gridRef.current;
    const clamped = Math.min(Math.max(index, 0), CAPABILITIES.length - 1);
    const card = container.children[clamped] as HTMLElement | undefined;
    if (card) {
      const paddingLeft = parseFloat(getComputedStyle(container).paddingLeft) || 0;
      container.scrollTo({
        left: card.offsetLeft - paddingLeft,
        behavior: "smooth",
      });
      setActiveIndex(clamped);
    }
  };

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      tl.from(".cap-editorial-anim", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      }).from(
        ".bento-cell-anim",
        {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
        },
        "-=0.5"
      );
    },
    { scope: sectionRef }
  );

  return (
    <section className={styles.capabilitiesSection} ref={sectionRef}>
      <div className={styles.capabilitiesContainer}>
        <div className={styles.capabilitiesGrid}>
          {/* Left Editorial Column */}
          <div className={styles.capabilitiesEditorial}>
            <div className={styles.capabilitiesHeader}>
              <div className={`${styles.sectionKicker} cap-editorial-anim`}>WHAT&apos;S INCLUDED</div>
              <h2 className={`${styles.sectionTitle} cap-editorial-anim`}>
                EVERYTHING AN ENTERPRISE NEEDS
                <span className={styles.sectionTitleItalic}>
                  to launch, perform and scale.
                </span>
              </h2>
              <p className={`${styles.sectionDescription} cap-editorial-anim`}>
                Our in-house website developers Dubai team eliminates fragile templates and slow legacy builds. Every digital flagship combines UX strategy with scalable frontend and cloud engineering.
              </p>
            </div>

            {/* Tech Ecosystem Coverage Pills */}
            <div className={`${styles.scopeWrapper} cap-editorial-anim`}>
              <div className={styles.scopeLabel}>ENGINEERING SCOPE</div>
              <div className={styles.scopePills}>
                {SCOPE_PILLS.map((pill) => (
                  <span key={pill} className={styles.scopePill}>
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right 2x4 Bento Grid Matrix / Mobile Slider */}
          <div className={styles.bentoContainer}>
            <div
              ref={gridRef}
              className={styles.bentoGrid}
              onScroll={handleScroll}
            >
              {CAPABILITIES.map((cap) => (
                <div key={cap.index} className={`${styles.bentoCell} bento-cell-anim`}>
                  <div className={styles.bentoCellContent}>
                    <span className={styles.bentoIndex}>{cap.index}</span>
                    <h3 className={styles.bentoTitle}>{cap.title}</h3>
                    <p className={styles.bentoDesc}>{cap.desc}</p>
                  </div>
                  <div className={styles.bentoFooter}>
                    <span>{cap.action}</span>
                    <svg className={styles.bentoArrowSvg} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.mobileCarouselNav}>
              <span className={styles.mobileSwipeHint}>
                <span>Swipe to explore</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div className={styles.mobileDots}>
                {CAPABILITIES.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to slide ${i + 1}`}
                    className={`${styles.mobileDot} ${activeIndex === i ? styles.mobileDotActive : ""}`}
                    onClick={() => scrollToIndex(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
