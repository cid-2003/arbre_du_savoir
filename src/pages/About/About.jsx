import React from 'react';
import "./About.css";
import aboutImg from "../../images/home.avif";

const About = () => {
  return (
    <section className='about'>
      <div className='about-hero'>
        <div className='container'>
          <div className='section-title'>
            <h2>À propos</h2>
          </div>
        </div>
      </div>

      <div className='about-main'>
        <div className='container'>
          <div className='about-card'>
            <div className='about-content grid'>
              <div className='about-text'>
                <span className='about-label'>Notre Histoire</span>
                <h2 className='about-title fs-26 ls-1'>L'Arbre du Savoir</h2>
                <p className='fs-17'>
                  Arbre du Savoir est né d'une passion pour la lecture et le partage des connaissances. 
                  Comme un arbre dont les racines puisent la sagesse des âges et dont les branches 
                  s'étendent vers de nouveaux horizons, notre plateforme vous connecte à l'univers 
                  infini de la littérature.
                </p>
                <p className='fs-17'>
                  Grâce à l'API de Google Books, nous vous offrons un accès instantané à plus de 2 millions 
                  de livres. Découvrez des classiques intemporels, explorez de nouveaux genres, 
                  et trouvez votre prochaine lecture en quelques clics.
                </p>
                
                <div className='about-features'>
                  <div className='feature-item'>
                    <div className='feature-icon-wrapper'>
                      <span className='feature-icon'>📚</span>
                    </div>
                    <div className='feature-content'>
                      <h4>2M+ Livres</h4>
                      <p>Bibliothèque illimitée</p>
                    </div>
                  </div>
                  <div className='feature-item'>
                    <div className='feature-icon-wrapper'>
                      <span className='feature-icon'>🔍</span>
                    </div>
                    <div className='feature-content'>
                      <h4>Recherche intuitive</h4>
                      <p>Trouvez en un clic</p>
                    </div>
                  </div>
                  <div className='feature-item'>
                    <div className='feature-icon-wrapper'>
                      <span className='feature-icon'>✨</span>
                    </div>
                    <div className='feature-content'>
                      <h4>100% Gratuit</h4>
                      <p>Accessible à tous</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='about-img-wrapper'>
                <div className='about-img'>
                  <img src={aboutImg} alt="Bibliothèque Arbre du Savoir" />
                  <div className='img-decoration'></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;