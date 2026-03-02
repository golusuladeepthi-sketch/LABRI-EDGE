 "use client";

import Image from "next/image";
import styles from "./SectionGrid.module.css";  
import Project1 from "./public/project1.jpg";
import Project2 from "./public/project2.jpg";
import Project3 from "./public/project3.jpg";

const projects = [
  { id: 1, image: Project1, alt: "Healthcare Project" },
  { id: 2, image: Project2, alt: "Award Ceremony" },
  { id: 3, image: Project3, alt: "Tech Analysis" },
];

export default function SectionGrid() {
  return (
    <section className={styles.caseStudies}>
      <div className={styles.sectionHeader}>
        <span className={styles.caseBadge}>CASE STUDIES</span>
        <h2>Our Success Stories</h2>
        <p>
          Explore how we've helped businesses achieve their goals through
          innovative technology solutions
        </p>
      </div>

      <div className={styles.projectsGrid}>
        {projects.map((project) => (
          <div key={project.id} className={styles.projectCard}>
            <Image
              src={project.image}
              alt={project.alt}
              width={400}
              height={300}
              style={{ borderRadius: "16px" }}
            />
          </div>
        ))}
      </div>

      <div className={styles.viewMoreContainer}>
        <a href="#" className={styles.btnPrimary}>
          View All Projects
        </a>
      </div>
    </section>
  );
}