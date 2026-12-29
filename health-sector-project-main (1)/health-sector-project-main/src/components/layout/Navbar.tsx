"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          Campus<span>Care</span>
        </Link>

        <button
  type="button"
  className={styles.menuButton}
  onClick={() => setMenuOpen((prev) => !prev)}
  aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
  aria-expanded={menuOpen}
  aria-controls="main-navigation"
>
  {menuOpen ? "✕" : "☰"}
</button>

        <div
          id="main-navigation"
          className={`${styles.menu} ${menuOpen ? styles.open : ""}`}
        >
          <nav className={styles.nav}>
            <Link href="/" onClick={closeMenu}>Home</Link>
            <Link href="/about" onClick={closeMenu}>About Us</Link>
            <Link href="/#services" onClick={closeMenu}>Health Services</Link>
            <Link href="/contact" onClick={closeMenu}>Contact</Link>
          </nav>

          <div className={styles.actions}>
            <Link href="/login" className={styles.login} onClick={closeMenu}>
              Login
            </Link>

            <Link href="/register" className={styles.register} onClick={closeMenu}>
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}