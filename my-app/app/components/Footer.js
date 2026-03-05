import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>

      {/* Newsletter */}
      <div className={styles.newsletterContainer}>
        <div className={styles.newsletter}>
          <input type="email" placeholder="Subscribe to Newsletter" />
          <button>Subscribe</button>
        </div>
      </div>

      {/* Footer Content */}
      <div className={styles.footerContent}>

        {/* Logo */}
        <div className={styles.footerSection}>
          <div className={styles.logo}>
            <span className={styles.logoBox}>LA</span>
            <span>BRI EDGE</span>
          </div>
        </div>

        {/* Contact */}
        <div className={styles.footerSection}>
          <div className={styles.contactItem}>
            <span>📞</span>
            <span>+1 (555) 123-4567</span>
          </div>

          <div className={styles.contactItem}>
            <span>✉️</span>
            <span>hello@bizper.com</span>
          </div>

          <div className={styles.contactItem}>
            <span>📍</span>
            <span>123 Business St, Suite 100</span>
          </div>
        </div>

        {/* Social */}
        <div className={styles.footerSection}>
          <div className={styles.social}>
            <Link href="/" className={styles.socialIcon}>f</Link>
            <Link href="/" className={styles.socialIcon}>t</Link>
            <Link href="/" className={styles.socialIcon}>in</Link>
            <Link href="/" className={styles.socialIcon}>ig</Link>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className={styles.footerBottom}>
        © {new Date().getFullYear()} BIZPER. All rights reserved.
      </div>

    </footer>
  );
}