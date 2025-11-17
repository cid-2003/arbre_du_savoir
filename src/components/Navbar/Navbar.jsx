import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import logoImg from "../../images/logo.png";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoCloseOutline } from "react-icons/io5";

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const handleNavbar = () => setToggleMenu(!toggleMenu);

  // Fermer le menu mobile lors du changement de route
  useEffect(() => {
    setToggleMenu(false);
  }, [location]);

  // Détecter le scroll pour effet navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Empêcher le scroll du body quand le menu mobile est ouvert
  useEffect(() => {
    if (toggleMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [toggleMenu]);

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`} id="navbar">
      <div className="container navbar-content flex">
        <div className="brand-and-toggler flex flex-sb">
          <Link
            to="/"
            className="navbar-brand flex"
            aria-label="Retour à l'accueil"
          >
            <img src={logoImg} alt="Logo BookHub" />
            <span className="text-uppercase fw-4 fs-18">Arbre du Savoir</span>
          </Link>

          <button
            type="button"
            className="navbar-toggler-btn"
            onClick={handleNavbar}
            aria-label={toggleMenu ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={toggleMenu}
          >
            {toggleMenu ? (
              <IoCloseOutline size={35} style={{ color: "#fff" }} />
            ) : (
              <HiOutlineMenuAlt3 size={35} style={{ color: "#2C3D1F" }} />
            )}
          </button>
        </div>

        <div
          className={
            toggleMenu
              ? "navbar-collapse show-navbar-collapse"
              : "navbar-collapse"
          }
        >
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link
                to="/book"
                className="nav-link text-uppercase text-white fs-22 fw-6 ls-1"
              >
                Livres
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/about"
                className="nav-link text-uppercase text-white fs-22 fw-6 ls-1"
              >
                À propos
              </Link>
            </li>
          </ul>
        </div>

        {/* Overlay pour fermer le menu mobile */}
        {toggleMenu && (
          <div
            className="navbar-overlay"
            onClick={handleNavbar}
            aria-hidden="true"
          />
        )}
      </div>
    </nav>
  );
};

export default Navbar;
