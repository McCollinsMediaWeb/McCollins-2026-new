import React from "react";
import styles from "./LandingSeoSections.module.css";

export interface SeoServiceItem {
  title: string;
  description: string;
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

        <div className={styles.servicesGrid}>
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

          <div className={styles.regionalGrid}>
            {highlights.map((item) => (
              <article key={item.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
