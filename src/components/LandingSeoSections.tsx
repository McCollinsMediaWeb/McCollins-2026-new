"use client";

import React, { useRef, useState } from "react";
import styles from "./LandingSeoSections.module.css";

export interface SeoServiceItem {
  title: string;
  description: string;
}

function useMobileSlider(itemCount: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || itemCount === 0) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 14 : 300;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.min(Math.max(idx, 0), itemCount - 1));
  };

  const scrollTo = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.min(Math.max(index, 0), itemCount - 1);
    const target = el.children[clamped] as HTMLElement | undefined;
    if (target) {
      el.scrollTo({ left: target.offsetLeft - el.offsetLeft, behavior: "smooth" });
      setActiveIndex(clamped);
    }
  };

  return { trackRef, activeIndex, handleScroll, scrollTo };
}

function MobileSliderControls({
  count,
  activeIndex,
  onSelect,
  isLight,
}: {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  isLight: boolean;
}) {
  return (
    <div className={`${styles.mobileSliderBar} ${isLight ? styles.mobileBarLight : styles.mobileBarDark}`}>
      <div className={styles.mobileArrows}>
        <button
          type="button"
          className={styles.sliderArrowBtn}
          onClick={() => onSelect(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous slide"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          className={styles.sliderArrowBtn}
          onClick={() => onSelect(activeIndex + 1)}
          disabled={activeIndex >= count - 1}
          aria-label="Next slide"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className={styles.mobileDots}>
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            className={`${styles.mobileDot} ${activeIndex === i ? styles.mobileDotActive : ""}`}
            onClick={() => onSelect(i)}
          />
        ))}
      </div>
    </div>
  );
}

export interface ServiceShowcaseSectionProps {
  kicker?: string;
  heading: string;
  subheading?: string;
  items: SeoServiceItem[];
  theme?: "dark" | "light";
}

export function ServiceShowcaseSection({
  kicker = "SPECIALIZED CAPABILITIES",
  heading,
  subheading,
  items,
  theme = "dark",
}: ServiceShowcaseSectionProps) {
  const isLight = theme === "light";
  const { trackRef, activeIndex, handleScroll, scrollTo } = useMobileSlider(items.length);

  return (
    <section
      className={`${styles.section} ${isLight ? styles.lightTheme : styles.darkTheme}`}
    >
      <div className={styles.container}>
        <div className={styles.headerBlock}>
          <span className={styles.kicker}>{kicker}</span>
          <h2 className={styles.heading}>{heading}</h2>
          {subheading && <p className={styles.subheading}>{subheading}</p>}
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className={styles.servicesGrid}
        >
          {items.map((item, idx) => (
            <article key={item.title} className={styles.card}>
              <span className={styles.cardIndex}>
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
            </article>
          ))}
        </div>

        <MobileSliderControls
          count={items.length}
          activeIndex={activeIndex}
          onSelect={scrollTo}
          isLight={isLight}
        />
      </div>
    </section>
  );
}

export interface ServingRegionalSectionProps {
  kicker?: string;
  heading?: string;
  intro: string;
  highlights: SeoServiceItem[];
  theme?: "dark" | "light";
}

export function ServingRegionalSection({
  kicker = "REGIONAL PRESENCE",
  heading = "Serving Dubai & Abu Dhabi",
  intro,
  highlights,
  theme = "dark",
}: ServingRegionalSectionProps) {
  const isLight = theme === "light";
  const { trackRef, activeIndex, handleScroll, scrollTo } = useMobileSlider(highlights.length);

  return (
    <section
      className={`${styles.section} ${styles.regionalSection} ${
        isLight ? styles.lightTheme : styles.darkTheme
      }`}
    >
      <div className={styles.container}>
        <div className={styles.regionalLayout}>
          <div className={styles.regionalIntroCol}>
            <span className={styles.kicker}>{kicker}</span>
            <h2 className={styles.heading}>{heading}</h2>
            <p className={styles.subheading}>{intro}</p>
          </div>

          <div className={styles.regionalSliderWrap}>
            <div
              ref={trackRef}
              onScroll={handleScroll}
              className={styles.regionalGrid}
            >
              {highlights.map((item) => (
                <article key={item.title} className={styles.card}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.description}</p>
                </article>
              ))}
            </div>

            <MobileSliderControls
              count={highlights.length}
              activeIndex={activeIndex}
              onSelect={scrollTo}
              isLight={isLight}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
