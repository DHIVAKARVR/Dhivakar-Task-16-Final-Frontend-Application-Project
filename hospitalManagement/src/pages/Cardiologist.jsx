import { useContext, useState } from "react";
import { HospitalContext } from "../context/HospitalContext";
import DoctorCard from "../components/DoctorCard";

function Cardiologist() {
  const { doctors, updateDoctorStatus } = useContext(HospitalContext);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDoctors = doctors
    .filter((d) => d.specialty === "Cardiologist")
    .filter((d) => d.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
          gap: "20px",
          flexWrap: "wrap"
        }}
      >
        <h2 style={{ fontSize: "1.35rem" }}>Cardiology Specialists</h2>

        <div className="search-bar" style={{ margin: 0, minWidth: "260px" }}>
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search cardiologists..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredDoctors.length === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: "30px" }}>
          <p>No cardiology specialists found matching your search.</p>
        </div>
      ) : (
        <div className="grid grid-2">
          {filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <DoctorCard doctor={doc} />

              <div
                className="card"
                style={{
                  padding: "10px 16px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderRadius: "var(--radius-md)"
                }}
              >
                <span
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: "600",
                    color: "var(--text-secondary)"
                  }}
                >
                  Set Staff Status:
                </span>
                <select
                  value={doc.status}
                  onChange={(e) => updateDoctorStatus(doc.id, e.target.value)}
                  style={{
                    width: "auto",
                    padding: "4px 8px",
                    fontSize: "0.85rem",
                    height: "auto"
                  }}
                >
                  <option value="Available">Available</option>
                  <option value="In Surgery">In Surgery</option>
                  <option value="Off Duty">Off Duty</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cardiologist;