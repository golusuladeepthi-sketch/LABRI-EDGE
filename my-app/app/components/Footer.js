import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Newsletter Section */}
      <div className={styles.newsletterContainer}>
        <div className={styles.newsletter}>
          <input type="email" placeholder="Subscribe to Newsletter" />
          <button type="submit">Subscribe</button>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className={styles.footerContent}>
        <div className={`${styles.footerSection} ${styles.brand}`}>
          <h2>BIZPER</h2>
          <p>Building amazing digital experiences</p>
        </div>

        <div className={`${styles.footerSection} ${styles.contact}`}>
          <div className={styles.contactItem}>
            <span className={styles.icon}>📞</span>
            <span>+1 (555) 123-4567</span>
          </div>
          <div className={styles.contactItem}>
            <span className={styles.icon}>✉️</span>
            <span>hello@bizper.com</span>
          </div>
          <div className={styles.contactItem}>
            <span className={styles.icon}>📍</span>
            <span>123 Business St, Suite 100</span>
          </div>
        </div>

        <div className={`${styles.footerSection} ${styles.social}`}>
          <Link href="/" className={styles.socialIcon}>f</Link>
          <Link href="/" className={styles.socialIcon}>t</Link>
          <Link href="/" className={styles.socialIcon}>in</Link>
          <Link href="/" className={styles.socialIcon}>ig</Link>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>&copy; {new Date().getFullYear()} BIZPER. All rights reserved.</p>
      </div>
    </footer>
  );
}