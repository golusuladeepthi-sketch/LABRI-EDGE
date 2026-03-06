 
import Image from "next/image";
import styles from "./mobiledevelopment.module.css";
 import Image1 from "../components/public/mobile.jpg";
import {
  CheckCircle,
  Smartphone,
  Zap,
  Lock,
  Cloud,
  Search,
  Layout,
  Code,
  Rocket,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className={styles.container}>

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroWrapper}>

          <div className={styles.heroContent}>
            <h1>
              Mobile App  Development
            </h1>
            <p>
              We create innovative and user-friendly mobile apps
              to help your business thrive.
            </p>

            <div className={styles.buttonGroup}>
              <button className={styles.primaryBtn}>Get a Quote</button>
              <button className={styles.outlineBtn}>Contact Us</button>
            </div>
          </div>

          <div className={styles.heroImage}>
  <Image
    src={Image1}
    alt="mobile"
    fill
    style={{ objectFit: "cover" }}
  />
            </div>

        </div>
      </section>

      {/* Why Choose Us */}
<section className={styles.whyChoose}>
  <div className={styles.container}>
    <h3>Why Choose Our Mobile App Development?</h3>

    <div className={styles.featuresGrid}>
      {[
        "Agile Development",
        "User-Centric Design",
        "High Performance",
        "24/7 Expert Support",
      ].map((item, i) => (
        <div key={i} className={styles.featureItem}>
          <CheckCircle className={styles.icon} size={18}/>
          <span>{item}</span>
        </div>
      ))}
    </div>
  </div>
</section>
      {/* Features */}
      <section className={styles.featureSection}>
        <h2>Key Features of Our Mobile Apps</h2>
        <div className={styles.featureGrid}>
          <FeatureCard icon={<Smartphone />} title="User-Friendly UI" desc="Creative interfaces" />
          <FeatureCard icon={<Zap />} title="Fast Performance" desc="Smooth experience" />
          <FeatureCard icon={<Lock />} title="Secure Authentication" desc="Advanced protection" />
          <FeatureCard icon={<Cloud />} title="Scalability" desc="Grow with business" />
        </div>
      </section>

      {/* Process */}
      <section className={styles.processSection}>
        <h2>Our App Development Process</h2>

        <div className={styles.processWrapper}>
          <ProcessStep icon={<Search />} label="Discovery" />
          <ProcessStep icon={<Layout />} label="Wireframing" />
          <ProcessStep icon={<Code />} label="Development" />
          <ProcessStep icon={<Rocket />} label="Testing & Launch" />
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <h2>Ready to build your mobile app?</h2>
        <button>GET STARTED NOW</button>
      </section>

    </div>
  );
}

/* COMPONENTS */

function FeatureCard({ icon, title, desc }) {
  return (
    <div className={styles.featureCard}>
      <div className={styles.iconBox}>{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

function ProcessStep({ icon, label }) {
  return (
    <div className={styles.processItem}>
      <div className={styles.processIcon}>{icon}</div>
      <span>{label}</span>
    </div>
  );
}