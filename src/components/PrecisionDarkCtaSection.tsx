"use client";

import React, { useRef } from "react";
import styles from "./PrecisionDarkCtaSection.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import CTAButton from "./CTAButton";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface PrecisionDarkCtaSectionProps {
  headline?: string;
  headlineItalic?: string;
  kicker?: string;
  description: string;
}

export default function PrecisionDarkCtaSection({
  headline = "READY TO SCALE",
  headlineItalic = "across Dubai & Abu Dhabi.",
  kicker = "START A CONVERSATION",
  description,
}: PrecisionDarkCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      tl.from(".cta-headline-anim", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }).from(
        ".cta-content-anim",
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
        "-=0.35"
      );
    },
    { scope: sectionRef }
  );

  return (
    <section className={styles.ctaSection} ref={sectionRef}>
      <div className={styles.ctaContainer}>
        <div className={styles.ctaCard}>
          <div className={`${styles.ctaHeadlineBand} cta-headline-anim`}>
            <h2 className={styles.ctaHeadline}>
              {headline}{" "}
              <span className={styles.ctaHeadlineItalic}>{headlineItalic}</span>
            </h2>
          </div>

          <div className={styles.ctaContentGrid}>
            <div className={styles.ctaLeft}>
              <span className={`${styles.sectionKicker} cta-content-anim`}>
                {kicker}
              </span>
              <a
                href="mailto:info@mccollinsmedia.com"
                className={`${styles.ctaEmailLink} cta-content-anim`}
              >
                info@mccollinsmedia.com
              </a>
              <p className={`${styles.sectionDescription} cta-content-anim`}>
                {description}
              </p>
            </div>

            <div className={`${styles.ctaActionBtns} cta-content-anim`}>
              <CTAButton variant="primary" />

              <a
                href="https://wa.me/971559564135"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaSecondaryBtn}
              >
                <span>WhatsApp Direct</span>
                <svg
                  className={styles.secondaryIcon}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
