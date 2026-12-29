import Image from "next/image";
import styles from "./page.module.css";

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 3v4M17 3v4M3 10h18M8 14h3M8 17h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function MedicationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7.2 4.2a5 5 0 0 1 7.1 0l5.5 5.5a5 5 0 0 1-7.1 7.1l-5.5-5.5a5 5 0 0 1 0-7.1Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="m9 13 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function WellnessIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.5-8 11-8 11Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M5 12h4l2-3 2.5 6 2-3H19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className={styles.homepage}>
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>

        <div className={styles.heroContent}>
          <div className={styles.brandLabel}>
            <Image
              src="/images/gctu-crest.png"
              alt="GCTU official crest"
              width={72}
              height={72}
              className={styles.crest}
            />

           <div className={styles.brandText}>
          <strong className={styles.brandName}>
         Campus<span>Care</span>
  </strong>
  <strong className={styles.universityName}>
    Ghana Communication Technology University
  </strong>
  <span className={styles.portalName}>
    Your Campus Healthcare Portal
  </span>
</div>
          </div>

          <p className={styles.eyebrow}>
            YOUR CAMPUS HEALTHCARE PORTAL
          </p>

          <h1>
            Your health.
            <span> Your campus.</span>
            Your care.
          </h1>

          <p className={styles.heroDescription}>
            Healthcare support made accessible for every
            GCTU student. Connect with campus health
            services, book appointments and take charge
            of your wellbeing.
          </p>

          <div className={styles.heroButtons}>
            <a href="/register" className={styles.primaryButton}>
              Get started
            </a>

            <a href="#services" className={styles.secondaryButton}>
              Explore services
            </a>
          </div>

          <p className={styles.heroNote}>
            Your wellbeing matters.
          </p>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.heroImageWrapper}>
            <Image
              src="/images/healthcare-team.jpg"
              alt="Healthcare professionals working together"
              fill
              priority
              className={styles.heroImage}
              sizes="(max-width: 800px) 100vw, 45vw"
            />
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className={styles.services}>
        <p className={styles.eyebrow}>WHAT WE OFFER</p>
        <h2>Healthcare made easier.</h2>

        <p className={styles.sectionDescription}>
          Access essential campus healthcare services from
          one convenient platform.
        </p>

        <div className={styles.serviceGrid}>
          <article className={styles.serviceCard}>
            <div className={styles.serviceIcon}>
              <CalendarIcon />
            </div>
            <h3>Appointment Booking</h3>
            <p>
              Request clinic appointments without the
              hassle of visiting in person first.
            </p>
          </article>

          <article className={styles.serviceCard}>
            <div className={styles.serviceIcon}>
              <MedicationIcon />
            </div>
            <h3>Medication Reminders</h3>
            <p>
              Set reminders to help you keep track of
              your medication schedule.
            </p>
          </article>

          <article className={styles.serviceCard}>
            <div className={styles.serviceIcon}>
              <WellnessIcon />
            </div>
            <h3>Wellness Resources</h3>
            <p>
              Explore helpful health and wellbeing
              information.
            </p>
          </article>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={styles.howItWorks}>
        <p className={styles.eyebrow}>GETTING STARTED</p>
        <h2>Your care in three simple steps.</h2>

        <div className={styles.steps}>
          <div>
            <span>01</span>
            <h3>Create an account</h3>
            <p>Register using your student information.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Book an appointment</h3>
            <p>Choose a service and request a suitable time.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Get the support you need</h3>
            <p>Stay informed about your appointment.</p>
          </div>
        </div>
      </section>

      {/* WELLNESS SECTION */}
      <section className={styles.wellness}>
        <div>
          <p className={styles.eyebrow}>YOUR WELLBEING COUNTS</p>
          <h2>Take care of yourself, too.</h2>
          <p>
            Your health is an important part of your
            university journey. Find helpful resources
            and make your wellbeing a priority.
          </p>
          <a href="/wellness" className={styles.primaryButton}>
            Explore wellness
          </a>
        </div>
      </section>

      {/* EMERGENCY INFORMATION */}
      <section className={styles.emergency}>
        <h2>Need urgent help?</h2>
        <p>
          Find important campus clinic contact information
          and emergency support details.
        </p>
        <a href="/emergency">View emergency information</a>
      </section>
    </main>
  );
}
