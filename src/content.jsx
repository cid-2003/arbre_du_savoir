import React, { useState, useContext, useEffect, useCallback } from "react";

const BASE_URL =
  "https://www.googleapis.com/books/v1/volumes?maxResults=20&langRestrict=fr&q=intitle:";

const AppContext = React.createContext();

const AppProvider = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState("popular");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [resultTitle, setResultTitle] = useState("Découvrez notre sélection");

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    if (searchTerm.trim() === "") {
      setBooks([]);
      setResultTitle("Veuillez entrer un terme de recherche...");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}${searchTerm}`);
      const data = await response.json();
      const { items } = data;

      if (items) {
        const newBooks = items.map((bookItem) => {
          const info = bookItem.volumeInfo;
          const id = bookItem.id;
          const sales = bookItem.saleInfo;
          return {
            id: id,
            title: info.title || "Titre inconnu",
            author: info.authors ? info.authors.join(",") : "Auteur inconnu",
            first_publish_year: info.publisheDate
              ? info.publisheDate.substring(0, 4)
              : "N/A",

            description: info.description || "Description non disponible.",
            subjects: info.categories
              ? info.categories.join(",")
              : "Sujets non répertoriés.",
            cover_img: info.imageLinks
              ? info.imageLinks.thumbnail.replace("http:", "https:")
              : null,

              downloadLink: sales && sales.listPrice && sales.buyLink
              ? sales.buyLink
              : null,

              epubDownloadLink: bookItem.accessInfo?.epub?.downloadLink || null,
              pdfDownloadLink: bookItem.accessInfo?.pdf?.downloadLink || null,
          };
        });
        setBooks(newBooks);

        const isDefaultSearch = searchTerm === "popular";
        if (newBooks.length > 0) {
          if (!isDefaultSearch) {
            setResultTitle("Votre résultat de recherche");
          }
        } else {
          setResultTitle("Aucun livre trouvé!");
        }
      } else {
        setBooks([]);
        setResultTitle("Aucun livre trouvé!");
      }
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    fetchBooks();
  }, [searchTerm, fetchBooks]);

  return (
    <AppContext.Provider
      value={{ loading, books, setSearchTerm, resultTitle, setResultTitle }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useGLobalContext = () => {
  return useContext(AppContext);
};

export { AppContext, AppProvider };
