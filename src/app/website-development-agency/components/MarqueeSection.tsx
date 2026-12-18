"use client";

import React, { useRef } from "react";
import Image from "next/image";
import styles from "../page.module.css";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const BRAND_ROW_1 = [
  { src: "/home-page-brands/Toshiba_logo 1.webp", alt: "Toshiba website development Dubai client" },
  { src: "/home-page-brands/Pioneer_logo 1.webp", alt: "Pioneer digital platform Dubai client" },
  { src: "/home-page-brands/costa-coffee-white.png.webp", alt: "Costa Coffee UAE web partner" },
  { src: "/home-page-brands/mmi-white.png.webp", alt: "MMI e-commerce Dubai client" },
  { src: "/home-page-brands/oak-berry-white.png.webp", alt: "Oak Berry web experience client" },
  { src: "/home-page-brands/dxb-white.png.webp", alt: "Dubai Airport Freezone enterprise web client" },
  { src: "/home-page-brands/fujifilm-white.png.webp", alt: "Fujifilm regional web development client" },
];

const BRAND_ROW_2 = [
  { src: "/home-page-brands/trader-vics-white.png.webp", alt: "Trader Vic's hospitality web design client" },
  { src: "/home-page-brands/wagamama-white.png.webp", alt: "Wagamama UAE digital ordering client" },
  { src: "/home-page-brands/rta-white.png.webp", alt: "RTA Dubai digital partner" },
  { src: "/home-page-brands/energizer-white.png.webp", alt: "Energizer regional campaign web client" },
  { src: "/home-page-brands/damac-white.png.webp", alt: "DAMAC corporate website client" },
  { src: "/home-page-brands/trader-vics-white.png.webp", alt: "Trader Vic's web development showcase" },
  { src: "/home-page-brands/wagamama-white.png.webp", alt: "Wagamama web platform showcase" },
];

export default function MarqueeSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Reveal section on scroll into view
      gsap.from(containerRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        },
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "power3.out",
      });

      // Brands Horizontal Infinite Scroll
      gsap.to(".track-left", {
        xPercent: -50,
        ease: "none",
        duration: 35,
        repeat: -1,
      });

      gsap.fromTo(
        ".track-right",
        { xPercent: -50 },
        {
          xPercent: 0,
          ease: "none",
          duration: 35,
          repeat: -1,
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section className={`${styles.brandsSection} brands-section`} ref={containerRef}>
      <div className={styles.brandsRow}>
        <div className={`${styles.brandsTrack} track-left`}>
          <div className={styles.brandsList}>
            {BRAND_ROW_1.map((brand, i) => (
              <div key={`brand-1-${i}`} className={styles.brandLogoWrapper}>
                <Image src={brand.src} alt={brand.alt} fill className={styles.brandLogo} />
              </div>
            ))}
          </div>
          <div className={styles.brandsList} aria-hidden="true">
            {BRAND_ROW_1.map((brand, i) => (
              <div key={`brand-1-dup-${i}`} className={styles.brandLogoWrapper}>
                <Image src={brand.src} alt={brand.alt} fill className={styles.brandLogo} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.brandsRow}>
        <div className={`${styles.brandsTrack} track-right`}>
          <div className={styles.brandsList}>
            {BRAND_ROW_2.map((brand, i) => (
              <div key={`brand-2-${i}`} className={styles.brandLogoWrapper}>
                <Image src={brand.src} alt={brand.alt} fill className={styles.brandLogo} />
              </div>
            ))}
          </div>
          <div className={styles.brandsList} aria-hidden="true">
            {BRAND_ROW_2.map((brand, i) => (
              <div key={`brand-2-dup-${i}`} className={styles.brandLogoWrapper}>
                <Image src={brand.src} alt={brand.alt} fill className={styles.brandLogo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
