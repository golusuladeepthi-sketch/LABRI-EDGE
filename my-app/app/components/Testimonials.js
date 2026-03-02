"use client";
import styles from "./Testimonials.module.css"; // optional, for CSS modules

export default function Testimonials() {
  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.container}>
        
        <div className={styles.badgeWrapper}>
          <span className={styles.badge}>TESTIMONIALS</span>
        </div>

        <h2 className={styles.sectionTitle}>What Our Clients Say</h2>
        <p className={styles.sectionSubtitle}>
          Don't just take our word for it - hear from businesses we've helped transform
        </p>

        <div className={styles.testimonialGrid}>
          <div className={styles.testimonialCard}>
            <p className={styles.testimonialText}>
              "TechSolutions transformed our business with their innovative CRM solution. Our sales team efficiency increased by 40% within the first quarter."
            </p>
          </div>

          <div className={styles.testimonialCard}>
            <p className={styles.testimonialText}>
              "The healthcare platform they developed exceeded our expectations. Patient satisfaction scores improved dramatically, and our operations are now seamless."
            </p>
          </div>

          <div className={styles.testimonialCard}>
            <p className={styles.testimonialText}>
              "Outstanding service and technical expertise. They delivered our fintech platform on time and within budget. Highly recommended!"
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}