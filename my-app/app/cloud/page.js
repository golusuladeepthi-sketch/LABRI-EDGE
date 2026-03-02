import styles from "./CloudSolutions.module.css";
import { FaUserTie, FaCloud, FaChartLine, FaHandHoldingDollar, FaShieldHalved, FaCircleCheck } from "react-icons/fa6";
 import Image1 from "../components/public/cloudsolution.jpg";
import Image from "next/image";
export default function CloudSolution() { 
  return (
    <>
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Cloud Solutions</h1>
          <p>
            Scalable and secure cloud services to elevate your business operations.
          </p>

          <div className={styles.heroButtons}>
            <button className={styles.primaryBtn}>Get a Quote</button>
            <button className={styles.outlineBtn}>Contact Us</button>
          </div>
        </div>
<div className={styles.heroImage}>
 <Image
          src=  { Image1 }     
          alt="Cloud solution"
           style={{ objectFit: "contain" }}
         />
           </div>
         
      </section>

      {/* WHY CHOOSE SECTION */}
      <section className={styles.whySection}>
        <h3>Why Choose Our Cloud Solutions?</h3>

        <div className={styles.whyItems}>
          <span><FaCircleCheck /> Tailored Cloud Strategies</span>
          <span><FaCircleCheck /> Seamless Cloud Migration</span>
          <span><FaCircleCheck /> Cost-Effective Solutions</span>
          <span><FaCircleCheck /> 24/7 Expert Support</span>
        </div>
      </section>

      {/* EXPERTISE SECTION */}
      <section className={styles.expertiseSection}>
        <div className={styles.card}>
          <div className={styles.iconBox}>
            <FaCloud />
          </div>

          <p className={styles.tag}>Cloud Expertise</p>

          <h2>Powering Your Digital Transformation</h2>

          <p className={styles.description}>
            Unlock the full potential of your business with our secure,
            high-performance cloud solutions. We deliver unmatched scalability
            and reliability.
          </p>

          <button className={styles.primaryBtn}>Get Started Today</button>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className={styles.benefitsSection}>
        <h3>Benefits of Our Cloud Solutions</h3>

        <div className={styles.grid}>
          <div>
            <FaChartLine size={40} />
            <h4>Scalability</h4>
            <p>Scale resources up or down based on demand.</p>
          </div>

          <div>
            <FaHandHoldingDollar size={40} />
            <h4>Cost Savings</h4>
            <p>Reduce infrastructure and operational costs.</p>
          </div>

          <div>
            <FaShieldHalved size={40} />
            <h4>Enhanced Security</h4>
            <p>Enterprise-grade security and compliance.</p>
          </div>
        </div>
      </section>
    </>
  );
}