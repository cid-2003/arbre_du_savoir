import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import { FaEnvelope, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import logoImg from "../../images/logo.png";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-content grid">
            {/* Section Logo & Description */}
            <div className="footer-section">
              <div className="footer-brand">
                <img
                  src={logoImg}
                  alt="Logo Arbre du Savoir"
                  className="footer-logo"
                />
                <h3>Arbre du Savoir</h3>
              </div>
              <p className="footer-description">
                Votre bibliothèque numérique pour explorer des millions de
                livres et enrichir vos connaissances.
              </p>
            </div>

            {/* Section Navigation */}
            <div className="footer-section">
              <h4 className="footer-title">Navigation</h4>
              <ul className="footer-links">
                <li>
                  <Link to="/">Accueil</Link>
                </li>
                <li>
                  <Link to="/book">Livres</Link>
                </li>
                <li>
                  <Link to="/about">À propos</Link>
                </li>
              </ul>
            </div>

            {/* Section Newsletter */}
            <div className="footer-section newsletter-section">
              <h4 className="footer-title">Newsletter</h4>
              <p className="newsletter-text">
                Recevez nos dernières actualités littéraires
              </p>
              <form className="newsletter-form" onSubmit={handleSubmit}>
                <div className="newsletter-input-wrapper">
                  <FaEnvelope className="newsletter-icon" />
                  <input
                    type="email"
                    placeholder="Votre email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="newsletter-input"
                  />
                </div>
                <button type="submit" className="newsletter-btn">
                  S'abonner
                </button>
              </form>
              {subscribed && (
                <p className="newsletter-success">
                  ✓ Merci pour votre inscription !
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © 2025 Arbre du Savoir. Tous droits réservés.
            </p>
            <div className="footer-divider"></div>
            <p className="footer-credits">
              Build by <span className="developer-name">Cid_Dev</span> 2025
            </p>
            <div className="footer-social">
              <a
                href="https://github.com/cid-2003"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
