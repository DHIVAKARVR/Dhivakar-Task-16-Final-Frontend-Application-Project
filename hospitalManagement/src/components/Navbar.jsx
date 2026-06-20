import { NavLink } from "react-router-dom";
import { ActivityIcon } from "./Icons";

function Navbar() {
  return (
    <header className="navbar-header">
      <NavLink to="/" className="brand">
        <div className="brand-icon">
          <ActivityIcon size={20} />
        </div>
        <span className="brand-name">Aegis Premium Hospital</span>
      </NavLink>
      <nav className="nav-links">
        <NavLink to="/" className="nav-link">
          Dashboard
        </NavLink>
        <NavLink to="/about" className="nav-link">
          About
        </NavLink>
        <NavLink to="/doctors" className="nav-link">
          Doctors
        </NavLink>
        <NavLink to="/patients" className="nav-link">
          Patients
        </NavLink>
        <NavLink to="/contact" className="nav-link">
          Contact
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;