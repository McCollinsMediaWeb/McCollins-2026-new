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
  { src: "/home-page-brands/Toshiba_logo 1.webp", alt: "Toshiba social media marketing Dubai client" },
  { src: "/home-page-brands/Pioneer_logo 1.webp", alt: "Pioneer regional social media client" },
  { src: "/home-page-brands/costa-coffee-white.png.webp", alt: "Costa Coffee UAE social campaign client" },
  { src: "/home-page-brands/mmi-white.png.webp", alt: "MMI social media content Dubai client" },
  { src: "/home-page-brands/oak-berry-white.png.webp", alt: "Oak Berry lifestyle social marketing client" },
  { src: "/home-page-brands/dxb-white.png.webp", alt: "Dubai Airport Freezone digital campaign client" },
  { src: "/home-page-brands/fujifilm-white.png.webp", alt: "Fujifilm creator campaign client" },
];

const BRAND_ROW_2 = [
  { src: "/home-page-brands/trader-vics-white.png.webp", alt: "Trader Vic's restaurant social media Dubai client" },
  { src: "/home-page-brands/wagamama-white.png.webp", alt: "Wagamama UAE social media management client" },
  { src: "/home-page-brands/rta-white.png.webp", alt: "RTA Dubai public campaign client" },
  { src: "/home-page-brands/energizer-white.png.webp", alt: "Energizer regional social advertising client" },
  { src: "/home-page-brands/damac-white.png.webp", alt: "DAMAC real estate social media Dubai client" },
  { src: "/home-page-brands/trader-vics-white.png.webp", alt: "Trader Vic's social content partner" },
  { src: "/home-page-brands/wagamama-white.png.webp", alt: "Wagamama community management partner" },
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
