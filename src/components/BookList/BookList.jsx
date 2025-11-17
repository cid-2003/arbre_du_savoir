import React from "react";
import { useGLobalContext } from "../../content";
import Loading from "../Loader/Loader";
import Book from "../BookList/Book";
import "./BookList.css";

const BookList = () => {
  const { books, loading, resultTitle } = useGLobalContext();

  if (loading) return <Loading />;

  // Pour limiter l'affichage des livres
  const limitedBooks = books.slice(0, 30);

  // SI aucun livre n'a été trouvé
  if (limitedBooks.length === 0) {
    return (
      <section className="booklist">
        <div className="container">
          <div className="section-title">
            <h2>{resultTitle}</h2>
          </div>
          <div className="no-results">
            <div className="no-results-icon">📚</div>
            <h3 className="no-results-title">Aucun livre trouvé</h3>
            <p className="no-results-text">
              Désolé, aucun livre ne correspond à votre recherche. Essayez avec
              d'autres mots-clés.
            </p>
          </div>
        </div>
      </section>
    );
  }

  // Si des livres sont trouvés affichent lès
  return (
    <section className="booklist">
      <div className="container">
        <div className="section-title">
          <h2>{resultTitle}</h2>
          <p className="results-count">
            <span className="count-number">{limitedBooks.length}</span> livre
            {limitedBooks.length > 1 ? "s" : ""} trouvé
            {limitedBooks.length > 1 ? "s" : ""}
          </p>
        </div>
        <div className="booklist-content grid">
          {limitedBooks.map((item, index) => {
            return <Book key={index} {...item} />;
          })}
        </div>
      </div>
    </section>
  );
};

export default BookList;
