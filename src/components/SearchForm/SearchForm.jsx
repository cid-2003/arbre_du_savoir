// Importe les hooks React nécessaires.
// useRef: Pour créer une référence directe à l'élément du DOM (ici, le champ de saisie).
// useEffect: Pour exécuter des effets après le rendu (ici, pour mettre le focus sur le champ).
import React, { useRef, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
// Hook pour gérer la navigation programmatique (redirection).
import { useNavigate } from "react-router-dom";
// Hook personnalisé pour accéder et modifier l'état global (terme de recherche et titre).
import { useGLobalContext } from "../../content";
import "./SearchForm.css";

// Définition du composant fonctionnel SearchForm.
const SearchForm = () => {
  // Récupère les fonctions pour modifier le terme de recherche et le titre des résultats du contexte global.
  const { setSearchTerm, setResultTitle } = useGLobalContext();
  // Crée une référence pour lier directement à l'élément <input>. Initialisé à une chaîne vide.
  const searchText = useRef("");
  // Initialise la fonction de navigation.
  const navigate = useNavigate("");

  // Hook d'effet pour se concentrer sur le champ de saisie après le rendu initial du composant.
  useEffect(() => searchText.current.focus(), []);

  // Fonction gérant la soumission du formulaire.
  const handleSubmit = (e) => {
    // Empêche le comportement par défaut du formulaire (qui rechargerait la page).
    e.preventDefault();

    // Récupère la valeur actuelle du champ de saisie et supprime les espaces de début/fin.
    let tempSearchTerm = searchText.current.value.trim();

    // --- Logique de validation et de mise à jour de l'état ---

    // Si la chaîne nettoyée (en retirant la ponctuation) est vide (longueur 0):
    if (tempSearchTerm.replace(/[^\w\s]/gi, "").length === 0) {
      // Met le terme de recherche dans le contexte à une chaîne vide.
      setSearchTerm("");
      // Définit le titre de résultat pour informer l'utilisateur de ce qu'il doit faire.
      setResultTitle("Veuillez entrer un terme de recherche...");
      // Stoppe l'exécution ici et empêche le reste du code de s'exécuter.
      return;
    } else {
      // Si la recherche est valide :
      // Met à jour le terme de recherche dans le contexte avec la valeur tapée.
      setSearchTerm(searchText.current.value);
      // Réinitialise le titre (il sera défini par 'content.jsx' à "Votre résultat de recherche").
      setResultTitle("");

      //Affiches les résultats sur la pages "book"
      navigate("/book");
      // Stoppe l'exécution ici.
      return;
    }
  };

  return (
    <div className="search-form-wrapper">
      <div className="container">
        <div className="search-form-content">
          {/* Le formulaire qui écoute l'événement de soumission. */}
          <form className="search-form" onSubmit={handleSubmit}>
            <div className="search-form-elem">
              {/* Le champ de saisie (input). */}
              <input
                type="text"
                className="form-control"
                placeholder="Rechercher un livre, un auteur..."
                ref={searchText} // Lier la référence 'searchText' à cet élément.
              />
              <button
                type="submit"
                className="search-btn"
                aria-label="Rechercher"
              >
                <FaSearch className="search-icon" size={22} />
              </button>
            </div>
          </form>
          <p className="search-hint">
            💡 Astuce : Essayez de rechercher par titre, auteur ou mot-clé
          </p>
        </div>
      </div>
    </div>
  );
};

// Exporte le composant.
export default SearchForm;
