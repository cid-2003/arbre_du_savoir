// Importe les hooks React pour gérer l'état local et les effets de bord.
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom"; // Hook pour extraire les paramètres d'URL (ici, l'ID du livre).
import Loading from "../Loader/Loader"; // Composant affiché pendant le chargement des données.
import coverImg from "../../images/cover.jpg"; // Image de couverture par défaut si aucun livre n'est trouvée.
import "./BookDetails.css";
import { FaArrowLeft, FaFilePdf, FaBookOpen, FaUser, FaTag, } from "react-icons/fa";
// Hook pour gérer la navigation programmatique (redirection).
import { useNavigate } from "react-router-dom";
// Hook personnalisé pour accéder à l'état global (livres, chargement) du contexte.
import { useGLobalContext } from "../../content";

// Définition du composant fonctionnel BookDetails.
const BookDetails = () => {
  // Récupère la partie dynamique de l'URL (l'ID du livre) définie par '/book/:id'.
  const { id } = useParams();
  // Initialise la fonction de navigation.
  const navigate = useNavigate();
  // Récupère le tableau des livres et l'état de chargement depuis le contexte global.
  const { books, loading } = useGLobalContext();
  // État local qui contiendra l'objet du livre sélectionné pour l'affichage.
  const [book, setBook] = useState(null);

  // Effet qui s'exécute lorsque l'ID du livre ou la liste globale des livres changent.
  useEffect(() => {
    // Tente de trouver le livre correspondant à l'ID actuel dans le tableau 'books'.
    const selectedBook = books.find((b) => b.id === id);
    if (selectedBook) {
      // Si trouvé, met à jour l'état local du livre.
      setBook(selectedBook);
    } else {
      // Si non trouvé (par exemple, si l'utilisateur arrive directement par URL sans l'état global), réinitialise.
      setBook(null);
    }
  }, [id, books]); // Dépendances: l'effet se relance si 'id' ou 'books' changent.

  // Affiche le composant Loading si les données globales sont en cours de chargement OU si le tableau 'books' est vide.
  if (loading || !books) return <Loading />;

  return (
    <section className="book-details">
      <div className="container">
        {/* Bouton pour revenir à la liste des résultats. Redirige vers "/book". */}
        <button
          type="button"
          className="flex flex-c back-btn"
          onClick={() => navigate("/book")}
          aria-label="Retour à la liste"
        >
          <FaArrowLeft size={20} />
          <span className="fs-18 fw-6">Retour</span>
        </button>

        <div className="book-details-card">
          <div className="book-details-content grid">
            <div className="book-details-img-wrapper">
              <div className="book-details-img">
                {/* Affiche l'image de couverture. Utilise 'coverImg' par défaut si 'book?.cover_img' est manquant. */}
                <img
                  src={book?.cover_img || coverImg}
                  alt={`Couverture de ${book?.title}`}
                />
                <div className="img-overlay"></div>
              </div>
            </div>

            <div className="book-details-info">
              {/* Affiche le titre du livre. Utilise le chaînage optionnel ?. */}
              <h1 className="book-title">{book?.title}</h1>

              {/* Affiche l'auteur UNIQUEMENT si 'book?.author' existe. */}
              {book?.author && (
                <div className="book-meta-item">
                  <FaUser className="meta-icon" />
                  <div>
                    <span className="meta-label">Auteur</span>
                    <p className="meta-value">{book.author}</p>
                  </div>
                </div>
              )}

              {/* Affiche les sujets/catégories UNIQUEMENT si 'book?.subjects' existe. */}
              {book?.subjects && (
                <div className="book-meta-item">
                  <FaTag className="meta-icon" />
                  <div>
                    <span className="meta-label">Catégorie</span>
                    <p className="meta-value">{book.subjects}</p>
                  </div>
                </div>
              )}

              {/* Affiche le résumé/description UNIQUEMENT si 'book?.description' existe. */}
              {book?.description && (
                <div className="book-description">
                  <h3 className="description-title">
                    <FaBookOpen className="description-icon" />
                    Résumé
                  </h3>
                  {/* Affiche le texte du résumé. */}
                  <p className="description-text">{book.description}</p>
                </div>
              )}

              {/* Section pour les options de téléchargement. */}
              <div className="download-section">
                <h3 className="download-title">Télécharger le livre</h3>
                <div className="download-buttons">
                  {/* Bouton pour le téléchargement PDF. S'affiche UNIQUEMENT si le lien PDF existe. */}
                  {book?.pdfDownloadLink && (
                    <a
                      href={book.pdfDownloadLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="download-btn pdf-btn"
                    >
                      <FaFilePdf className="btn-icon" />
                      <span>Format PDF</span>
                    </a>
                  )}
                  {/* Bouton pour le téléchargement EPUB. S'affiche UNIQUEMENT si le lien EPUB existe. */}
                  {book?.epubDownloadLink && (
                    <a
                      href={book.epubDownloadLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="download-btn epub-btn"
                    >
                      <FaBookOpen className="btn-icon" />
                      <span>Format EPUB</span>
                    </a>
                  )}
                  {/* Message de non-disponibilité. S'affiche si AUCUN des liens n'existe. */}
                  {!book?.pdfDownloadLink && !book?.epubDownloadLink && (
                    <div className="no-download-msg">
                      <span className="no-download-icon">⚠️</span>
                      <p>
                        Le téléchargement gratuit n'est pas disponible pour ce
                        livre
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Exporte le composant pour qu'il puisse être utilisé dans le routeur.
export default BookDetails;
