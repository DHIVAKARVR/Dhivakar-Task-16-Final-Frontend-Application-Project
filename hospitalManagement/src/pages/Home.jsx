import { useContext } from "react";
import { Link } from "react-router-dom";
import { HospitalContext } from "../context/HospitalContext";
import {
  PatientsIcon,
  DoctorsIcon,
  CalendarIcon,
  HospitalIcon,
  PlusIcon,
  ArrowRightIcon,
  EmailIcon
} from "../components/Icons";

function Home() {
  const { hospitalName, patients, doctors, appointments, cancelAppointment } =
    useContext(HospitalContext);

  const parseDate = (dateStr) => {
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
      ];
      const monthIndex = parseInt(parts[1], 10) - 1;
      return {
        day: parts[2],
        month: months[monthIndex] || "DATE"
      };
    }
    return { day: dateStr, month: "APT" };
  };

  return (
    <div className="container" style={{ textAlign: "left" }}>
      <section
        style={{
          background: "linear-gradient(135deg, rgba(2, 132, 199, 0.08) 0%, rgba(124, 58, 237, 0.08) 100%)",
          border: "1px solid var(--border-color)",
          borderRadius: "var(--radius-lg)",
          padding: "40px 50px",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div style={{ position: "relative", zIndex: 2 }}>
          <span
            className="badge badge-primary"
            style={{ marginBottom: "12px", textTransform: "uppercase", letterSpacing: "0.05em" }}
          >
            Hospital Management System
          </span>
          <h1 style={{ marginBottom: "12px", fontSize: "2.5rem" }}>
            Welcome to {hospitalName}
          </h1>
          <p style={{ maxWidth: "650px", fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: "1.6" }}>
            Providing state-of-the-art medical services. Manage specialists,
            register patient check-ins, and schedule appointments instantly.
          </p>
        </div>
        
        <div
          style={{
            position: "absolute",
            right: "-20px",
            bottom: "-20px",
            opacity: 0.1,
            color: "var(--primary-color)",
            pointerEvents: "none"
          }}
        >
          <HospitalIcon size={240} />
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="card stat-card" style={{ "--accent-gradient": "var(--primary-color)" }}>
          <div className="stat-header">
            <span>Total Patients</span>
            <div
              style={{
                backgroundColor: "rgba(2, 132, 199, 0.1)",
                color: "var(--primary-color)",
                padding: "8px",
                borderRadius: "var(--radius-sm)",
                display: "flex"
              }}
            >
              <PatientsIcon size={18} />
            </div>
          </div>
          <div className="stat-value">{patients.length}</div>
          <div className="stat-desc">Active in records registry</div>
        </div>

        <div className="card stat-card" style={{ "--accent-gradient": "var(--secondary-color)" }}>
          <div className="stat-header">
            <span>Active Specialists</span>
            <div
              style={{
                backgroundColor: "rgba(13, 148, 136, 0.1)",
                color: "var(--secondary-color)",
                padding: "8px",
                borderRadius: "var(--radius-sm)",
                display: "flex"
              }}
            >
              <DoctorsIcon size={18} />
            </div>
          </div>
          <div className="stat-value">{doctors.length}</div>
          <div className="stat-desc">Cardio, Neuro & Ortho</div>
        </div>

        <div className="card stat-card" style={{ "--accent-gradient": "var(--accent-color)" }}>
          <div className="stat-header">
            <span>Scheduled Visits</span>
            <div
              style={{
                backgroundColor: "rgba(124, 58, 237, 0.1)",
                color: "var(--accent-color)",
                padding: "8px",
                borderRadius: "var(--radius-sm)",
                display: "flex"
              }}
            >
              <CalendarIcon size={18} />
            </div>
          </div>
          <div className="stat-value">{appointments.length}</div>
          <div className="stat-desc">Booked visits in queue</div>
        </div>

        <div className="card stat-card" style={{ "--accent-gradient": "var(--success)" }}>
          <div className="stat-header">
            <span>ICU Availability</span>
            <div
              style={{
                backgroundColor: "rgba(5, 150, 105, 0.1)",
                color: "var(--success)",
                padding: "8px",
                borderRadius: "var(--radius-sm)",
                display: "flex"
              }}
            >
              <HospitalIcon size={18} />
            </div>
          </div>
          <div className="stat-value">84%</div>
          <div className="stat-desc">Operational capacity</div>
        </div>
      </section>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1.8fr",
          gap: "30px"
        }}
      >
        <div className="flex flex-col" style={{ gap: "25px" }}>
          <div>
            <h2 style={{ marginBottom: "15px" }}>Quick Operations</h2>
            <div className="flex flex-col" style={{ gap: "12px" }}>
              <Link to="/patients" className="quick-action-btn">
                <div
                  className="action-icon"
                  style={{ backgroundColor: "rgba(2, 132, 199, 0.1)", color: "var(--primary-color)" }}
                >
                  <PlusIcon size={18} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px", width: "100%" }}>
                  <div className="flex flex-between" style={{ width: "100%" }}>
                    <strong style={{ fontSize: "0.95rem" }}>Register Patient</strong>
                    <ArrowRightIcon size={14} style={{ opacity: 0.6 }} />
                  </div>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                    Add patient records, details, age & blood group.
                  </span>
                </div>
              </Link>

              <Link to="/doctors" className="quick-action-btn">
                <div
                  className="action-icon"
                  style={{ backgroundColor: "rgba(13, 148, 136, 0.1)", color: "var(--secondary-color)" }}
                >
                  <DoctorsIcon size={18} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px", width: "100%" }}>
                  <div className="flex flex-between" style={{ width: "100%" }}>
                    <strong style={{ fontSize: "0.95rem" }}>Consult Specialists</strong>
                    <ArrowRightIcon size={14} style={{ opacity: 0.6 }} />
                  </div>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                    View scheduled doctors and book time slots.
                  </span>
                </div>
              </Link>

              <Link to="/contact" className="quick-action-btn">
                <div
                  className="action-icon"
                  style={{ backgroundColor: "rgba(124, 58, 237, 0.1)", color: "var(--accent-color)" }}
                >
                  <EmailIcon size={18} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px", width: "100%" }}>
                  <div className="flex flex-between" style={{ width: "100%" }}>
                    <strong style={{ fontSize: "0.95rem" }}>Inquire / Feedback</strong>
                    <ArrowRightIcon size={14} style={{ opacity: 0.6 }} />
                  </div>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                    Submit help requests and view hotline desks.
                  </span>
                </div>
              </Link>
            </div>
          </div>

          <div>
            <h2 style={{ marginBottom: "15px" }}>Clinical Ward Status</h2>
            <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "15px" }}>
              <div>
                <div className="flex flex-between" style={{ fontSize: "0.85rem", marginBottom: "6px" }}>
                  <strong>Intensive Care Unit (ICU)</strong>
                  <span style={{ color: "var(--primary-color)", fontWeight: "600" }}>12 / 15 Beds (80%)</span>
                </div>
                <div style={{ height: "6px", backgroundColor: "var(--border-color)", borderRadius: "var(--radius-full)", overflow: "hidden" }}>
                  <div style={{ width: "80%", height: "100%", backgroundColor: "var(--primary-color)", borderRadius: "var(--radius-full)" }} />
                </div>
              </div>

              <div>
                <div className="flex flex-between" style={{ fontSize: "0.85rem", marginBottom: "6px" }}>
                  <strong>Emergency Ward</strong>
                  <span style={{ color: "var(--warning)", fontWeight: "600" }}>8 / 10 Beds (80%)</span>
                </div>
                <div style={{ height: "6px", backgroundColor: "var(--border-color)", borderRadius: "var(--radius-full)", overflow: "hidden" }}>
                  <div style={{ width: "80%", height: "100%", backgroundColor: "var(--warning)", borderRadius: "var(--radius-full)" }} />
                </div>
              </div>

              <div>
                <div className="flex flex-between" style={{ fontSize: "0.85rem", marginBottom: "6px" }}>
                  <strong>General Medicine Ward</strong>
                  <span style={{ color: "var(--secondary-color)", fontWeight: "600" }}>85 / 100 Beds (85%)</span>
                </div>
                <div style={{ height: "6px", backgroundColor: "var(--border-color)", borderRadius: "var(--radius-full)", overflow: "hidden" }}>
                  <div style={{ width: "85%", height: "100%", backgroundColor: "var(--secondary-color)", borderRadius: "var(--radius-full)" }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="flex flex-col" style={{ gap: "15px" }}>
          <div className="flex flex-between">
            <h2>Appointments Schedule</h2>
            <span className="badge badge-primary">{appointments.length} Active Visits</span>
          </div>

          <div className="card" style={{ padding: "24px" }}>
            {appointments.length === 0 ? (
              <div style={{ textAlign: "center", padding: "50px 0" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    backgroundColor: "var(--bg-base)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text-light)",
                    marginBottom: "15px"
                  }}
                >
                  <CalendarIcon size={30} />
                </div>
                <h3 style={{ color: "var(--text-secondary)", marginBottom: "6px" }}>
                  No Appointments Scheduled
                </h3>
                <p style={{ maxWidth: "320px", margin: "0 auto 20px" }}>
                  Specialists are currently open for clinical patient consultations.
                </p>
                <Link
                  to="/doctors"
                  className="btn btn-primary"
                  style={{ display: "inline-flex" }}
                >
                  Book Appointment Slot
                </Link>
              </div>
            ) : (
              <div className="appointment-list">
                {appointments.map((apt) => {
                  const { day, month } = parseDate(apt.date);
                  const doc = doctors.find((d) => d.name === apt.doctorName);
                  const specialty = doc ? doc.specialty : "Specialist";
                  return (
                    <div className="appointment-item" key={apt.id}>
                      <div className="appointment-info">
                        <div className="appointment-date-badge">
                          <h3>{day}</h3>
                          <span>{month}</span>
                        </div>
                        <div className="appointment-meta">
                          <h4 style={{ fontSize: "1rem" }}>{apt.patientName}</h4>
                          <p style={{ fontSize: "0.85rem", color: "var(--primary-color)", fontWeight: "600" }}>
                            Consulting: {apt.doctorName}
                          </p>
                          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                            Department: {specialty} | Time: <strong>{apt.time}</strong>
                          </p>
                          <p style={{ fontSize: "0.8rem", color: "var(--text-light)" }}>
                            Reason: {apt.reason}
                          </p>
                        </div>
                      </div>
                      <div className="appointment-actions">
                        <button
                          className="btn btn-danger"
                          style={{ padding: "6px 12px", fontSize: "0.85rem" }}
                          onClick={() => cancelAppointment(apt.id)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;