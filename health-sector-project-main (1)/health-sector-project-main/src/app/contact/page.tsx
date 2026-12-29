import styles from "./page.module.css";

export default function ContactPage() {
  return (
    <main className={styles.contactPage}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>WE ARE HERE TO HELP</p>
        <h1>Get in Touch</h1>
        <p>
          Need healthcare assistance or have a question?
          Find out how to reach GCTU University Health Services.
        </p>
      </section>

      <section className={styles.content}>
        <h2>GCTU University Clinic</h2>
        <p>
          The university infirmary is located at the Tesano
          Main Campus in Accra and provides healthcare support
          to GCTU students and staff.
        </p>

        <div className={styles.contactCard}>
          <div>
            <h3>Clinic Location</h3>
            <p>Tesano Main Campus, Accra, Ghana</p>
          </div>

          <div>
            <h3>University Switchboard</h3>
            <a href="tel:0303940305">0303 940 305</a>
            <p>Ask to be connected to the Campus Clinic or
              University Health Services.</p>
          </div>

          <div>
            <h3>General University Email</h3>
            <a href="mailto:info@gctu.edu.gh">
              info@gctu.edu.gh
            </a>
          </div>

          <div>
            <h3>Official University Website</h3>
            <a
              href="https://site.gctu.edu.gh/contact-us"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit GCTU Contact Page
            </a>
          </div>
        </div>

        <div className={styles.notice}>
          <h3>Need Medical Assistance?</h3>
          <p>
            For urgent medical concerns, visit the university
            infirmary or seek assistance from an appropriate
            healthcare facility.
          </p>
        </div>
      </section>
    </main>
  );
}