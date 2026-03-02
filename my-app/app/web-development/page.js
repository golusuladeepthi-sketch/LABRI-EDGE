"use client"; // if you need client-side interactivity

import Image from "next/image";
import styles from "./WebDevelopment.module.css"; // We'll use external CSS
 import Image1 from "../components/public/Web Development.jpg";
import { 
  FaCheckCircle,
  FaSearch,
  FaPencilRuler,
  FaCode,
  FaVial
} from "react-icons/fa";
export default function WebDevelopment() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroFlex}>
          <div className={styles.heroContent}>
            <h1>Web Development Service</h1>
            <p>Scalable and secure cloud services to elevate your business operations.</p>
            <div className={styles.btnGroup}>
              <a href="#" className={styles.btnFilled}>Get a Quote</a>
              <a href="#" className={styles.btnOutline}>Contact Us</a>
            </div>
          </div>
          <div className={styles.heroImage}>
 <Image
          src=  { Image1 }     
          alt="Web Development Illustration"
           style={{ width: "100%", height: "auto" }}
         />
           </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.containerCenter}>
          <h3>Why Choose Our Web Development?</h3>
          <div className={styles.featureList}>
            <div className={styles.featureItem}><span>✔</span> SEO-friendly structure</div>
            <div className={styles.featureItem}><span>✔</span> Mobile responsive design</div>
            <div className={styles.featureItem}><span>✔</span> Fast/Reliable performance</div>
            <div className={styles.featureItem}><span>✔</span> 24/7 Expert support</div>
          </div>
        </div>
      </section>

<div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.iconContainer}>
          <div className={styles.iconMonitor}></div>
        </div>

        <h2>
          Build Your Online Success with expert
          <br />
          Web Development
        </h2>

        <p>
          Transform your ideas into powerful mobile experiences with our expert
          mobile app development services. We design and build high-performance,
          user-friendly applications for iOS and Android that drive engagement
          and business growth. From intuitive UI/UX design to seamless
          functionality and scalable architecture, we deliver secure,
          innovative, and future-ready mobile solutions tailored to your
          business goals.
        </p>

        <a href="#" className={styles.btn}>
          Get Started Today
        </a>
      </div>
    </div>
       <section className={styles.techSection}>
        <div className={styles.containerCenter}>
          <h3>Technologies We Use</h3>
          <div className={styles.techGrid}>
            <div className={styles.techBox}>
              <Image src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" width={60} height={60}/>
            </div>
            <div className={styles.techBox}>
              <Image src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" width={60} height={60}/>
            </div>
            <div className={styles.techBox}>
              <Image src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" width={60} height={60}/>
            </div>
            <div className={styles.techBox}>
              <Image src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg" alt="WordPress" width={60} height={60}/>
            </div>
            <div className={styles.techBox}>
              <Image src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JS" width={60} height={60}/>
            </div>
          </div>
        </div>
      </section>
<section className={styles.process}>
        <div className={styles.container}>
          <h3>Our App Development Process</h3>
          <div className={styles.processSteps}>
            <div className={styles.step}>
              <div className={styles.stepIcon}><FaSearch /></div>
              <p>Discovery</p>
            </div>
            <div className={styles.line}></div>
            <div className={styles.step}>
              <div className={styles.stepIcon}><FaPencilRuler /></div>
              <p>Wireframing</p>
            </div>
            <div className={styles.line}></div>
            <div className={styles.step}>
              <div className={styles.stepIcon}><FaCode /></div>
              <p>Development</p>
            </div>
            <div className={styles.line}></div>
            <div className={styles.step}>
              <div className={styles.stepIcon}><FaVial /></div>
              <p>Testing & Launch</p>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <div className={styles.containerCenter}>
          <h2>Ready to build your website?</h2>
          <button className={styles.btnWhite}>Get Started Today</button>
        </div>
      </section>
    </>
  );
}