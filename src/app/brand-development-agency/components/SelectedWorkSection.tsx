"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import styles from "../page.module.css";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CTA_CONFIG } from "../../../components/CTAButton";
import ctaStyles from "../../../components/CTAButton.module.css";

interface CaseStudyItem {
  title: string;
  subtitle: string;
  image: string;
  summary: string;
  deliverables: string[];
  metrics: { value: string; label: string }[];
  details: string;
}

const WORKS: CaseStudyItem[] = [
  {
    title: "Pioneer",
    subtitle: "Brand Identity · Electronics",
    image: "/works/pioneer-new.png",
    summary:
      "Engineering organic discoverability — a regional digital infrastructure built for the long compound.",
    deliverables: [
      "Web Design & Development",
      "Technical SEO & GEO",
      "Structured Schema",
      "Core Web Vitals",
      "Analytics & Maintenance",
    ],
    metrics: [
      { value: "+212%", label: "Organic Sessions YoY" },
      { value: "Top 3", label: "SERP Category Terms" },
      { value: "99.9%", label: "Production Uptime" },
      { value: "94", label: "Lighthouse Score" },
    ],
    details:
      "McCollins Media partnered with Pioneer Audio to create a refined digital experience for the Middle East market, strengthening brand presence, simplifying product discovery, and delivering a cleaner online journey across the region.",
  },
  {
    title: "VOSS",
    subtitle: "Brand Development · F&B",
    image: "/works/53e7fd625b0b794ee51a59918952d03afce9746d.jpg",
    summary:
      "A mobile-first luxury commerce experience designed to make product discovery faster, cleaner, and more refined.",
    deliverables: [
      "Luxury UX & Brand Direction",
      "Shopify Development",
      "Headless & CRO",
      "Multi-Rail Checkout",
    ],
    metrics: [
      { value: "100%", label: "Bespoke Shopify Build" },
      { value: "4+", label: "Payment Rails Integrated" },
      { value: "<1.4s", label: "Time-to-Interactive" },
      { value: "96", label: "Lighthouse Score" },
    ],
    details:
      "McCollins Media crafted a premium mobile-first commerce experience focused on editorial elegance, effortless product browsing, and frictionless checkout across mobile devices.",
  },
  {
    title: "Mapei",
    subtitle: "Brand Positioning · Construction",
    image: "/works/de029bcf0b4f13aabbc47e1305b70c7793a2d545.webp",
    summary:
      "Engineering B2B authority on Meta & LinkedIn for a specialist technical and specifier audience.",
    deliverables: [
      "Brand Positioning",
      "Guidelines & Visual Identity",
      "Photography & Video",
      "Social & Community",
      "Web Experience",
    ],
    metrics: [
      { value: "0 → Launch", label: "Channels Built from Zero" },
      { value: "2", label: "Primary Platforms" },
      { value: "+680%", label: "Audience Growth" },
    ],
    details:
      "From foundational brand positioning and bilingual visual guidelines to channel launch and ongoing B2B content production, we positioned Mapei as a category leader for regional architects and specifiers.",
  },
  {
    title: "Better Life",
    subtitle: "Brand Development · Home Appliances",
    image: "/better-life/a319f6d7a7333d6a314c89c134e6b0ac3ed2bf75.jpg",
    summary:
      "Connecting paid media, marketing automation, and customer retention into one scalable UAE ecommerce ecosystem.",
    deliverables: [
      "Brand & Campaign Creative",
      "Paid Media Strategy",
      "Marketing Automation",
      "Customer Retention",
    ],
    metrics: [
      { value: "360°", label: "Connected Funnel" },
      { value: "ROAS", label: "Conversion-Focused Media" },
      { value: "UAE", label: "Full-Market Reach" },
    ],
    details:
      "Representing leading appliance brands including SMEG and Siemens, Better Life partnered with McCollins Media to unify brand storytelling, seasonal campaigns, paid acquisition, and automated repeat-purchase flows across Dubai and the UAE.",
  },
];

const AWARDS = [
  {
    year: "2012",
    title: "BEST SOCIAL MEDIA Campaign - Government",
    awardedBy: "Awarded by: Internet Awards Middle East",
    description:
      "Won for the Madinati Campaign which created awareness about how you could be a good citizen by suggesting areas of improvement to the Public Transport system of Dubai.",
    image: "/about-us-page/award-1.webp",
  },
  {
    year: "2013",
    title: "SME Stars of Business Award",
    awardedBy: "Awarded by: ADCB SME",
    description:
      "Our Director, Meghna Kothari, was conferred SME Admirable Woman Entrepreneur of the Year Award for strategic innovation and business achievements.",
    image: "/about-us-page/award-2.webp",
  },
  {
    year: "2013",
    title: "BEST SOCIAL MEDIA Strategy - Government",
    awardedBy: "Awarded by: The Marketing Awards",
    description:
      "Won for remarkable efficiency in using social media networks to serve government communication and interaction, as well as to its interaction with its customers and keenness to real-time response.",
    image: "/about-us-page/award-3.webp",
  },
];

export default function SelectedWorkSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const workGridRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedWork, setSelectedWork] = useState<CaseStudyItem | null>(null);

  useEffect(() => {
    if (!selectedWork) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedWork(null);
    };
    const prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const lenis = (
      window as unknown as { lenis?: { stop?: () => void; start?: () => void } }
    ).lenis;
    if (typeof lenis?.stop === "function") lenis.stop();
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      if (typeof lenis?.start === "function") lenis.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedWork]);

  const handleWorkScroll = () => {
    const el = workGridRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 14 : 300;
    const idx = Math.round(el.scrollLeft / step);
    setActiveSlide(Math.min(Math.max(idx, 0), WORKS.length - 1));
  };

  const scrollToSlide = (index: number) => {
    const el = workGridRef.current;
    if (!el) return;
    const clamped = Math.min(Math.max(index, 0), WORKS.length - 1);
    const target = el.children[clamped] as HTMLElement | undefined;
    if (target) {
      el.scrollTo({ left: target.offsetLeft - el.offsetLeft, behavior: "smooth" });
      setActiveSlide(clamped);
    }
  };

  const handleModalCta = () => {
    const lenis = (
      window as unknown as {
        lenis?: { start?: () => void; scrollTo?: (el: HTMLElement, opts?: object) => void };
      }
    ).lenis;
    document.body.style.overflow = "";
    if (typeof lenis?.start === "function") lenis.start();
    setSelectedWork(null);
    requestAnimationFrame(() => {
      const target = document.getElementById("contact-form");
      if (target) {
        if (typeof lenis?.scrollTo === "function") {
          lenis.scrollTo(target, { offset: -100, duration: 1.1 });
        } else {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  };

  useGSAP(() => {
    gsap.from(".work-card-anim", {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
      },
      y: 40,
      opacity: 0,
      duration: 0.9,
      stagger: 0.15,
      ease: "power3.out",
    });

    gsap.from(".award-card-anim", {
      scrollTrigger: {
        trigger: ".awards-trigger",
        start: "top 80%",
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
    });
  }, { scope: containerRef });

  return (
    <section className={styles.selectedWorkSection} ref={containerRef}>
      <div className={styles.selectedWorkContainer}>
        {/* Header */}
        <div className={styles.selectedWorkHeader}>
          <div>
            <span className={styles.selectedWorkKicker}>BRANDING CASE STUDIES</span>
            <h2 className={styles.selectedWorkTitle}>
              BRANDS WE&apos;VE BUILT AND <span className={styles.selectedWorkItalic}>Rebuilt.</span>
            </h2>
          </div>
          <span className={styles.seeAllWorkHint}>
            CLICK ANY CASE STUDY TO VIEW DETAILS
          </span>
        </div>

        {/* Portfolio Grid / Mobile Slider */}
        <div
          ref={workGridRef}
          onScroll={handleWorkScroll}
          className={styles.selectedWorkGrid}
        >
          {WORKS.map((work, idx) => {
            const isBetterLife = work.title === "Better Life";
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedWork(work)}
                className={`${styles.workCard} ${styles.workCardButton} ${isBetterLife ? styles.betterLifeCard : ""} work-card-anim`}
              >
                <div className={styles.workImageWrapper}>
                  <Image
                    src={work.image}
                    alt={`${work.title} — ${work.subtitle} branding project`}
                    fill
                    sizes="(max-width: 768px) calc(100vw - 40px), (max-width: 1200px) 50vw, 1720px"
                    className={styles.workImage}
                  />
                  {isBetterLife && <div className={styles.betterLifeOverlay} aria-hidden="true" />}
                </div>
                <div className={`${styles.workMeta} ${isBetterLife ? styles.betterLifeMeta : ""}`}>
                  <h3 className={`${styles.workTitle} ${isBetterLife ? styles.betterLifeTitle : ""}`}>
                    {work.title}
                  </h3>
                  <p className={`${styles.workSubtitle} ${isBetterLife ? styles.betterLifeSubtitle : ""}`}>
                    {work.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile Slider Controls */}
        <div className={styles.workMobileNav}>
          <div className={styles.workMobileArrows}>
            <button
              type="button"
              className={styles.workArrowBtn}
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Previous case study"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              className={styles.workArrowBtn}
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide >= WORKS.length - 1}
              aria-label="Next case study"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div className={styles.workMobileDots}>
            {WORKS.map((w, i) => (
              <button
                key={w.title}
                type="button"
                aria-label={`View ${w.title} slide`}
                className={`${styles.workDot} ${activeSlide === i ? styles.workDotActive : ""}`}
                onClick={() => scrollToSlide(i)}
              />
            ))}
          </div>
        </div>

        {/* Agency Recognition / Awards Section */}
        <div className={styles.awardsSection}>
          <div className={styles.awardsHeader}>
            <span className={styles.selectedWorkKicker}>AGENCY RECOGNITION</span>
            <h3 className={styles.awardsMainTitle}>
              AWARDS &amp; <span className={styles.selectedWorkItalic}>Recognition.</span>
            </h3>
          </div>

          <div className={`${styles.awardsGrid} awards-trigger`}>
            {AWARDS.map((award, index) => (
              <div key={index} className={`${styles.awardCard} award-card-anim`}>
                <div className={styles.awardImageWrapper}>
                  <Image
                    src={award.image}
                    alt={`${award.title} — brand consultancy recognition`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={styles.awardImage}
                  />
                </div>
                <h4 className={styles.awardTitle}>{award.title}</h4>
                <div className={styles.awardDetails}>
                  <div className={styles.awardAwardedBy}>{award.awardedBy}</div>
                  <p className={styles.awardDescription}>{award.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Pop-Up Modal (portaled to body outside GSAP container) */}
      {selectedWork &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className={styles.caseModalBackdrop}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
            onClick={() => setSelectedWork(null)}
          >
            <div
              className={styles.caseModalContent}
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.caseModalHero}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedWork.image}
                  alt={`${selectedWork.title} — ${selectedWork.subtitle}`}
                  className={styles.caseModalImage}
                />
                <button
                  type="button"
                  className={styles.caseModalClose}
                  onClick={() => setSelectedWork(null)}
                  aria-label="Close case study"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              <div className={styles.caseModalBody}>
                <span className={styles.caseModalKicker}>{selectedWork.subtitle}</span>
                <h3 id="case-study-modal-title" className={styles.caseModalTitle}>
                  {selectedWork.title}
                </h3>
                <p className={styles.caseModalSummary}>{selectedWork.summary}</p>
                <p className={styles.caseModalDetails}>{selectedWork.details}</p>

                <div className={styles.caseModalMetrics}>
                  {selectedWork.metrics.map((metric) => (
                    <div key={metric.label} className={styles.caseModalMetricCard}>
                      <div className={styles.caseModalMetricValue}>{metric.value}</div>
                      <div className={styles.caseModalMetricLabel}>{metric.label}</div>
                    </div>
                  ))}
                </div>

                <div className={styles.caseModalDeliverables}>
                  {selectedWork.deliverables.map((item) => (
                    <span key={item} className={styles.caseModalTag}>
                      {item}
                    </span>
                  ))}
                </div>

                <div className={styles.caseModalFooter}>
                  <button
                    type="button"
                    onClick={handleModalCta}
                    className={`${ctaStyles.ctaButton} ${ctaStyles.primary}`}
                  >
                    <span>{CTA_CONFIG.defaultText}</span>
                    <svg
                      className={ctaStyles.arrowIcon}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
