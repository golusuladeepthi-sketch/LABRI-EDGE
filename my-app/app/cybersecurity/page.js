import Image from "next/image";
import styles from "./cybersecurity.module.css";
import SecurityHero from "../components/public/security.jpg";

import {
  FaCheckCircle,
  FaShieldAlt,
  FaLock,
  FaUserShield,
  FaHistory,
  FaChartLine,
  FaSearch,
  FaCogs,
  FaTools,
  FaDesktop,
} from "react-icons/fa";
 export default function Cybersecurity() {
  
  return (
    <>
      {/* Hero Section */}
      <header className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroText}>
            <h1>Cybersecurity Service</h1>
            <p>
              Protect your business with advanced threat detection, 24/7
              monitoring, and custom-tailored security solutions.
            </p>

            <div className={styles.heroBtns}>
              <a href="#" className={styles.btnBlue}>
                Get started
              </a>
              <a href="#" className={styles.btnOutline}>
                Contact us
              </a>
            </div>
          </div>
          <div className={styles.heroImageWrapper}>
            <Image
              src={SecurityHero} // use imported image for optimization
              alt="Cybersecurity Illustration"
              fill
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      </header>

      {/* Why Choose Section */}
      <section className={styles.whyChoose}>
        <div className={styles.container}>
          <h3>Why Choose Our Cybersecurity Services?</h3>
          <div className={styles.featuresGrid}>
            <div className={styles.featureItem}>
              <FaCheckCircle className={styles.icon} /> Advanced threat
              recognition
            </div>
            <div className={styles.featureItem}>
              <FaCheckCircle className={styles.icon} /> Rapid incident response
            </div>
            <div className={styles.featureItem}>
              <FaCheckCircle className={styles.icon} /> Comprehensive cloud
              protection
            </div>
            <div className={styles.featureItem}>
              <FaCheckCircle className={styles.icon} /> 24/7 Expert support
            </div>
          </div>
        </div>
      </section>

      {/* Transform Section / Protecting Infrastructure */}
      <section className={styles.transform}>
        <div className={styles.container}>
          <div className={styles.card}>
            <div className={styles.iconBox}>
              <FaShieldAlt />
            </div>
            <h2>Protecting Your Digital Infrastructure</h2>
            <p>
              Protecting your digital assets with intelligent solutions for
              complex threats. Our experts utilize cutting-edge technology and
              award-winning expertise to safeguard your network and ensure
              business continuity.
            </p>
            <a href="#" className={styles.btnBlueShadow}>
              Get started today
            </a>
          </div>
        </div>
      </section>

      {/* Key Solutions Section */}
      <section className={styles.keyFeatures}>
        <div className={styles.container}>
          <h3>Key Cybersecurity Solutions</h3>
          <div className={styles.featuresGridCards}>
            <div className={styles.featureCard}>
              <FaLock className={styles.featureIcon} />
              <h4>Scalability</h4>
              <p>Cybersecurity solutions that grow with you.</p>
            </div>
            <div className={styles.featureCard}>
              <FaHistory className={styles.featureIcon} />
              <h4>Cost Damage</h4>
              <p>Analyze and prevent costly cyber breaches.</p>
            </div>
            <div className={styles.featureCard}>
              <FaUserShield className={styles.featureIcon} />
              <h4>Enhanced Security</h4>
              <p>Unique protection tailored for your needs.</p>
            </div>
            <div className={styles.featureCard}>
              <FaChartLine className={styles.featureIcon} />
              <h4>Business Continuity</h4>
              <p>Minimize downtime and ensure recovery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Strategy Section */}
      <section className={styles.process}>
        <div className={styles.container}>
          <h3>Our Cybersecurity Strategy</h3>
          <div className={styles.processSteps}>
            <div className={styles.step}>
              <div className={styles.stepIcon}>
                <FaSearch />
              </div>
              <p>Risk Assessment</p>
            </div>
            <div className={styles.line}></div>
            <div className={styles.step}>
              <div className={styles.stepIcon}>
                <FaCogs />
              </div>
              <p>Strategic planning</p>
            </div>
            <div className={styles.line}></div>
            <div className={styles.step}>
              <div className={styles.stepIcon}>
                <FaTools />
              </div>
              <p>Implementation</p>
            </div>
            <div className={styles.line}></div>
            <div className={styles.step}>
              <div className={styles.stepIcon}>
                <FaDesktop />
              </div>
              <p>Continuous Monitoring</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className={styles.footerCta}>
        <div className={styles.container}>
          <h2>Ready to Secure your business?</h2>
          <a href="#" className={styles.btnWhite}>
            Schedule Security Audit
          </a>
        </div>
      </footer>
    </>
  );
}
