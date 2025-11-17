import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Loading from "../Loader/Loader";
import coverImg from "../../images/cover.jpg";
import "./BookDetails.css";
import {
  FaArrowLeft,
  FaFilePdf,
  FaBookOpen,
  FaUser,
  FaTag,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useGLobalContext } from "../../content";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books, loading } = useGLobalContext();
  const [book, setBook] = useState(null);

  useEffect(() => {
    const selectedBook = books.find((b) => b.id === id);
    if (selectedBook) {
      setBook(selectedBook);
    } else {
      setBook(null);
    }
  }, [id, books]);

  if (loading || !books) return <Loading />;

  return (
    <section className="book-details">
      <div className="container">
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
                <img
                  src={book?.cover_img || coverImg}
                  alt={`Couverture de ${book?.title}`}
                />
                <div className="img-overlay"></div>
              </div>
            </div>

            <div className="book-details-info">
              <h1 className="book-title">{book?.title}</h1>

              {book?.author && (
                <div className="book-meta-item">
                  <FaUser className="meta-icon" />
                  <div>
                    <span className="meta-label">Auteur</span>
                    <p className="meta-value">{book.author}</p>
                  </div>
                </div>
              )}

              {book?.subjects && (
                <div className="book-meta-item">
                  <FaTag className="meta-icon" />
                  <div>
                    <span className="meta-label">Catégorie</span>
                    <p className="meta-value">{book.subjects}</p>
                  </div>
                </div>
              )}

              {book?.description && (
                <div className="book-description">
                  <h3 className="description-title">
                    <FaBookOpen className="description-icon" />
                    Résumé
                  </h3>
                  <p className="description-text">{book.description}</p>
                </div>
              )}

              <div className="download-section">
                <h3 className="download-title">Télécharger le livre</h3>
                <div className="download-buttons">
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

export default BookDetails;
