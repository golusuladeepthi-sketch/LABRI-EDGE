import React from "react";
import styles from "./about.module.css";
import Image from "next/image";
import Image1 from "../components/public/aboutus.jpg";
import { BadgeCheck, Rocket, UserCheck } from "lucide-react";

import {
  ShieldCheck,
  Award,
  Users,
  HeartHandshake,
  CheckCircle,
} from "lucide-react";

export default function AboutUs() {
  const values = [
    { name: "Integrity", icon: ShieldCheck },
    { name: "Excellence", icon: Award },
    { name: "Collaboration", icon: Users },
    { name: "Customer Focus", icon: HeartHandshake },
    { name: "Reliability", icon: CheckCircle },
  ];
const features = [
  {
    title: "Certified Professionals",
    description:
      "Our team holds industry-leading certifications and continuously updates their skills to stay ahead of technology trends.",
    icon: BadgeCheck,
  },
  {
    title: "Agile Methodology",
    description:
      "We implement flexible, iterative approaches that ensure faster delivery and better adaptation to changing requirements.",
    icon: Rocket,
  },
  {
    title: "Client-Centric Approach",
    description:
      "Your success is our priority. We tailor solutions to your unique needs and maintain transparent communication throughout.",
    icon: UserCheck,
  },
];

  return (
    <div className={styles.aboutContainer}>
      {/* Hero Section */}
     <section className={styles.aboutSection}>
      <div className={styles.container}>
        
        <div className={styles.textContent}>
          <h1>About Us</h1>
          <p>Innovating IT Solutions Since 2011</p>
<p>To empower businesses with modern technology solutions that enhance productivity and growth.</p>
          <div className={styles.buttons}>
            <button className={styles.primaryBtn}>Learn More</button>
            <button className={styles.secondaryBtn}>Contact</button>
          </div>
        </div>

<div className={styles.imageContent}>
  <Image
    src={Image1}
    alt="About Image"
    fill
    className={styles.image}
    priority
  />
</div>
      </div>
    </section>

      {/* Mission & Vision */}
      <section className={styles.missionVision}>
        <div className={styles.card}>
          <div className={styles.iconBox}>🎯</div>
          <h3>Our Mission</h3>
          <p>
            To deliver innovative IT solutions that empower businesses through
            cutting-edge technology and strategic excellence.
          </p>
        </div>
        <div className={styles.card}>
          <div className={styles.iconBox}>👁️</div>
          <h3>Our Vision</h3>
          <p>
            To be the global leader in sustainable IT services, known for our
            integrity and customer-centric approach.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className={styles.coreValues}>
        <h2 className={styles.sectionTitle}>Our Core Values</h2>
        <p className={styles.sectionSubtitle}>
          The pillars that define our professional culture.
        </p>

        <div className={styles.valuesGrid}>
          {values.map(({ name, icon: Icon }) => (
            <div key={name} className={styles.valueItem}>
              <div className={styles.smallIcon}>
                <Icon size={40} />
              </div>
              <h4>{name}</h4>
              <p>Commitment to high standards in {name.toLowerCase()}.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why We Stand Out */}
      <section className={styles.standOut}>
        <h2 className={styles.sectionTitle}>Why We Stand Out</h2>
        <div className={styles.standOutGrid}>
          <div className={styles.standOutItem}>
            <div className={styles.checkIcon}>✔️</div>
            <h4>Tech-First Approach</h4>
          </div>
          <div className={styles.standOutItem}>
            <div className={styles.checkIcon}>✔️</div>
            <h4>Agile Methodology</h4>
          </div>
          <div className={styles.standOutItem}>
            <div className={styles.checkIcon}>✔️</div>
            <h4>Client-Centric Solutions</h4>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <h2>Ready to Transform Your Business?</h2>
        <p>Let's build something amazing together.</p>
        <div className={styles.ctaButtons}>
          <button className={styles.btnWhite}>Schedule a Consultation</button>
          <button className={styles.btnOutline}>Join Our Team</button>
        </div>
      </section>
    </div>
  );
}
 
  