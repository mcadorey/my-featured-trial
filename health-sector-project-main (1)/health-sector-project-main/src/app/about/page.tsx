import Link from "next/link";
import styles from "./page.module.css";

export default function AboutPage() {
  return (
    <main className={styles.about}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>ABOUT CAMPUSCARE</p>
        <h1>Your Campus. Your Health. Your Care.</h1>
        <p>
          Making healthcare more accessible, convenient and supportive
          for every GCTU student.
        </p>
      </section>

      <section className={styles.content}>
        <h2>Who We Are</h2>
        <p>
          CampusCare is a student-focused healthcare portal developed
          to connect students of Ghana Communication Technology
          University with accessible healthcare information and services.
        </p>

        <h2>Our Mission</h2>
        <p>
          Our mission is to make it easier for students to access
          healthcare services, manage their health needs and make
          informed decisions about their wellbeing.
        </p>

        <h2>What You Can Do With CampusCare</h2>
        <ul>
          <li>Access information about available health services.</li>
          <li>Book and manage clinic appointments.</li>
          <li>Receive medication reminders.</li>
          <li>Explore health and wellness information.</li>
          <li>Find important emergency information.</li>
        </ul>

        <div className={styles.cta}>
          <h2>Your Health Matters.</h2>
          <p>Explore the healthcare support available to GCTU students.</p>
          <Link href="/">Explore CampusCare</Link>
        </div>
      </section>
    </main>
  );
}