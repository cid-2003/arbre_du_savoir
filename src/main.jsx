// Importe l'outil nécessaire pour interagir avec le DOM (Document Object Model) du navigateur.
// C'est ce qui permet à React de dessiner l'interface utilisateur.
import ReactDOM from "react-dom/client";

// Importe le fichier de styles global (CSS) pour toute l'application.
import "./index.css";

// Importe les outils essentiels de React Router DOM pour gérer la navigation par URL.
// BrowserRouter: Permet d'utiliser l'historique du navigateur (pour les URL cliquables).
// Routes: Le conteneur principal où l'on définit les différents chemins.
// Route: Définit une correspondance entre un chemin d'URL et un composant à afficher.
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Importe le composant de la page d'accueil.
import Home from "./pages/Home/Home";

// Importe le composant de la page "À propos".
import About from "./pages/About/About";

// Importe le composant qui affiche la liste des livres (recherches ou par défaut).
import BookList from "./components/BookList/BookList";

// Importe le composant qui affiche les détails d'un seul livre.
import BookDetails from "./components/BookDetails/BookDetails";

// Importe le fournisseur de contexte (le 'Provider') qui gère l'état global (livres, recherche, chargement).
import { AppProvider } from "./content";

// --- Initialisation de l'application ---

// Crée la racine de l'application React en sélectionnant l'élément HTML avec l'ID "root".
// C'est dans cet élément que toute l'application React sera injectée.
const root = ReactDOM.createRoot(document.getElementById("root"));

// Lance le rendu de l'application.
root.render(
  // Enveloppe toute l'application avec le contexte global (AppProvider) pour que tous
  // les composants y aient accès (livres, terme de recherche, etc.).
  <AppProvider>
    {/* Enveloppe l'application avec le router pour activer la navigation. */}
    <BrowserRouter>
      {/* Définit l'ensemble des chemins possibles dans l'application. */}
      <Routes>
        {/* Route 1: Chemin racine ("/"). Affiche le composant Home (page d'accueil). */}
        <Route path="/" element={<Home />} />
        {/* Route 2: Chemin "/about". Affiche le composant About (page À propos). */}
        <Route path="about" element={<About />} />
        {/* Route 3: Chemin "/book". Affiche le composant BookList (liste des résultats de recherche). */}
        <Route path="book" element={<BookList />} />
        {/* Route 4: Chemin pour les détails d'un livre. 
            "/book/:id" signifie que tout ce qui suit "/book/" est capturé comme l'identifiant (id) 
            du livre, et affiche BookDetails. */}
        <Route path="/book/:id" element={<BookDetails />} />
      </Routes>
    </BrowserRouter>
  </AppProvider>
);
