 "use client";

import Image from "next/image";
import styles from "./Banner.module.css";
 import Image1 from "./public/Banner.jpg"
export default function Banner() {
  return (
    <section className={styles.bannerContainer}>
      {/* Text Content */}
      <div className={styles.bannerContent}>
        <span className={styles.trustedBadge}>Trusted by 500+ Companies</span>

        <h1 className={styles.title}>
          Innovative Software Solutions for Modern Businesses
        </h1>

        <p className={styles.description}>
          Transform your business with cutting-edge technology. We deliver custom
          software solutions that drive growth and innovation.
        </p>

        <div className={styles.bannerBtns}>
          <button className={styles.btnPrimary}>Get Started</button>
          <button className={styles.btnSecondary}>Explore Solutions</button>
        </div>
      </div>

      <div style={{ position: "relative", width: "100%", height: "400px", borderRadius: "10px",   }}>
        <Image
          src={ Image1 }
          alt="Banner"
          fill
          style={{ objectFit: "cover" }}
        />
      </div>
    </section>
  );
}