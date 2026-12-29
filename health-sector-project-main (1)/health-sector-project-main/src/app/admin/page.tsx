"use client";

import { useMemo, useState } from "react";
import styles from "./page.module.css";

type AppointmentStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

type Appointment = {
  id: string;
  student: string;
  studentId: string;
  service: string;
  date: string;
  time: string;
  status: AppointmentStatus;
};

const demoAppointments: Appointment[] = [
  { id: "APT-1048", student: "Ama Mensah", studentId: "STU-2024-018", service: "General consultation", date: "28 Dec 2026", time: "09:00 AM", status: "Confirmed" },
  { id: "APT-1047", student: "Kwame Asare", studentId: "STU-2023-112", service: "First-aid follow-up", date: "28 Dec 2026", time: "10:30 AM", status: "Pending" },
  { id: "APT-1046", student: "Esi Owusu", studentId: "STU-2024-076", service: "Wellness consultation", date: "28 Dec 2026", time: "11:15 AM", status: "Confirmed" },
  { id: "APT-1045", student: "Yaw Boateng", studentId: "STU-2022-041", service: "General consultation", date: "27 Dec 2026", time: "02:00 PM", status: "Completed" },
  { id: "APT-1044", student: "Abena Osei", studentId: "STU-2023-095", service: "Health referral", date: "27 Dec 2026", time: "03:30 PM", status: "Cancelled" },
];

const activities = [
  { initials: "AM", title: "New appointment request", detail: "Ama Mensah requested a general consultation.", time: "12 minutes ago" },
  { initials: "KO", title: "Appointment completed", detail: "Kwame Ofori's appointment was marked complete.", time: "48 minutes ago" },
  { initials: "ES", title: "Student profile updated", detail: "Esi Sarpong updated contact information.", time: "2 hours ago" },
];

const statusClass: Record<AppointmentStatus, string> = {
  Pending: styles.pending,
  Confirmed: styles.confirmed,
  Completed: styles.completed,
  Cancelled: styles.cancelled,
};

export default function AdminDashboardPage() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [appointments, setAppointments] = useState(demoAppointments);

  const filteredAppointments = useMemo(() => {
    return appointments.filter((appointment) => {
      const matchesFilter = filter === "All" || appointment.status === filter;
      const query = search.trim().toLowerCase();
      const matchesSearch =
        !query ||
        appointment.student.toLowerCase().includes(query) ||
        appointment.id.toLowerCase().includes(query) ||
        appointment.studentId.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [appointments, filter, search]);

  const updateStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((current) =>
      current.map((appointment) =>
        appointment.id === id ? { ...appointment, status } : appointment
      )
    );
  };

  const pendingCount = appointments.filter((item) => item.status === "Pending").length;
  const confirmedCount = appointments.filter((item) => item.status === "Confirmed").length;
  const completedCount = appointments.filter((item) => item.status === "Completed").length;

  return (
    <main className={styles.dashboard}>
      <aside className={styles.sidebar}>
        <a href="/" className={styles.brand}>Campus<span>Care</span></a>
        <p className={styles.sideLabel}>WORKSPACE</p>
        <nav className={styles.sideNav} aria-label="Admin navigation">
          <a className={styles.activeNav} href="#overview"><span>▦</span> Overview</a>
          <a href="#appointments"><span>▤</span> Appointments</a>
          <a href="#students"><span>♙</span> Students</a>
          <a href="#resources"><span>♡</span> Health resources</a>
          <a href="#reports"><span>▥</span> Reports</a>
        </nav>
        <div className={styles.sidebarBottom}>
          <div className={styles.adminAvatar}>AD</div>
          <div><strong>Admin User</strong><small>Demo administrator</small></div>
        </div>
      </aside>

      <section className={styles.mainArea}>
        <header className={styles.topbar}>
          <div>
            <p className={styles.breadcrumb}>Workspace / Overview</p>
            <h1>Admin dashboard</h1>
          </div>
          <div className={styles.topbarRight}>
            <span className={styles.demoTag}>DEMO DATA</span>
            <div className={styles.profile}><span className={styles.profileAvatar}>AD</span><span>Administrator</span></div>
          </div>
        </header>

        <div className={styles.content} id="overview">
          <section className={styles.welcome}>
            <div>
              <p className={styles.welcomeEyebrow}>CAMPUSCARE ADMINISTRATION</p>
              <h2>Good day, Admin</h2>
              <p>Here is a snapshot of student health service activity.</p>
            </div>
            <div className={styles.welcomeMark}>✚</div>
          </section>

          <section className={styles.stats} aria-label="Dashboard summary">
            <article className={styles.statCard}>
              <div className={styles.statIcon}>▤</div>
              <p>Total appointments</p>
              <strong>{appointments.length.toString().padStart(2, "0")}</strong>
              <small>Sample records in this view</small>
            </article>
            <article className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.amberIcon}`}>◷</div>
              <p>Pending requests</p>
              <strong>{pendingCount.toString().padStart(2, "0")}</strong>
              <small>Awaiting admin review</small>
            </article>
            <article className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.blueIcon}`}>✓</div>
              <p>Confirmed</p>
              <strong>{confirmedCount.toString().padStart(2, "0")}</strong>
              <small>Scheduled appointments</small>
            </article>
            <article className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.purpleIcon}`}>▣</div>
              <p>Completed</p>
              <strong>{completedCount.toString().padStart(2, "0")}</strong>
              <small>Marked as completed</small>
            </article>
          </section>

          <section className={styles.panel} id="appointments">
            <div className={styles.panelHeader}>
              <div><h2>Appointment management</h2><p>Review and update student appointment requests.</p></div>
              <span className={styles.recordCount}>{filteredAppointments.length} records</span>
            </div>
            <div className={styles.toolbar}>
              <label className={styles.searchBox}>
                <span>⌕</span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search student or appointment ID"
                  aria-label="Search appointments"
                />
              </label>
              <div className={styles.filters} aria-label="Filter appointments">
                {["All", "Pending", "Confirmed", "Completed", "Cancelled"].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setFilter(item)}
                    className={filter === item ? styles.selectedFilter : ""}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr><th>APPOINTMENT</th><th>STUDENT</th><th>SERVICE</th><th>DATE & TIME</th><th>STATUS</th><th>UPDATE</th></tr>
                </thead>
                <tbody>
                  {filteredAppointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td><strong>{appointment.id}</strong></td>
                      <td><span className={styles.studentName}>{appointment.student}</span><small className={styles.studentId}>{appointment.studentId}</small></td>
                      <td>{appointment.service}</td>
                      <td>{appointment.date}<small className={styles.studentId}>{appointment.time}</small></td>
                      <td><span className={`${styles.status} ${statusClass[appointment.status]}`}>{appointment.status}</span></td>
                      <td>
                        <select
                          aria-label={`Update ${appointment.id} status`}
                          value={appointment.status}
                          onChange={(event) => updateStatus(appointment.id, event.target.value as AppointmentStatus)}
                        >
                          <option>Pending</option><option>Confirmed</option><option>Completed</option><option>Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                  {filteredAppointments.length === 0 && (
                    <tr><td colSpan={6} className={styles.empty}>No appointments match your search.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <div className={styles.lowerGrid}>
            <section className={styles.panel} id="students">
              <div className={styles.panelHeader}><div><h2>Recent activity</h2><p>Latest sample updates across the portal.</p></div></div>
              <div className={styles.activityList}>
                {activities.map((activity) => (
                  <article className={styles.activity} key={activity.title}>
                    <span className={styles.activityAvatar}>{activity.initials}</span>
                    <div><strong>{activity.title}</strong><p>{activity.detail}</p><small>{activity.time}</small></div>
                  </article>
                ))}
              </div>
            </section>
            <section className={styles.panel} id="resources">
              <div className={styles.panelHeader}><div><h2>Admin quick links</h2><p>Jump to related CampusCare pages.</p></div></div>
              <div className={styles.quickLinks}>
                <a href="/appointments"><span>▤</span><div><strong>Student appointments</strong><small>View the student booking interface</small></div><b>→</b></a>
                <a href="/clinic"><span>✚</span><div><strong>Clinic information</strong><small>Review clinic information pages</small></div><b>→</b></a>
                <a href="/wellness"><span>♡</span><div><strong>Wellness resources</strong><small>View student health resources</small></div><b>→</b></a>
                <a href="/emergency"><span>!</span><div><strong>Emergency information</strong><small>Review emergency guidance page</small></div><b>→</b></a>
              </div>
            </section>
          </div>

          <footer className={styles.footer}>CampusCare · Admin interface preview · Sample data only</footer>
        </div>
      </section>
    </main>
  );
}
