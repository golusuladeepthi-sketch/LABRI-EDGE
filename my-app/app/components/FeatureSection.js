import styles from "./featureSection.module.css";

const services = [
  {
    title: "Web Development",
    description:
      "Custom web applications built with modern frameworks and best practices",
  },
  {
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile solutions for iOS and Android",
  },
  {
    title: "Cloud Solutions",
    description:
      "Scalable cloud infrastructure and migration services",
  },
  {
    title: "Cybersecurity",
    description:
      "Comprehensive security solutions to protect your digital assets",
  },
];

const FeatureSection = () => {
  return (
    <section className={styles.servicesSection}>
      <div className={styles.container}>
        
        <h2 className={styles.servicesTitle}>
          Comprehensive IT & Software Services
        </h2>

        <p className={styles.servicesSubtitle}>
          From concept to deployment, we provide end-to-end solutions tailored
          to your business needs
        </p>

        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div className={styles.serviceCard} key={index}>
              <div className={styles.iconBox}></div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.buttonWrapper}>
          <button className={styles.viewBtn}>View More</button>
        </div>

      </div>
    </section>
  );
};

export default FeatureSection;