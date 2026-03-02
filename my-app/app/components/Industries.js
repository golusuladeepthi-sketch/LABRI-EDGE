import styles from "./industries.module.css";
import { FaGraduationCap, FaUniversity, FaShoppingCart } from "react-icons/fa";

const Industries = () => {
  return (
    <section className={styles.industries}>
      <div className={styles.container}>
        
        <span className={styles.badge}>INDUSTRIES WE SERVE</span>

        <h2 className={styles.title}>
          Expertise Across Multiple Sectors
        </h2>

        <p className={styles.subtitle}>
          We deliver tailored solutions for diverse industries, understanding
          unique challenges and opportunities
        </p>

        <div className={styles.cards}>
          
          <div className={styles.card}>
            <div className={styles.icon}>
              <FaGraduationCap />
            </div>
            <h3>Education</h3>
            <p>
              Learning management systems and educational technology
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.icon}>
              <FaUniversity />
            </div>
            <h3>Finance</h3>
            <p>
              Secure fintech solutions for banking, insurance, and investment firms
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.icon}>
              <FaShoppingCart />
            </div>
            <h3>Retail</h3>
            <p>
              E-commerce platforms and retail management systems
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Industries;