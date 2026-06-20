import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useContext } from "react";
import { HospitalContext } from "../context/HospitalContext";

function Doctors() {
  const { doctors } = useContext(HospitalContext);
  const location = useLocation();
  const isBaseRoute =
    location.pathname === "/doctors" || location.pathname === "/doctors/";

  const cardioCount = doctors.filter(
    (d) => d.specialty === "Cardiologist"
  ).length;
  const neuroCount = doctors.filter(
    (d) => d.specialty === "Neurologist"
  ).length;
  const orthoCount = doctors.filter((d) => d.specialty === "Orthopedic").length;

  return (
    <div className="container" style={{ textAlign: "left" }}>
      <div className="page-header">
        <h1>Medical Specialties</h1>
        <p className="page-subtitle">
          Consult our world-class medical specialists across various departments.
        </p>
      </div>

      <div className="doctors-layout">
        <aside className="doctors-sidebar">
          <h3
            style={{
              fontSize: "1.1rem",
              marginBottom: "10px",
              color: "var(--text-secondary)"
            }}
          >
            Departments
          </h3>
          <nav className="dept-tabs">
            <NavLink to="cardio" className="dept-tab-link">
              <span>Cardiology</span>
              <span className="badge-count">{cardioCount}</span>
            </NavLink>
            <NavLink to="neuro" className="dept-tab-link">
              <span>Neurology</span>
              <span className="badge-count">{neuroCount}</span>
            </NavLink>
            <NavLink to="ortho" className="dept-tab-link">
              <span>Orthopedics</span>
              <span className="badge-count">{orthoCount}</span>
            </NavLink>
          </nav>

          <div
            className="card"
            style={{ marginTop: "20px", padding: "16px", fontSize: "0.85rem" }}
          >
            <h4 style={{ fontSize: "0.95rem" }}>📅 Working Hours</h4>
            <p style={{ marginTop: "6px" }}>Mon - Fri: 8:00 AM - 8:00 PM</p>
            <p>Sat - Sun: 9:00 AM - 5:00 PM</p>
            <div
              style={{
                borderTop: "1px solid var(--border-color)",
                marginTop: "12px",
                paddingTop: "12px"
              }}
            >
              <strong>Emergency Hotline:</strong>
              <p style={{ color: "var(--danger)", fontWeight: "700" }}>
                +1 (555) AEGIS-911
              </p>
            </div>
          </div>
        </aside>

        <main style={{ padding: 0 }}>
          {isBaseRoute ? (
            <div
              className="card"
              style={{ padding: "40px", textAlign: "center" }}
            >
              <span style={{ fontSize: "3.5rem" }}>🩺</span>
              <h2 style={{ marginTop: "15px" }}>
                Select a Specialty Department
              </h2>
              <p
                style={{
                  marginTop: "8px",
                  maxWidth: "450px",
                  marginInline: "auto"
                }}
              >
                Choose a medical department from the left sidebar to view
                practicing doctors, their status, and book consultation sessions.
              </p>
            </div>
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </div>
  );
}

export default Doctors;