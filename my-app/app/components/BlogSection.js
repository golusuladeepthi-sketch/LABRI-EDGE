"use client";
import Image from "next/image";
import styles from "./BlogSection.module.css";
import Image1 from "./public/AI Technology.avif"
import Image2 from "./public/Data Analytics.avif"
import Image3 from "./public/DevOps Cycle.webp"

export default function BlogSection() {
  return (
    
    <section className={styles.blogSection}>
      <div className={styles.container}>
        
        <span className={styles.badge}>BLOG & INSIGHTS</span>
        
        <h2 className={styles.title}>Latest from Our Blog</h2>
        
        <p className={styles.subtitle}>
          Stay updated with the latest trends, insights, and best practices in software development.
        </p>

        <div className={styles.blogGrid}>
          
          <div className={styles.blogCard}>
            <Image
              src= { Image1 }
              alt="AI Technology"
              width={600}
              height={400}
              className={styles.image}
            />
          </div>

          <div className={styles.blogCard}>
            <Image
              src={ Image2 }
              alt="DevOps Cycle"
              width={600}
              height={400}
              className={styles.image}
            />
          </div>

          <div className={styles.blogCard}>
            <Image
              src={ Image3 }
              alt="Data Analytics"
              width={600}
              height={400}
              className={styles.image}
            />
          </div>

        </div>

        <a href="#" className={styles.btnPrimary}>
          View All Articles
        </a>

      </div>
    </section>
  );
}