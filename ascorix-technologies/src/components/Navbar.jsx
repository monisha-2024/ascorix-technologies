
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  Menu,
  X,
  ArrowUpRight,
  Cpu
} from "lucide-react";

import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navClass = ({ isActive }) =>
    isActive ? "nav-active" : "";

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* LOGO */}
        <Link
          to="/"
          className="nav-logo"
          onClick={closeMenu}
        >
          <Cpu size={27} />

          <span>
            ASCORIX
            <small>TECHNOLOGIES</small>
          </span>
        </Link>

        {/* NAVIGATION LINKS */}
        <div
          id="main-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
        >

          <NavLink
            to="/"
            end
            className={navClass}
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={navClass}
            onClick={closeMenu}
          >
            About
          </NavLink>

          <NavLink
            to="/services"
            className={navClass}
            onClick={closeMenu}
          >
            Services
          </NavLink>

          <NavLink
            to="/technologies"
            className={navClass}
            onClick={closeMenu}
          >
            Technologies
          </NavLink>

          <NavLink
            to="/projects"
            className={navClass}
            onClick={closeMenu}
          >
            Projects
          </NavLink>

          <NavLink
            to="/contact"
            className="nav-contact"
            onClick={closeMenu}
          >
            Let's Talk
            <ArrowUpRight size={16} />
          </NavLink>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? (
            <X size={25} />
          ) : (
            <Menu size={25} />
          )}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
