// Importe les fonctions essentielles de React pour gérer l'état et le cycle de vie des composants.
// useState: Permet de gérer l'état local.
// useContext: Permet d'accéder aux valeurs du contexte.
// useEffect: Permet d'exécuter des effets secondaires (comme les appels API) après le rendu.
// useCallback: Optimise la fonction 'fetchBooks' pour qu'elle ne soit recréée que si 'searchTerm' change.
import React, { useState, useContext, useEffect, useCallback } from "react";

// Définit l'URL de base pour l'API Google Books.
// maxResults=20: Limite les résultats à 20 livres par recherche.
// langRestrict=fr: Restreint la recherche aux livres en français.
// q=intitle:: Indique que la recherche se fera par titre.
const BASE_URL =
  "https://www.googleapis.com/books/v1/volumes?maxResults=20&langRestrict=fr&q=intitle:";

// Crée le contexte (un "magasin" global) que tous les composants pourront utiliser.
const AppContext = React.createContext();

// Le composant 'Provider' enveloppe l'application et fournit l'état et les fonctions à tous.
const AppProvider = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState("popular"); // État du terme de recherche actuel. Initialisé à "popular" pour afficher des livres par défaut à l'accueil.
  const [books, setBooks] = useState([]); // État qui stocke le tableau des livres reçus de l'API.
  const [loading, setLoading] = useState(true); // État booléen qui indique si les données sont en cours de chargement (pour afficher un loader).
  const [resultTitle, setResultTitle] = useState("Découvrez notre sélection"); // État qui stocke le titre à afficher au-dessus de la liste de livres.

  // Fonction optimisée pour appeler l'API Google Books.
  const fetchBooks = useCallback(async () => {
    // Active l'indicateur de chargement au début de la requête.
    setLoading(true);

    // Vérifie si le terme de recherche est vide après avoir retiré les espaces.
    if (searchTerm.trim() === "") {
      // Si vide, réinitialise les livres, affiche un message d'erreur/instruction, et stoppe le chargement.
      setBooks([]);
      setResultTitle("Veuillez entrer un terme de recherche...");
      setLoading(false);
      return; // Quitte la fonction.
    }

    try {
      // Effectue la requête HTTP GET en utilisant l'URL de base et le terme de recherche.
      const response = await fetch(`${BASE_URL}${searchTerm}`);
      // Convertit la réponse en objet JavaScript (JSON).
      const data = await response.json();
      // Destructure l'objet pour obtenir le tableau des résultats ('items' dans Google Books).
      const { items } = data;

      // Vérifie si des résultats items ont été trouvés.
      if (items) {
        // Mappe (transforme) le tableau des résultats bruts en un nouveau tableau 'newBooks'.
        const newBooks = items.map((bookItem) => {
          const info = bookItem.volumeInfo; // Contient les métadonnées principales (titre, auteur, etc.).
          const id = bookItem.id; // L'identifiant unique du livre.
          const sales = bookItem.saleInfo; // Contient les informations de vente.

          return {
            id: id,
            title: info.title || "Titre inconnu",
            // Joindre les auteurs avec une virgule s'ils existent, sinon affiche "Auteur inconnu".
            author: info.authors ? info.authors.join(", ") : "Auteur inconnu",
            // Récupère l'année de publication (les 4 premiers caractères), sinon affiche "N/A".
            // NOTE: attention à la faute de frappe ici, souvent 'publishedDate' est utilisé.
            first_publish_year: info.publishedDate
              ? info.publishedDate.substring(0, 4)
              : "N/A",

            description: info.description || "Description non disponible.",
            // Joindre les catégories sujets s'ils existent, sinon affiche "Sujets non répertoriés".
            subjects: info.categories
              ? info.categories.join(", ")
              : "Sujets non répertoriés.",
            // Récupère l'URL de l'image miniature et s'assure qu'elle est en HTTPS, sinon null.
            cover_img: info.imageLinks
              ? info.imageLinks.thumbnail.replace("http:", "https:")
              : null,

            // Vérifie si des liens d'achat/vente existent.
            downloadLink:
              sales && sales.listPrice && sales.buyLink ? sales.buyLink : null,

            // Utilise le chaînage optionnel (?. ) pour accéder aux liens de téléchargement EPUB et PDF.
            epubDownloadLink: bookItem.accessInfo?.epub?.downloadLink || null,
            pdfDownloadLink: bookItem.accessInfo?.pdf?.downloadLink || null,
          };
        });

        setBooks(newBooks); // Met à jour l'état global avec le nouveau tableau de livres.

        const isDefaultSearch = searchTerm === "popular"; // Logique pour gérer le titre de l'affichage.

        if (newBooks.length > 0) {
          // Si des livres sont trouvés ET que ce n'est PAS la recherche par défaut, met à jour le titre.
          if (!isDefaultSearch) {
            setResultTitle("Votre résultat de recherche");
          }
          // Sinon (si c'est la recherche par défaut), le titre initial ("Découvrez...") est conservé.
        } else {
          // Si aucun livre n'est trouvé.
          setResultTitle("Aucun livre trouvé!");
        }
      } else {
        // Si items est null ou undefined (aucune donnée retournée par l'API).
        setBooks([]);
        setResultTitle("Aucun livre trouvé!");
      }

      // Désactive l'indicateur de chargement à la fin.
      setLoading(false);
    } catch (error) {
      // En cas d'erreur réseau ou autre.
      console.error(error);
      setLoading(false);
    }
  }, [searchTerm]); // La fonction est recréée uniquement si 'searchTerm' change.

  // Effet qui s'exécute au premier rendu et à chaque changement de 'searchTerm' ou de 'fetchBooks'.
  useEffect(() => {
    fetchBooks(); // Appelle la fonction de recherche.
  }, [searchTerm, fetchBooks]);

  // Retourne le fournisseur de contexte.
  return (
    // 'value' expose les états et fonctions nécessaires à tous les composants enfants.
    <AppContext.Provider
      value={{ loading, books, setSearchTerm, resultTitle, setResultTitle }}
    >
      {children} {/* Affiche les composants enfants (toute l'application). */}
    </AppContext.Provider>
  );
};

// Hook personnalisé pour permettre aux composants d'accéder au contexte sans le réimporter.
export const useGLobalContext = () => {
  return useContext(AppContext);
};

// Exporte le contexte et le fournisseur pour les utiliser dans main.jsx.
export { AppContext, AppProvider };
