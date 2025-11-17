import React from "react";
import { Link } from "react-router-dom";
import "./BookList.css";
import coverImg from "../../images/cover.jpg";
import { FaUser, FaCalendar, FaBook } from "react-icons/fa";

const Book = (book) => {
  return (
    <div className="book-item">
      <Link to={`/book/${book.id}`} className="book-link">
        <div className="book-item-img">
          <img
            src={book?.cover_img || coverImg}
            alt={`Couverture de ${book.title}`}
          />
          <div className="book-overlay">
            <span className="view-details">Voir les détails</span>
          </div>
        </div>

        <div className="book-item-info">
          <span className="book-title">{book.title}</span>

          <div className="book-meta">
            {book.author && (
              <div className="book-meta-item">
                <FaUser className="meta-icon" />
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
