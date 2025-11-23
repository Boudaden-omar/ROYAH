import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Search, ArrowLeft, MapPin } from 'lucide-react';
import { region, cooperatives } from '../data/cooperatives';
import '../utils/leafletConfig';
import './RegionSearch.css';

const RegionSearch = () => {
  const { regionName } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCooperative, setSelectedCooperative] = useState(null);

  const regionCooperatives = cooperatives.filter(c => c.region === regionName);

  const filteredCooperatives = useMemo(() => {
    if (!searchTerm.trim()) return regionCooperatives;
    
    const term = searchTerm.toLowerCase();
    return regionCooperatives.filter(coop =>
      coop.name.toLowerCase().includes(term) ||
      coop.products.some(product => product.toLowerCase().includes(term)) ||
      coop.description.toLowerCase().includes(term)
    );
  }, [searchTerm, regionName]);

  const handleMarkerClick = (coop) => {
    setSelectedCooperative(coop);
    navigate(`/cooperative/${coop.id}`);
  };

  if (regionName !== region.id) {
    return (
      <div className="error-page">
        <h2>Région non trouvée</h2>
        <Link to="/">Retour à l'accueil</Link>
      </div>
    );
  }

  return (
    <div className="region-search-page">
      <div className="search-header">
        <button className="back-button" onClick={() => navigate('/')}>
          <ArrowLeft /> Retour
        </button>
        <div>
          <h1 className="region-title">{region.fullName}</h1>
          <p className="region-subtitle">{region.description}</p>
        </div>
      </div>

      <div className="search-container">
        <div className="search-bar-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Rechercher un produit ou une coopérative..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="results-count">
          {filteredCooperatives.length} coopérative{filteredCooperatives.length > 1 ? 's' : ''} trouvée{filteredCooperatives.length > 1 ? 's' : ''}
        </div>
      </div>

      <div className="content-layout">
        <div className="map-container">
          <MapContainer
            center={[region.lat, region.lng]}
            zoom={10}
            style={{ height: '100%', width: '100%', borderRadius: '20px' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filteredCooperatives.map((coop) => (
              <Marker
                key={coop.id}
                position={[coop.lat, coop.lng]}
                eventHandlers={{
                  click: () => handleMarkerClick(coop),
                }}
              >
                <Popup>
                  <div className="popup-content">
                    <h3>{coop.name}</h3>
                    <p>{coop.description.substring(0, 100)}...</p>
                    <Link to={`/cooperative/${coop.id}`} className="popup-link">
                      Voir les détails
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <div className="cooperatives-list">
          <h2 className="list-title">Coopératives disponibles</h2>
          {filteredCooperatives.length === 0 ? (
            <div className="no-results">
              <p>Aucune coopérative trouvée pour "{searchTerm}"</p>
              <p className="suggestion">Essayez un autre terme de recherche</p>
            </div>
          ) : (
            <div className="cooperatives-grid">
              {filteredCooperatives.map((coop) => (
                <div
                  key={coop.id}
                  className="cooperative-card"
                  onClick={() => navigate(`/cooperative/${coop.id}`)}
                >
                  <div className="cooperative-image">
                    <img src={coop.image} alt={coop.name} />
                  </div>
                  <div className="cooperative-info">
                    <h3>{coop.name}</h3>
                    <p className="cooperative-description">
                      {coop.description.substring(0, 120)}...
                    </p>
                    <div className="cooperative-products">
                      <strong>Produits:</strong>
                      <div className="products-tags">
                        {coop.products.slice(0, 3).map((product, idx) => (
                          <span key={idx} className="product-tag">{product}</span>
                        ))}
                        {coop.products.length > 3 && (
                          <span className="product-tag">+{coop.products.length - 3}</span>
                        )}
                      </div>
                    </div>
                    <div className="cooperative-location">
                      <MapPin className="location-icon" />
                      <span>{coop.address}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegionSearch;

