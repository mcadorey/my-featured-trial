import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        <div className={styles.brand}>
          <h2>Campus<span>Care</span></h2>
          <p>
            Healthcare support made accessible
            for every GCTU student.
          </p>
        </div>

        <div className={styles.links}>
          <h3>Quick Links</h3>
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/#services">Health Services</Link>
        </div>

  <div className={styles.contact}>
  <h3>Contact</h3>
  <p>GCTU University Clinic</p>
  <p>Tesano Main Campus, Accra, Ghana</p>

  <p>
    <a href="tel:0303940305">
      0303 940 305
    </a>
  </p>

  <p>
    <a href="mailto:info@gctu.edu.gh">
      info@gctu.edu.gh
    </a>
  </p>

  <p className={styles.contactNote}>
    Call the university switchboard and ask for University Health Services.
  </p>
</div>

      </div>

      <div className={styles.bottom}>
        © {new Date().getFullYear()} CampusCare. All rights reserved.
      </div>
    </footer>
  );
}