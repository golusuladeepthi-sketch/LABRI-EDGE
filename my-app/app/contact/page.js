 import { Mail, Phone, MapPin, Clock, Send, Globe } from "lucide-react";
import styles from "./contact.module.css";

export default function Contact() {
  return (
    <div className={styles.pageContainer}>
      {/* Hero Section */}
      <header className={styles.heroSection}>
        <div className={styles.badge}>
          <span className={styles.dot}></span> We're here to help
        </div>
        <h1 className={styles.heroTitle}>Get in Touch</h1>
        <p className={styles.heroSubtitle}>
          Have a question or want to work together? We'd love to hear from you. 
          Our team is ready to assist you with your IT needs.
        </p>
      </header>

      <div className={styles.contentWrapper}>
        <div className={styles.mainGrid}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.infoCard}>
              <h3 className={styles.cardTitle}>Contact Information</h3>
              <div className={styles.infoList}>
                <div className={styles.infoItem}>
                  <div className={styles.iconBox}><MapPin size={20}/></div>
                  <div>
                    <p className={styles.infoLabel}>Address</p>
                    <p className={styles.infoText}>123 Tech Blvd, Silicon Valley, CA 94025</p>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <div className={styles.iconBox}><Mail size={20}/></div>
                  <div>
                    <p className={styles.infoLabel}>Email</p>
                    <p className={styles.infoText}>hello@abri-edge.com</p>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <div className={styles.iconBox}><Phone size={20}/></div>
                  <div>
                    <p className={styles.infoLabel}>Phone</p>
                    <p className={styles.infoText}>+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.businessCard}>
              <div className={styles.businessHeader}>
                <Clock size={20}/> <span>Business Hours</span>
              </div>
              <div className={styles.hoursList}>
                <div className={styles.hourRow}><span>Monday - Friday</span><span>9:00 AM - 6:00 PM</span></div>
                <div className={styles.hourRow}><span>Saturday</span><span>10:00 AM - 4:00 PM</span></div>
                <div className={styles.hourRow}><span>Sunday</span><span className={styles.closedBadge}>CLOSED</span></div>
              </div>
              <p className={styles.emergencyText}>🕒 24/7 Emergency Support Available</p>
            </div>
          </aside>

          {/* Form Section */}
          <main className={styles.formContainer}>
            <h3 className={styles.formTitle}>Send Us a Message</h3>
            <p className={styles.formSubtitle}>Fill out the form below and our team will get back to you within 24 hours.</p>
            
            <form className={styles.contactForm}>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label>Full Name *</label>
                  <input type="text" placeholder="John Doe" required />
                </div>
                <div className={styles.inputGroup}>
                  <label>Email Address *</label>
                  <input type="email" placeholder="john@example.com" required />
                </div>
                <div className={styles.inputGroup}>
                  <label>Phone Number</label>
                  <input type="tel" placeholder="+1 (555) 000-0000" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Company Name</label>
                  <input type="text" placeholder="Your Company" />
                </div>
              </div>
              
              <div className={styles.messageGroup}>
                <label>Message *</label>
                <textarea rows="5" placeholder="Tell us about your project..."></textarea>
              </div>

              <div className={styles.formActionRow}>
                <div className={styles.checkboxGroup}>
                  <input type="checkbox" id="consent" />
                  <label htmlFor="consent">I agree to the <a href="#">Privacy Policy</a> and <a href="#">Terms</a></label>
                </div>

                <button type="submit" className={styles.submitBtn}>
                  <Send size={18} /> Send Message
                </button>
              </div>
            </form>
          </main>
        </div>

        {/* Location Map Section - Important for full design */}
        <section className={styles.locationSection}>
           <div className={styles.locationHeader}>
              <div className={styles.iconBoxSmall}><Globe size={20}/></div>
              <div>
                <h4>Our Location</h4>
                <p>Visit us at our headquarters</p>
              </div>
           </div>
           <div className={styles.mapPlaceholder}>
              <div className={styles.mapLabel}>📍 TechFlow HQ</div>
           </div>
        </section>
      </div>
    </div>
  );
}