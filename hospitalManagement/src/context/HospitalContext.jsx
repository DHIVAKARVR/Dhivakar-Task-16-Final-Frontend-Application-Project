import { createContext, useState, useEffect } from "react";
import useFetch from "../hooks/useFetch";

export const HospitalContext = createContext();

export const HospitalProvider = ({ children }) => {
  const [hospitalName] = useState("Aegis Premium Hospital");
  const initialPatients = useFetch("https://jsonplaceholder.typicode.com/users");
  const [patients, setPatients] = useState([]);

  const [doctors, setDoctors] = useState([
    {
      id: "doc1",
      name: "Dr. Alexander Bennett",
      specialty: "Cardiologist",
      experience: 15,
      rating: 4.9,
      status: "Available",
      email: "a.bennett@aegishospital.com",
      phone: "+1 (555) 109-2834",
      avatarBg: "hsl(199, 89%, 48%)"
    },
    {
      id: "doc2",
      name: "Dr. Sarah Jenkins",
      specialty: "Cardiologist",
      experience: 8,
      rating: 4.7,
      status: "In Surgery",
      email: "s.jenkins@aegishospital.com",
      phone: "+1 (555) 109-8821",
      avatarBg: "hsl(171, 77%, 40%)"
    },
    {
      id: "doc3",
      name: "Dr. Elena Rostova",
      specialty: "Neurologist",
      experience: 12,
      rating: 4.8,
      status: "Available",
      email: "e.rostova@aegishospital.com",
      phone: "+1 (555) 104-9988",
      avatarBg: "hsl(262, 83%, 58%)"
    },
    {
      id: "doc4",
      name: "Dr. Marcus Vance",
      specialty: "Neurologist",
      experience: 20,
      rating: 4.9,
      status: "Off Duty",
      email: "m.vance@aegishospital.com",
      phone: "+1 (555) 102-7711",
      avatarBg: "hsl(35, 92%, 50%)"
    },
    {
      id: "doc5",
      name: "Dr. Liam Gallagher",
      specialty: "Orthopedic",
      experience: 10,
      rating: 4.6,
      status: "Available",
      email: "l.gallagher@aegishospital.com",
      phone: "+1 (555) 105-4422",
      avatarBg: "hsl(150, 84%, 37%)"
    },
    {
      id: "doc6",
      name: "Dr. Chloe Patel",
      specialty: "Orthopedic",
      experience: 6,
      rating: 4.8,
      status: "Available",
      email: "c.patel@aegishospital.com",
      phone: "+1 (555) 106-5599",
      avatarBg: "hsl(350, 80%, 55%)"
    }
  ]);

  const [appointments, setAppointments] = useState([
    {
      id: "apt1",
      patientName: "Leanne Graham",
      doctorName: "Dr. Alexander Bennett",
      date: "2026-06-20",
      time: "09:30",
      reason: "Annual cardiovascular screening",
      status: "Scheduled"
    },
    {
      id: "apt2",
      patientName: "Ervin Howell",
      doctorName: "Dr. Elena Rostova",
      date: "2026-06-21",
      time: "14:15",
      reason: "Neuropathy checkup",
      status: "Scheduled"
    }
  ]);

  useEffect(() => {
    if (initialPatients && initialPatients.length > 0) {
      setPatients(
        initialPatients.map((user) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone || "+1 (555) 234-5678",
          age: Math.floor(Math.random() * 50) + 20,
          gender: ["Male", "Female"][Math.floor(Math.random() * 2)],
          bloodGroup: ["A+", "B+", "O+", "AB+", "O-", "A-"][
            Math.floor(Math.random() * 6)
          ]
        }))
      );
    }
  }, [initialPatients]);

  const addPatient = (patient) => {
    setPatients((prev) => [
      {
        id: Date.now(),
        ...patient
      },
      ...prev
    ]);
  };

  const deletePatient = (id) => {
    const patientToDelete = patients.find((p) => p.id === id);
    setPatients((prev) => prev.filter((p) => p.id !== id));
    if (patientToDelete) {
      setAppointments((prev) =>
        prev.filter((apt) => apt.patientName !== patientToDelete.name)
      );
    }
  };

  const bookAppointment = (appointment) => {
    setAppointments((prev) => [
      {
        id: Date.now().toString(),
        status: "Scheduled",
        ...appointment
      },
      ...prev
    ]);
  };

  const cancelAppointment = (id) => {
    setAppointments((prev) => prev.filter((apt) => apt.id !== id));
  };

  const updateDoctorStatus = (doctorId, status) => {
    setDoctors((prev) =>
      prev.map((d) => (d.id === doctorId ? { ...d, status } : d))
    );
  };

  return (
    <HospitalContext.Provider
      value={{
        hospitalName,
        patients,
        doctors,
        appointments,
        addPatient,
        deletePatient,
        bookAppointment,
        cancelAppointment,
        updateDoctorStatus
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
};