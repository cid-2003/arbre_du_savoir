import React, { useRef, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useGLobalContext } from "../../content";
import "./SearchForm.css";

const SearchForm = () => {
  const { setSearchTerm, setResultTitle } = useGLobalContext();
  const searchText = useRef("");
  const navigate = useNavigate("");

  useEffect(() => searchText.current.focus(), []);
  const handleSubmit = (e) => {
    e.preventDefault();
    let tempSearchTerm = searchText.current.value.trim();
    // Gestion de la recherche vide (pour rappel)
    if (tempSearchTerm.replace(/[^\w\s]/gi, "").length === 0) {
      setSearchTerm("");
      setResultTitle("Veuillez entrer un terme de recherche...");
      return;
    } else {
      setSearchTerm(searchText.current.value);
      setResultTitle("");
      return;
    }

    // Naviguer vers la page BookList
    navigate("/book");
  };
  return (
    <div className="search-form-wrapper">
      <div className="container">
        <div className="search-form-content">
          <form className="search-form" onSubmit={handleSubmit}>
            <div className="search-form-elem">
              <input
                type="text"
                className="form-control"
                placeholder="Rechercher un livre, un auteur..."
                ref={searchText}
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

export default SearchForm;
