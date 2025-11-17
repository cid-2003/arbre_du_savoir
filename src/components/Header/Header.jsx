import React, { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";
import SearchForm from "../SearchForm/SearchForm";
import "./Header.css";

const Header = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Animation d'entrée au chargement
    setIsVisible(true);
  }, []);

  return (
    <div className="holder">
      <header className="header">
        <Navbar />
        <div className="header-content flex flex-c text-center text-white">
          <div className={`header-inner ${isVisible ? "fade-in" : ""}`}>
            <div className="header-badge">
              <span className="badge-icon">📚</span>
              <span className="badge-text">Plus de 2 millions de livres</span>
            </div>

            <h1 className="header-title text-capitalize">
              Découvrez votre prochaine
              <span className="title-highlight"> lecture</span>
            </h1>

            <p className="header-text fs-18 fw-3">
              Explorez une bibliothèque infinie de connaissances et d'histoires.
              Recherchez parmi des millions de livres, découvrez de nouveaux
              auteurs et plongez dans l'univers fascinant de la littérature.
            </p>

            <SearchForm />

            <div className="header-stats">
              <div className="stat-item">
                <span className="stat-number">2M+</span>
                <span className="stat-label">Livres</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">500K+</span>
                <span className="stat-label">Auteurs</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Catégories</span>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
