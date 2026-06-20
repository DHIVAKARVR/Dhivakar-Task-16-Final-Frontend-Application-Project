import { useContext } from "react";
import { HospitalContext } from "../context/HospitalContext";
import {
  ActivityIcon,
  DoctorsIcon,
  HospitalIcon,
  AlertIcon
} from "../components/Icons";

function About() {
  const { hospitalName } = useContext(HospitalContext);

  return (
    <div className="container" style={{ textAlign: "left" }}>
      <div className="page-header">
        <h1>About Our Institution</h1>
        <p className="page-subtitle">
          Leading the way in medical excellence, patient-centric care, and healthcare innovation.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "40px", alignItems: "start" }}>
        <section className="flex flex-col" style={{ gap: "24px" }}>
          <div className="card" style={{ padding: "30px" }}>
            <h2 style={{ marginBottom: "15px", color: "var(--primary-color)" }}>Our Mission & Legacy</h2>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.7", marginBottom: "15px" }}>
              Founded with a vision to provide world-class healthcare, <strong>{hospitalName}</strong> has been at the forefront of medical service for over two decades. We integrate advanced clinical technology with deep human compassion to deliver care that heals.
            </p>
            <p style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
              Our dedicated staff of board-certified specialists, registered nurses, and administrative personnel work around the clock to offer comprehensive treatments across various specialties. We believe in preventative medicine, active patient education, and continuous medical research.
            </p>
          </div>

          <h2>Key Medical Services</h2>
          <div className="grid grid-2">
            <div className="card service-card">
              <div className="service-icon" style={{ color: "var(--danger)", backgroundColor: "var(--danger-bg)" }}>
                <ActivityIcon size={20} />
              </div>
              <h3>Cardiovascular Care</h3>
              <p style={{ fontSize: "0.875rem" }}>
                Full-spectrum heart care including preventative screening, advanced diagnostics, and complex therapeutic treatments.
              </p>
            </div>

            <div className="card service-card">
              <div className="service-icon" style={{ color: "var(--accent-color)", backgroundColor: "rgba(124, 58, 237, 0.1)" }}>
                <DoctorsIcon size={20} />
              </div>
              <h3>Advanced Neurology</h3>
              <p style={{ fontSize: "0.875rem" }}>
                Specialized evaluation and neurotherapy for brain, spinal, and central nervous system disorders.
              </p>
            </div>

            <div className="card service-card">
              <div className="service-icon" style={{ color: "var(--secondary-color)", backgroundColor: "rgba(13, 148, 136, 0.1)" }}>
                <HospitalIcon size={20} />
              </div>
              <h3>Orthopedic Clinic</h3>
              <p style={{ fontSize: "0.875rem" }}>
                Comprehensive surgical and non-surgical care for joint replacements, sports injuries, and musculoskeletal skeletal conditions.
              </p>
            </div>

            <div className="card service-card">
              <div className="service-icon" style={{ color: "var(--warning)", backgroundColor: "var(--warning-bg)" }}>
                <AlertIcon size={20} />
              </div>
              <h3>24/7 Trauma Unit</h3>
              <p style={{ fontSize: "0.875rem" }}>
                Immediate emergency response, critical care unit, and trauma surgery staffing available around the clock.
              </p>
            </div>
          </div>
        </section>

        <section className="flex flex-col" style={{ gap: "24px" }}>
          <div className="card" style={{ background: "linear-gradient(135deg, rgba(13, 148, 136, 0.05) 0%, rgba(2, 132, 199, 0.05) 100%)" }}>
            <h3 style={{ marginBottom: "15px" }}>Core Values</h3>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <li>
                <strong>Compassion First:</strong> Treating patients and families with respect, empathy, and dignity.
              </li>
              <li>
                <strong>Clinical Excellence:</strong> Adhering to the highest standards of safety and medical quality.
              </li>
              <li>
                <strong>Innovative research:</strong> Advancing diagnostic accuracy and adopting modern therapeutics.
              </li>
              <li>
                <strong>Accountability:</strong> Transparent administration and responsive communication protocols.
              </li>
            </ul>
          </div>

          <div className="about-stats">
            <div className="about-stat-item">
              <div className="about-stat-number">250+</div>
              <div className="about-stat-label">Beds Capacity</div>
            </div>
            <div className="about-stat-item">
              <div className="about-stat-number">40+</div>
              <div className="about-stat-label">Specialists</div>
            </div>
            <div className="about-stat-item">
              <div className="about-stat-number">15k+</div>
              <div className="about-stat-label">Patients Served</div>
            </div>
            <div className="about-stat-item">
              <div className="about-stat-number">99.2%</div>
              <div className="about-stat-label">Satisfaction Rate</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;