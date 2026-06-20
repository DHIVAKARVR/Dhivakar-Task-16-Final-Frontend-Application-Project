import { useContext, useState } from "react";
import { HospitalContext } from "../context/HospitalContext";
import PatientForm from "../components/PatientForm";
import { SearchIcon, DeleteIcon } from "../components/Icons";

function Patients() {
  const { patients, deletePatient, appointments } = useContext(HospitalContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectPatient = (patient) => {
    setSelectedPatient(patient);
  };

  const handleDelete = (id, e) => {
    deletePatient(id);
    if (selectedPatient && selectedPatient.id === id) {
      setSelectedPatient(null);
    }
  };

  const getPatientInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <div className="container" style={{ textAlign: "left" }}>
      <div className="page-header">
        <h1>Patient Directory</h1>
        <p className="page-subtitle">
          Manage clinical patient records, contact files, and view medical profiles.
        </p>
      </div>

      <div className="patient-split">
        <div>
          <PatientForm />

          {selectedPatient && (
            <div
              className="card"
              style={{ marginTop: "20px", position: "relative", borderLeft: "4px solid var(--primary-color)" }}
            >
              <button
                onClick={() => setSelectedPatient(null)}
                style={{
                  position: "absolute",
                  right: "15px",
                  top: "15px",
                  background: "transparent",
                  border: "none",
                  fontSize: "1.2rem",
                  cursor: "pointer",
                  color: "var(--text-light)"
                }}
              >
                ✕
              </button>
              
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <div style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(2, 132, 199, 0.1)",
                  color: "var(--primary-color)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.1rem",
                  fontWeight: "700"
                }}>
                  {getPatientInitials(selectedPatient.name)}
                </div>
                <div>
                  <h3 style={{ fontSize: "1.15rem", margin: 0 }}>
                    {selectedPatient.name}
                  </h3>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-light)" }}>
                    Patient ID: #{selectedPatient.id.toString().substring(0, 8)}
                  </span>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px"
                }}
              >
                <p>
                  <strong>Age / Gender:</strong> {selectedPatient.age} yrs /{" "}
                  {selectedPatient.gender}
                </p>
                <p>
                  <strong>Blood Group:</strong>{" "}
                  <span className="badge badge-primary">
                    {selectedPatient.bloodGroup}
                  </span>
                </p>
                <p>
                  <strong>Email:</strong> {selectedPatient.email}
                </p>
                <p>
                  <strong>Phone:</strong> {selectedPatient.phone}
                </p>

                <div
                  style={{
                    borderTop: "1px dashed var(--border-color)",
                    marginTop: "10px",
                    paddingTop: "10px"
                  }}
                >
                  <strong>Upcoming Visits:</strong>
                  {appointments.filter(
                    (a) => a.patientName === selectedPatient.name
                  ).length === 0 ? (
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--text-light)",
                        marginTop: "4px"
                      }}
                    >
                      No active appointments booked.
                    </p>
                  ) : (
                    <ul
                      style={{
                        fontSize: "0.85rem",
                        listStyleType: "none",
                        marginTop: "6px",
                        padding: 0
                      }}
                    >
                      {appointments
                        .filter((a) => a.patientName === selectedPatient.name)
                        .map((a) => (
                          <li
                            key={a.id}
                            style={{
                              padding: "8px 10px",
                              backgroundColor: "var(--bg-base)",
                              borderRadius: "var(--radius-sm)",
                              marginBottom: "6px",
                              borderLeft: "2px solid var(--primary-color)"
                            }}
                          >
                            📅 {a.date} at {a.time} with {a.doctorName}
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col" style={{ gap: "15px" }}>
          <div className="search-bar" style={{ margin: 0 }}>
            <span className="search-icon"><SearchIcon size={16} /></span>
            <input
              type="text"
              className="search-input"
              placeholder="Search patients by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="patient-table-container">
            {filteredPatients.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <span style={{ fontSize: "2.5rem" }}>👥</span>
                <h3
                  style={{
                    marginTop: "12px",
                    color: "var(--text-secondary)"
                  }}
                >
                  No Patients Found
                </h3>
                <p>Try refining your search or register a new record.</p>
              </div>
            ) : (
              <table className="patient-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Age/Gender</th>
                    <th>Blood</th>
                    <th>Contact Info</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPatients.map((patient) => (
                    <tr
                      key={patient.id}
                      onClick={() => handleSelectPatient(patient)}
                      style={{ cursor: "pointer" }}
                    >
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <div style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "50%",
                            backgroundColor: "rgba(2, 132, 199, 0.08)",
                            color: "var(--primary-color)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "0.85rem",
                            fontWeight: "700",
                            flexShrink: 0
                          }}>
                            {getPatientInitials(patient.name)}
                          </div>
                          <div>
                            <strong style={{ display: "block", color: "var(--text-primary)" }}>
                              {patient.name}
                            </strong>
                            <span
                              style={{
                                fontSize: "0.75rem",
                                color: "var(--text-light)"
                              }}
                            >
                              ID: {patient.id.toString().substring(0, 8)}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>
                        {patient.age} / {patient.gender}
                      </td>
                      <td>
                        <span className="badge badge-primary">
                          {patient.bloodGroup}
                        </span>
                      </td>
                      <td>
                        <span style={{ display: "block", fontSize: "0.85rem" }}>
                          {patient.email}
                        </span>
                        <span
                          style={{
                            fontSize: "0.8rem",
                            color: "var(--text-light)"
                          }}
                        >
                          {patient.phone}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-danger"
                          style={{ padding: "6px 10px", fontSize: "0.8rem" }}
                          onClick={(e) => handleDelete(patient.id, e)}
                        >
                          <DeleteIcon size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Patients;
