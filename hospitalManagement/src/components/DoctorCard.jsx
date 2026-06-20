import { useState, useContext } from "react";
import { HospitalContext } from "../context/HospitalContext";
import { StarIcon, PhoneIcon, EmailIcon, ClockIcon } from "./Icons";

function DoctorCard({ doctor }) {
  const { patients, bookAppointment } = useContext(HospitalContext);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [customPatientName, setCustomPatientName] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Available":
        return "badge-success";
      case "In Surgery":
        return "badge-warning";
      case "Off Duty":
        return "badge-danger";
      default:
        return "badge-primary";
    }
  };

  const handleBook = (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    const finalPatientName =
      selectedPatient === "custom" || !selectedPatient
        ? customPatientName.trim()
        : selectedPatient;

    if (!finalPatientName) {
      setError("Please select or enter a patient name");
      return;
    }

    if (!bookingDate) {
      setError("Please select a date");
      return;
    }

    if (!bookingTime) {
      setError("Please select a time slot");
      return;
    }

    if (!reason.trim()) {
      setError("Please state the reason for appointment");
      return;
    }

    bookAppointment({
      patientName: finalPatientName,
      doctorName: doctor.name,
      date: bookingDate,
      time: bookingTime,
      reason: reason.trim()
    });

    setSuccessMsg("Appointment booked successfully!");

    setSelectedPatient("");
    setCustomPatientName("");
    setBookingDate("");
    setBookingTime("");
    setReason("");

    setTimeout(() => {
      setShowBooking(false);
      setSuccessMsg("");
    }, 1500);
  };

  const doctorInitials = doctor.name
    .split(" ")
    .filter((n) => n !== "Dr.")
    .map((n) => n[0])
    .join("");

  return (
    <div className="card">
      <div className="doctor-profile">
        <div
          className="doctor-avatar"
          style={{
            backgroundColor: doctor.avatarBg || "var(--primary-color)"
          }}
        >
          {doctorInitials}
        </div>
        <div className="doctor-info" style={{ textAlign: "left" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <h3 style={{ fontSize: "1.1rem" }}>{doctor.name}</h3>
            <span
              style={{
                fontSize: "0.75rem",
                color: "var(--success)",
                backgroundColor: "var(--success-bg)",
                padding: "2px 6px",
                borderRadius: "var(--radius-sm)",
                fontWeight: "700"
              }}
            >
              Certified
            </span>
          </div>
          <p
            style={{
              color: "var(--primary-color)",
              fontWeight: "600",
              fontSize: "0.9rem"
            }}
          >
            {doctor.specialty}
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginTop: "4px"
            }}
          >
            <span className={`badge ${getStatusBadgeClass(doctor.status)}`}>
              {doctor.status}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <StarIcon size={14} />
              <span
                style={{
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  color: "var(--text-primary)"
                }}
              >
                {doctor.rating}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="doctor-meta">
        <div className="meta-item">
          <ClockIcon size={14} style={{ color: "var(--text-light)" }} />
          <span>{doctor.experience} Yrs Exp</span>
        </div>
        <div className="meta-item">
          <PhoneIcon size={14} style={{ color: "var(--text-light)" }} />
          <span>{doctor.phone}</span>
        </div>
        <div
          className="meta-item"
          style={{ gridColumn: "span 2", fontSize: "0.8rem" }}
        >
          <EmailIcon size={14} style={{ color: "var(--text-light)" }} />
          <span>{doctor.email}</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <button
          className="btn btn-primary"
          style={{ flex: 1 }}
          disabled={doctor.status === "Off Duty"}
          onClick={() => setShowBooking(!showBooking)}
        >
          {showBooking ? "Cancel Booking" : "Book Appointment"}
        </button>
      </div>

      {showBooking && (
        <form onSubmit={handleBook} className="booking-form-container">
          <h4
            style={{
              marginBottom: "12px",
              textAlign: "left",
              fontSize: "1rem"
            }}
          >
            Schedule Appointment
          </h4>

          <div style={{ marginBottom: "10px" }}>
            <label>Select Patient</label>
            <select
              value={selectedPatient}
              onChange={(e) => setSelectedPatient(e.target.value)}
              style={{ marginBottom: "8px" }}
            >
              <option value="">-- Choose Patient --</option>
              {patients.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} ({p.bloodGroup})
                </option>
              ))}
              <option value="custom">+ New/Unlisted Patient</option>
            </select>

            {(selectedPatient === "custom" || patients.length === 0) && (
              <input
                type="text"
                placeholder="Enter Patient Name"
                value={customPatientName}
                onChange={(e) => setCustomPatientName(e.target.value)}
                style={{ marginTop: "4px" }}
              />
            )}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px",
              marginBottom: "10px"
            }}
          >
            <div>
              <label>Date</label>
              <input
                type="date"
                value={bookingDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setBookingDate(e.target.value)}
              />
            </div>
            <div>
              <label>Time</label>
              <input
                type="time"
                value={bookingTime}
                onChange={(e) => setBookingTime(e.target.value)}
              />
            </div>
          </div>

          <div style={{ marginBottom: "12px" }}>
            <label>Reason for Visit</label>
            <textarea
              rows="2"
              placeholder="e.g., Consult, routine screening..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              style={{ resize: "none" }}
            />
          </div>

          {error && (
            <p className="error-text" style={{ marginBottom: "10px" }}>
              ⚠️ {error}
            </p>
          )}
          {successMsg && (
            <p
              style={{
                color: "var(--success)",
                fontSize: "0.85rem",
                marginBottom: "10px",
                textAlign: "left"
              }}
            >
              ✓ {successMsg}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-secondary"
            style={{ width: "100%" }}
          >
            Confirm Appointment
          </button>
        </form>
      )}
    </div>
  );
}

export default DoctorCard;
