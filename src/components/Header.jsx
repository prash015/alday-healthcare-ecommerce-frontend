import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navbarClasses = `navbar navbar-expand-lg fixed-top transition-all duration-300 ${
    isScrolled ? "bg-white shadow-sm py-2" : "bg-transparent py-4"
  }`;

  const linkColor = isScrolled ? "text-dark" : "text-white";
  const logoColor = isScrolled ? "text-dark" : "text-white";

  return (
    <nav className={navbarClasses}>
      <div className="container">

        {/* Brand Logo */}
        <Link className={`navbar-brand fw-bold fs-3 ${logoColor}`} to="/">
          ALDAY<span className="fw-light text-secondary">HEALTH</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">

            {/* Home */}
            <li className="nav-item">
              <Link className={`nav-link fw-semibold mx-2 ${linkColor}`} to="/">
                Home
              </Link>
            </li>

            {/* Services (scroll section on Home) */}
            <li className="nav-item">
              <a
                className={`nav-link fw-semibold mx-2 ${linkColor}`}
                href="#services"
              >
                Services
              </a>
            </li>

            {/* Doctors (scroll section on Home) */}
            <li className="nav-item">
              <a
                className={`nav-link fw-semibold mx-2 ${linkColor}`}
                href="#doctors"
              >
                Doctors
              </a>
            </li>

            {/* About (NEW PAGE) */}
            <li className="nav-item">
              <Link
                className={`nav-link fw-semibold mx-2 ${linkColor}`}
                to="/about"
              >
                About
              </Link>
            </li>

            {/* Contact (scroll section on Home) */}
            <li className="nav-item">
              <a
                className={`nav-link fw-semibold mx-2 ${linkColor}`}
                href="#contact"
              >
                Contact
              </a>
            </li>
          </ul>

          {/* Icons */}
          <div className={`d-flex align-items-center fs-5 ${linkColor}`}>
            <i className="bi bi-search mx-3 cursor-pointer"></i>
            <i className="bi bi-person mx-3 cursor-pointer"></i>
            <div className="position-relative mx-3 cursor-pointer">
              <i className="bi bi-cart3"></i>
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark"
                style={{ fontSize: "10px" }}
              >
                0
              </span>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Header;
