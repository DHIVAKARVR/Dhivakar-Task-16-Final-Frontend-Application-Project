import { useRef, useState } from "react";
import {
  AlertIcon,
  PhoneIcon,
  LocationIcon,
  EmailIcon
} from "../components/Icons";

function Contact() {
  const inputRef = useRef();
  const emailRef = useRef();
  const messageRef = useRef();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const submitForm = (e) => {
    e.preventDefault();
    setErrors({});
    setSuccess(false);

    const newErrors = {};

    if (name.trim().length < 3) {
      newErrors.name = "Minimum 3 characters required.";
      inputRef.current.focus();
    } else if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
      emailRef.current.focus();
    } else if (message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
      messageRef.current.focus();
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSuccess(true);
    setName("");
    setEmail("");
    setMessage("");

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <div className="container" style={{ textAlign: "left" }}>
      <div className="page-header">
        <h1>Contact & Support</h1>
        <p className="page-subtitle">
          Have an inquiry, feedback, or need administrative support? Reach out to our teams.
        </p>
      </div>

      <div className="contact-grid">
        <section className="contact-info-list">
          <div className="card contact-info-item">
            <div className="contact-item-icon" style={{ color: "var(--danger)", backgroundColor: "var(--danger-bg)" }}>
              <AlertIcon size={20} />
            </div>
            <div className="contact-item-details">
              <h3>Emergency Desk</h3>
              <p style={{ color: "var(--danger)", fontWeight: "700" }}>+1 (555) AEGIS-911</p>
              <p style={{ fontSize: "0.85rem" }}>Available 24 hours, 7 days a week.</p>
            </div>
          </div>

          <div className="card contact-info-item">
            <div className="contact-item-icon" style={{ color: "var(--primary-color)", backgroundColor: "rgba(2, 132, 199, 0.1)" }}>
              <PhoneIcon size={20} />
            </div>
            <div className="contact-item-details">
              <h3>General Inquiries</h3>
              <p style={{ fontWeight: "700" }}>+1 (555) 100-3300</p>
              <p style={{ fontSize: "0.85rem" }}>Appointment desk, records, and billing.</p>
            </div>
          </div>

          <div className="card contact-info-item">
            <div className="contact-item-icon" style={{ color: "var(--secondary-color)", backgroundColor: "rgba(13, 148, 136, 0.1)" }}>
              <LocationIcon size={20} />
            </div>
            <div className="contact-item-details">
              <h3>Hospital Address</h3>
              <p style={{ fontWeight: "600" }}>Aegis Medical Center</p>
              <p style={{ fontSize: "0.85rem" }}>
                742 Medical Center Parkway, Suite 100<br />
                Metro City, MC 90210
              </p>
            </div>
          </div>

          <div className="card contact-info-item">
            <div className="contact-item-icon" style={{ color: "var(--accent-color)", backgroundColor: "rgba(124, 58, 237, 0.1)" }}>
              <EmailIcon size={20} />
            </div>
            <div className="contact-item-details">
              <h3>Direct Email Support</h3>
              <p style={{ fontWeight: "700" }}>support@aegishospital.com</p>
              <p style={{ fontSize: "0.85rem" }}>Replies typically within 24-48 business hours.</p>
            </div>
          </div>
        </section>

        <section className="card">
          <h2 style={{ marginBottom: "20px" }}>Send Inquiry Message</h2>

          <form onSubmit={submitForm} className="flex flex-col">
            <div style={{ marginBottom: "15px" }}>
              <label htmlFor="contact-name">Full Name</label>
              <input
                id="contact-name"
                ref={inputRef}
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <p className="error-text">⚠️ {errors.name}</p>}
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                ref={emailRef}
                type="text"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <p className="error-text">⚠️ {errors.email}</p>}
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label htmlFor="contact-message">Your Inquiry Message</label>
              <textarea
                id="contact-message"
                ref={messageRef}
                rows="4"
                placeholder="Describe your request or medical inquiry..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                style={{ resize: "none" }}
              />
              {errors.message && <p className="error-text">⚠️ {errors.message}</p>}
            </div>

            {success && (
              <div
                style={{
                  backgroundColor: "var(--success-bg)",
                  color: "var(--success)",
                  padding: "12px",
                  borderRadius: "var(--radius-md)",
                  fontWeight: "600",
                  fontSize: "0.9rem",
                  marginBottom: "15px",
                  border: "1px solid var(--success)"
                }}
              >
                ✓ Inquiry submitted successfully! Our desk will contact you soon.
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
              Submit Message
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default Contact;