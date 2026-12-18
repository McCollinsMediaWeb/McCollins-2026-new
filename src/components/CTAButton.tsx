"use client";

import React from "react";
import styles from "./CTAButton.module.css";

export const CTA_CONFIG = {
  defaultText: "Get a Quote",
  defaultTarget: "#contact-form",
} as const;

export interface CTAButtonProps {
  text?: string;
  href?: string;
  variant?: "primary" | "dark" | "header" | "headerPill";
  className?: string;
  showArrow?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export default function CTAButton({
  text = CTA_CONFIG.defaultText,
  href = CTA_CONFIG.defaultTarget,
  variant = "primary",
  className = "",
  showArrow = true,
  onClick,
}: CTAButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    if (href.startsWith("#")) {
      const targetId = href.slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const lenis = (
          window as unknown as {
            lenis?: { scrollTo: (el: HTMLElement, opts?: object) => void };
          }
        ).lenis;

        if (typeof lenis?.scrollTo === "function") {
          lenis.scrollTo(target, { offset: -100, duration: 1.1 });
        } else {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        window.history.pushState(null, "", href);
      }
    }
  };

  const variantClass =
    variant === "dark"
      ? styles.dark
      : variant === "header"
      ? styles.header
      : variant === "headerPill"
      ? styles.headerPill
      : styles.primary;

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`${styles.ctaButton} ${variantClass} ${className}`.trim()}
    >
      {variant === "headerPill" && <span className={styles.dotIndicator} aria-hidden="true" />}
      <span>{text}</span>
      {showArrow && variant !== "headerPill" && (
        <svg
          className={styles.arrowIcon}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </a>
  );
}

export interface SectionCtaBandProps {
  heading?: string;
  subheading?: string;
  theme?: "dark" | "light";
  text?: string;
  href?: string;
}

export function SectionCtaBand({
  heading = "Ready to scale your growth in Dubai & Abu Dhabi?",
  subheading = "Share your goals with our senior strategy team and receive a tailored roadmap within 24 hours.",
  theme = "dark",
  text,
  href,
}: SectionCtaBandProps) {
  const isLight = theme === "light";

  return (
    <div className={`${styles.ctaBandSection} ${isLight ? styles.ctaBandLight : styles.ctaBandDark}`}>
      <div className={styles.ctaBandInner}>
        <div className={styles.ctaBandCopy}>
          <p className={styles.ctaBandHeading}>{heading}</p>
          <p className={styles.ctaBandSubheading}>{subheading}</p>
        </div>
        <div className={styles.ctaBandAction}>
          <CTAButton
            text={text}
            href={href}
            variant="primary"
          />
        </div>
      </div>
    </div>
  );
}
