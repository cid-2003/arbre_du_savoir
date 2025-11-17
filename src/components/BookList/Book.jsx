// Importe la bibliothèque de base de React.
import React from "react";
// Importe le composant Link de React Router pour créer des liens de navigation sans recharger la page.
import { Link } from "react-router-dom";
import "./BookList.css";
import coverImg from "../../images/cover.jpg";
import { FaUser } from "react-icons/fa";

// Définition du composant fonctionnel Book. Il reçoit l'objet livre complet comme props.
const Book = (book) => {
  return (
    // Conteneur principal de la carte de livre.
    <div className="book-item">
      {/* Utilise Link pour rendre toute la carte cliquable. 
          L'URL est construite dynamiquement avec l'ID du livre pour naviguer vers la page de détails. */}
      <Link to={`/book/${book.id}`} className="book-link">
        
        {/* Conteneur pour l'image de couverture. */}
        <div className="book-item-img">
          {/* Affiche l'image. Utilise la propriété 'cover_img' du livre, ou 'coverImg' par défaut si elle est manquante ou null. */}
          <img
            src={book?.cover_img || coverImg}
            alt={`Couverture de ${book.title}`}
          />
          {/* Ajout d'une surcouche overlay pour l'effet visuel au survol. */}
          <div className="book-overlay">
            {/* Texte affiché sur l'overlay pour inciter l'utilisateur à cliquer. */}
            <span className="view-details">Voir les détails</span>
          </div>
        </div>

        {/* Section d'information sous l'image. */}
        <div className="book-item-info">
          {/* Affiche le titre du livre. */}
          <span className="book-title">{book.title}</span>

          {/* Conteneur des métadonnées (auteur, date, etc.). */}
          <div className="book-meta">
            {/* Affiche l'auteur UNIQUEMENT si la propriété 'book.author' existe (non null/undefined). */}
            {book.author && (
              <div className="book-meta-item">
                <FaUser className="meta-icon" />
                {/* Affiche le nom de l'auteur. */}
                <span className="meta-text">{book.author}</span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Book;