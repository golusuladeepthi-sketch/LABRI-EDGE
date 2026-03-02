import Image from "next/image";
import styles from "./aboutSection.module.css";
import Image1 from "./public/aboutsection.jpg";

const AboutSection = () => {
  const contentData = [
    {
      title: "Our Mission",
      description:
        "To empower businesses with innovative technology solutions that drive growth, efficiency, and competitive advantage in the digital age.",
    },
    {
      title: "Our Vision",
      description:
        "To be the most trusted technology partner for businesses worldwide, recognized for excellence, innovation, and transformative impact.",
    },
    {
      title: "Our Values",
      description:
        "Innovation, integrity, excellence, collaboration, and customer success are at the core of everything we do.",
    },
  ];

  return (
    <section className={styles.aboutContainer}>
      <div className={styles.aboutContent}>
        <div className={styles.accentTag}></div>

        <h1 className={styles.aboutTitle}>
          Building the Future of <br /> Technology
        </h1>

        <p className={styles.aboutDescription}>
          We are a leading software development company with over 15 years of
          experience in delivering innovative solutions to businesses worldwide.
          Our team of expert developers, designers, and consultants work
          collaboratively to transform your vision into reality.
        </p>

        <p className={styles.aboutDescription}>
          With a proven track record of successful projects across various
          industries, we combine technical excellence with business acumen to
          deliver solutions that drive measurable results.
        </p>
      </div>

      <div className={styles.aboutImageWrapper}>
        <Image
          src={Image1}
          alt="Team working on technology"
          width={500}
          height={500}
          className={styles.aboutImage}
        />
      </div>

      <section className={styles.aboutWrapper}>
        <div className={styles.aboutContainer}>
          <div className={styles.cardsGrid}>
            {contentData.map((item, index) => (
              <div key={index} className={styles.featureCard}>
                <div className={styles.blueIconSquare}></div>

                <h3 className={styles.featureTitle}>{item.title}</h3>

                <p className={styles.featureDescription}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default AboutSection;
