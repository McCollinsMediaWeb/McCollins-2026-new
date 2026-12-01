"use client";

import React, { useRef } from "react";
import Image from "next/image";
import styles from "../page.module.css";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Title reveal
    gsap.from(".hero-title-word", {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: "power4.out",
      delay: 0.2
    });

    // Subtitle fade in
    gsap.from(".hero-subtitle", {
      opacity: 0,
      y: 20,
      duration: 1,
      delay: 0.8,
      ease: "power2.out"
    });

    // Image gentle slide up
    gsap.from(".hero-img-container", {
      y: 50,
      opacity: 0,
      duration: 1.5,
      delay: 0.5,
      ease: "power3.out"
    });

    // Right content elements slide and fade in
    gsap.from(".hero-right-anim", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      delay: 0.9,
      ease: "power2.out"
    });
  }, { scope: containerRef });

  return (
    <section className={styles.heroSection} ref={containerRef}>
      <div className={styles.heroHeader}>
        <h1 className={styles.heroTitle}>
          <div style={{ overflow: "", display: "inline-block", marginRight: "0.25em", flexShrink: 0 }}>
            <span className={`${styles.heroTitleStrong} hero-title-word`} style={{ display: "inline-block" }}>SOCIAL MEDIA</span>
          </div>{" "}
          <div style={{ overflow: "", display: "inline-block", flexShrink: 0 }}>
            <span className={`${styles.heroTitlePlayfair} hero-title-word`} style={{ display: "inline-block" }}>Marketing</span>
          </div>
        </h1>
      </div>

      <div className={styles.heroSubtitleContainer}>
        <div></div>
        <p className={`${styles.heroSubtitle} hero-subtitle`}>
          McCollins Media builds social media ecosystems that help brands grow visibility, engagement and trust across Instagram, TikTok, Facebook, LinkedIn and Snapchat through strategy, content, reels, community management and performance-led reporting.
        </p>
      </div>

      <div className={styles.heroContent}>
        <div className={`${styles.heroImageWrapper} hero-img-container`}>
          <Image
            src="/social-media-marketing/main-banner.webp"
            alt="Hand holding modern smartphone with app design"
            fill
            className={styles.heroImage}
            priority
          />
        </div>

        <div className={styles.heroRightContent}>
          <div className={`${styles.contactContainer} hero-right-anim`}>
            <div className={styles.contactRow}>CONTACT US TO GET</div>
            <div className={styles.contactBtnRow}>
              <span>STARTED</span>
              <Link href="/contact" className="cta-button">
                <span className="dot-indicator"></span>
                <span className="cta-text">
                  <span className="cta-text-inner" data-text="LET'S TALK">LET'S TALK</span>
                </span>
              </Link>
            </div>
          </div>

          <div className={`${styles.projectsContainer} hero-right-anim`}>
            <h3 className={styles.projectsTitle}>Includes:</h3>
            <div className={styles.tagsList}>
              <span className={styles.projectTag}>SOCIAL MEDIA STRATEGY</span>
              <span className={styles.projectTag}>INSTAGRAM MANAGEMENT</span>
              <span className={styles.projectTag}>TIKTOK CONTENT</span>
              <span className={styles.projectTag}>FACEBOOK MANAGEMENT</span>
              <span className={styles.projectTag}>SNAPCHAT CONTENT</span>
              <span className={styles.projectTag}>VIRAL REELS</span>
              <span className={styles.projectTag}>COMMUNITY BUILDING</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
