 "use client";
import styles from "./TechStack.module.css";

export default function TechStack() {
  const technologies = [
    "React","Node.js","Python","AWS","Azure","Docker",
    "Kubernetes","Angular","Vue.js","MongoDB","Java","PHP",
  ];

  return (
    <section className={styles.techSection}>
      <div className={styles.techContainer}>

        <span className={styles.techBadge}>
          TECHNOLOGY STACK
        </span>

        <h2 className={styles.techTitle}>
          Cutting-Edge Technologies
        </h2>

        <p className={styles.techDescription}>
          We leverage the latest technologies to build robust, scalable solutions.
        </p>

        <div className={styles.techGrid}>
          {technologies.map((tech) => (
            <div key={tech} className={styles.techCard}>
              {tech}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}