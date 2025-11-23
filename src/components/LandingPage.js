import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Users, Search, ArrowRight, Mountain } from 'lucide-react';
import { region } from '../data/cooperatives';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate(`/region/${region.id}`);
  };

  return (
    <div className="landing-page">
      <div className="landing-hero">
        <div className="hero-content">
          <div className="region-badge">
            <Mountain className="badge-icon" />
            <span>Vallée d'Ourika - El Haouz</span>
          </div>
          <h1 className="hero-title">
            Découvrez les <span className="highlight">Coopératives</span> de la Vallée d'Ourika
          </h1>
          <p className="hero-subtitle">
            Connectez-vous avec les meilleures coopératives de la vallée d'Ourika et de la région d'El Haouz. 
            Trouvez des produits locaux authentiques, de l'artisanat traditionnel et des services de qualité.
          </p>
          
          <button className="cta-button" onClick={handleExploreClick}>
            Explorer les coopératives
            <ArrowRight className="cta-arrow" />
          </button>
          
          <div className="features">
            <div className="feature-card">
              <MapPin className="feature-icon" />
              <h3>Vallée d'Ourika</h3>
              <p>Coopératives de la région d'El Haouz</p>
            </div>
            <div className="feature-card">
              <Search className="feature-icon" />
              <h3>Recherche de produits</h3>
              <p>Filtrez par type de produit ou service</p>
            </div>
            <div className="feature-card">
              <Users className="feature-icon" />
              <h3>Informations complètes</h3>
              <p>Accédez à tous les détails et contacts</p>
            </div>
          </div>
        </div>
      </div>

      <div className="regions-section">
        <div className="container">
          <h2 className="section-title">Notre Région</h2>
          <div className="region-info-card">
            <div className="region-info-content">
              <MapPin className="region-large-icon" />
              <h3>{region.fullName}</h3>
              <p className="region-description">
                {region.description}
              </p>
              <button className="explore-button" onClick={handleExploreClick}>
                Voir toutes les coopératives
                <ArrowRight className="button-arrow" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

