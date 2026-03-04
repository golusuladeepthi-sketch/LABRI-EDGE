 "use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false); // dropdown state

  return (
    <nav className={styles.navbar}>
      {/* Logo */}
      <div className={styles.logo}>
        <span className={styles.logoBox}>LA</span>
        <span>BRI EDGE</span>
      </div>

      {/* Hamburger */}
      <div
        className={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      {/* Links */}
      <div className={`${styles.links} ${menuOpen ? styles.active : ""}`}>
        <Link href="/">Home</Link>
        <Link href="/about ">About Us</Link>

        {/* Services Dropdown */}
        <div
          className={styles.dropdown}
          onClick={() => setServicesOpen(!servicesOpen)}
        >
          <span className={styles.servicesTitle}>
            Services <span className={styles.arrow}>▼</span>
          </span>
          {servicesOpen && (
            <ul className={styles.dropdownMenu}>
              <li>
                <Link href="/web-development">Web Development</Link>
              </li>
              <li>
                <Link href="/cloud">Cloud Solutions</Link>
              </li>
              <li>
               <Link href="/cybersecurity">Cybersecurity</Link>
              </li>
              <li>
                <Link href="/mobile">Mobile App Development</Link>
              </li>
            </ul>
          )}
        </div>

        <Link href="/contact">
          <button className={styles.btn}>Contact Us</button>
        </Link>
      </div>
    </nav>
  );
}
