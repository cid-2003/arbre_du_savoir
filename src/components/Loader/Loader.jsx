import React from 'react';
import LoaderImg from "../../images/loader-unscreen.gif";
import "./Loader.css";

const Loader = () => {
  return (
    <div className='loader flex flex-c'>
      <div className='loader-content'>
        <img src={LoaderImg} alt="Chargement en cours" />
        <div className='loader-text'>
          <p className='loader-message'>Chargement des livres...</p>
          <div className='loader-dots'>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;