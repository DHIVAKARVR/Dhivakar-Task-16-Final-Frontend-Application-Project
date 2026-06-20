import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Doctors from "./pages/Doctors";
import Patients from "./pages/Patients";
import Contact from "./pages/Contact";

import Cardiologist from "./pages/Cardiologist";
import Neurologist from "./pages/Neurologist";
import Orthopedic from "./pages/Orthopedic";

import { HospitalProvider } from "./context/HospitalContext";

function App() {
  return (
    <HospitalProvider>
      <BrowserRouter>

        <Navbar />

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/patients" element={<Patients />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/doctors" element={<Doctors />}>

            <Route path="cardio" element={<Cardiologist />} />

            <Route path="neuro" element={<Neurologist />} />

            <Route path="ortho" element={<Orthopedic />} />

          </Route>

        </Routes>

      </BrowserRouter>
    </HospitalProvider>
  );
}

export default App;