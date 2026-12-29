import styles from "./page.module.css";

export default function EmergencyPage() {
  return (
    <main className={styles.emergency}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>CAMPUSCARE EMERGENCY SUPPORT</p>
        <h1>Emergency Information</h1>
        <p>
          Your safety matters. Find important guidance and
          information to help you respond to medical emergencies.
        </p>
      </section>

      <section className={styles.content}>
        <div className={styles.warning}>
          <h2>Experiencing a Medical Emergency?</h2>
          <p>
            If someone is seriously ill or injured, seek immediate
            medical assistance. Do not delay emergency care.
          </p>
        </div>

        <h2>What To Do During an Emergency</h2>
        <ol>
          <li>Stay calm and assess the situation.</li>
          <li>Call for help from nearby people or campus staff.</li>
          <li>Contact emergency services when necessary.</li>
          <li>Do not move someone with a suspected serious injury unless they are in immediate danger.</li>
          <li>Follow instructions from qualified medical personnel.</li>
        </ol>

        <h2>Important Emergency Contacts</h2>
        <div className={styles.cards}>
          <div>
            <h3>Ghana National Ambulance Service</h3>
            <a href="tel:112">112</a>
          </div>

          <div>
            <h3>GCTU University Clinic</h3>
            <p>Tesano Main Campus, Accra, Ghana</p>
            <a href="tel:0303940305">0303 940 305</a>
            <p>Ask the university switchboard for University Health Services.</p>
          </div>
        </div>

        <div className={styles.notice}>
          <h2>Remember</h2>
          <p>
            CampusCare provides information and access to healthcare
            services. It does not replace professional medical care
            or emergency services.
          </p>
        </div>
      </section>
    </main>
  );
}