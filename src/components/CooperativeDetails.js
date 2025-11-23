import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { ArrowLeft, MapPin, Phone, Mail, Globe, Package, Calendar, Users, Award } from 'lucide-react';
import { cooperatives } from '../data/cooperatives';
import '../utils/leafletConfig';
import './CooperativeDetails.css';

const CooperativeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const cooperative = cooperatives.find(c => c.id === parseInt(id));

  if (!cooperative) {
    return (
      <div className="error-page">
        <h2>Coopérative non trouvée</h2>
        <Link to="/">Retour à l'accueil</Link>
      </div>
    );
  }

  return (
    <div className="cooperative-details-page">
      <div className="details-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          <ArrowLeft /> Retour
        </button>
      </div>

      <div className="details-container">
        <div className="cooperative-hero">
          <div className="hero-image">
            <img src={cooperative.image} alt={cooperative.name} />
          </div>
          <div className="hero-content">
            <h1 className="cooperative-name">{cooperative.name}</h1>
            <div className="cooperative-location-header">
              <MapPin className="location-icon-large" />
              <span>{cooperative.address}</span>
            </div>
            {(cooperative.founded || cooperative.members || cooperative.certifications) && (
              <div className="cooperative-stats">
                {cooperative.founded && (
                  <div className="stat-item">
                    <Calendar className="stat-icon" />
                    <div>
                      <span className="stat-label">Fondée en</span>
                      <span className="stat-value">{cooperative.founded}</span>
                    </div>
                  </div>
                )}
                {cooperative.members && (
                  <div className="stat-item">
                    <Users className="stat-icon" />
                    <div>
                      <span className="stat-label">Membres</span>
                      <span className="stat-value">{cooperative.members}</span>
                    </div>
                  </div>
                )}
                {cooperative.certifications && cooperative.certifications.length > 0 && (
                  <div className="stat-item">
                    <Award className="stat-icon" />
                    <div>
                      <span className="stat-label">Certifications</span>
                      <div className="certifications-list">
                        {cooperative.certifications.map((cert, idx) => (
                          <span key={idx} className="cert-badge">{cert}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="details-content">
          <div className="details-section">
            <h2 className="section-heading">À propos</h2>
            <p className="description-text">{cooperative.description}</p>
          </div>

          <div className="details-section">
            <h2 className="section-heading">
              <Package className="section-icon" />
              Produits et Services
            </h2>
            <div className="products-grid">
              {cooperative.products.map((product, index) => (
                <div key={index} className="product-card">
                  <Package className="product-icon" />
                  <span>{product}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="details-section">
            <h2 className="section-heading">Informations de Contact</h2>
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon-wrapper phone">
                  <Phone className="contact-icon" />
                </div>
                <div className="contact-details">
                  <h3>Téléphone</h3>
                  <a href={`tel:${cooperative.phone}`}>{cooperative.phone}</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-wrapper email">
                  <Mail className="contact-icon" />
                </div>
                <div className="contact-details">
                  <h3>Email</h3>
                  <a href={`mailto:${cooperative.email}`}>{cooperative.email}</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-wrapper website">
                  <Globe className="contact-icon" />
                </div>
                <div className="contact-details">
                  <h3>Site Web</h3>
                  <a href={`https://${cooperative.website}`} target="_blank" rel="noopener noreferrer">
                    {cooperative.website}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="details-section">
            <h2 className="section-heading">Localisation</h2>
            <div className="map-wrapper">
              <MapContainer
                center={[cooperative.lat, cooperative.lng]}
                zoom={15}
                style={{ height: '400px', width: '100%', borderRadius: '15px' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[cooperative.lat, cooperative.lng]}>
                  <Popup>
                    <div className="popup-content">
                      <h3>{cooperative.name}</h3>
                      <p>{cooperative.address}</p>
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CooperativeDetails;

