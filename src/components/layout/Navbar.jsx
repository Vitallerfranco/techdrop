// src/components/layout/Navbar.jsx
import { NavLink } from "react-router-dom";
import CartWidget from "../cart/CartWidget";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-logo">
        ⚡ TechDrop
      </NavLink>
      <div className="navbar-links">
        <NavLink to="/categoria/smartphones" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Smartphones
        </NavLink>
        <NavLink to="/categoria/audio" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Audio
        </NavLink>
        <NavLink to="/categoria/gadgets" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Gadgets
        </NavLink>
      </div>
      <CartWidget />
    </nav>
  );
}

export default Navbar;
