import React from "react";
import Header from "../../components/Header/Header";
import BookList from "../../components/BookList/BookList";
import { Outlet } from "react-router-dom";
import Footer from "../../components/Footer/Footer";

const Home = () => {
  return (
    <main>
      <Header />
      <Outlet />
      <BookList />
      <Footer />
    </main>
  );
};

export default Home;
