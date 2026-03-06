import styles from "./CloudSolutions.module.css";
import {
  FaMagnifyingGlass,
  FaArrowRight,
  FaChartLine,
  FaHeadset,
  FaCircleCheck,
  FaCloud
} from "react-icons/fa6";
 import CloudImage from "../components/public/cloudsolution.jpg";
import Image from "next/image";

 export default function CloudSolution() {

const benefits = [
  { img: "/cloud/scalability.png", title: "Scalability", desc: "Scale resources up or down based on demand" },
  { img: "/cloud/cost.png", title: "Cost Savings", desc: "Reduce infrastructure and operational costs" },
  { img: "/cloud/security.png", title: "Enhanced Security", desc: "Enterprise-grade security and compliance" },
  { img: "/cloud/continuity.png", title: "Business Continuity", desc: "Reliable backup and disaster recovery" },
 
];
const steps = [
  { title: "Assessment", desc: "Analyze current infrastructure", icon: <FaMagnifyingGlass /> },
  { title: "Migration", desc: "Secure cloud transition", icon: <FaArrowRight /> },
  { title: "Optimization", desc: "Performance enhancement", icon: <FaChartLine /> },
  { title: "Ongoing Support", desc: "24/7 monitoring & support", icon: <FaHeadset /> }
];
   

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
    src={CloudImage}
    alt="Cloud Solution"
    className={styles.image}
  />
</div>      
</section>

      {/* WHY CHOOSE SECTION */}
      <section className={styles.features}>
             <div className={styles.containerCenter}>
               <h3>Why Choose Our Web Cloud Solutions?</h3>
               <div className={styles.featureList}>
                 <div className={styles.featureItem}>
                   <span>✔</span> Tailored cloud strategies
                 </div>
                 <div className={styles.featureItem}>
                   <span>✔</span> Seamless migration process
                 </div>
                 <div className={styles.featureItem}>
                   <span>✔</span> Cost-effective solutions
                 </div>
                 <div className={styles.featureItem}>
                   <span>✔</span> 24/7 Expert support
                 </div>
               </div>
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
    <div className={styles.container}>
      {/* ===== BENEFITS ===== */}
      <section className={styles.benefitsSection}>
        <h2>Benefits of Our Cloud Solutions</h2>

        <div className={styles.grid}>
          {benefits.map((item, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className={styles.image}
                />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PROCESS ===== */}
<section className={styles.processSection}>
  <h2 className={styles.heading}>Our Cloud Solutions Process</h2>

  <div className={styles.processWrapper}>
    {steps.map((step, index) => (
      <div key={index} className={styles.step}>
        <div className={styles.icon}>{step.icon}</div>
        <h4 className={styles.title}>{step.title}</h4>
        <p className={styles.desc}>{step.desc}</p>
      </div>
    ))}
  </div>
</section>

      {/* ===== CTA ===== */}
      <section className={styles.ctaSection}>
        <h2>Ready to move your business to the cloud?</h2>
      
        <button className={styles.ctaButton}>Get Started Today</button>
      </section>
    </div>

     </>
  );
}