import { useState, useRef, useContext } from "react";
import { HospitalContext } from "../context/HospitalContext";

function PatientForm() {
  const { addPatient } = useContext(HospitalContext);

  const nameRef = useRef();
  const emailRef = useRef();
  const phoneRef = useRef();
  const ageRef = useRef();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");
  const [bloodGroup, setBloodGroup] = useState("A+");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});
    setSuccess(false);

    const newErrors = {};

    if (name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters.";
      nameRef.current.focus();
    } else if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
      emailRef.current.focus();
    } else if (phone.trim().length < 10) {
      newErrors.phone = "Phone number must be at least 10 digits.";
      phoneRef.current.focus();
    } else if (!age || Number(age) < 1 || Number(age) > 120) {
      newErrors.age = "Please enter a valid age (1-120).";
      ageRef.current.focus();
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    addPatient({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      age: Number(age),
      gender,
      bloodGroup
    });

    setName("");
    setEmail("");
    setPhone("");
    setAge("");
    setGender("Male");
    setBloodGroup("A+");

    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="card">
      <h3 style={{ marginBottom: "20px" }}>Patient Registration</h3>

      <form onSubmit={handleSubmit} className="flex flex-col">
        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="patient-name">Full Name</label>
          <input
            id="patient-name"
            ref={nameRef}
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <p className="error-text">⚠️ {errors.name}</p>}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="patient-email">Email Address</label>
          <input
            id="patient-email"
            ref={emailRef}
            type="text"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className="error-text">⚠️ {errors.email}</p>}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="patient-phone">Phone Number</label>
          <input
            id="patient-phone"
            ref={phoneRef}
            type="tel"
            placeholder="+1 (555) 000-0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          {errors.phone && <p className="error-text">⚠️ {errors.phone}</p>}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "15px",
            marginBottom: "15px"
          }}
        >
          <div>
            <label htmlFor="patient-age">Age</label>
            <input
              id="patient-age"
              ref={ageRef}
              type="number"
              placeholder="30"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
            {errors.age && <p className="error-text">⚠️ {errors.age}</p>}
          </div>

          <div>
            <label htmlFor="patient-gender">Gender</label>
            <select
              id="patient-gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label htmlFor="patient-blood">Blood Group</label>
          <select
            id="patient-blood"
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
          >
            <option value="A+">A+</option>
            <option value="B+">B+</option>
            <option value="O+">O+</option>
            <option value="AB+">AB+</option>
            <option value="A-">A-</option>
            <option value="B-">B-</option>
            <option value="O-">O-</option>
            <option value="AB-">AB-</option>
          </select>
        </div>

        {success && (
          <p
            style={{
              color: "var(--success)",
              fontWeight: "600",
              fontSize: "0.9rem",
              marginBottom: "15px"
            }}
          >
            ✓ Patient registered successfully!
          </p>
        )}

        <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
          Register Patient
        </button>
      </form>
    </div>
  );
}

export default PatientForm;
