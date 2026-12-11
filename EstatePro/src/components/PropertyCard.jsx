import { Link } from "react-router-dom";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Heart
} from "lucide-react";

import { useFavorites } from "../context/FavoritesContext";

function PropertyCard({ property }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  return (
    <div className="property-card">

      <div className="property-image">
        <img src={property.image} alt={property.title} />

        <span className="property-type">
          {property.type}
        </span>

        <button
          className="favorite-btn"
          onClick={() => toggleFavorite(property)}
          aria-label="Add to favorites"
        >
          <Heart
            size={20}
            fill={isFavorite(property.id) ? "red" : "none"}
            color={isFavorite(property.id) ? "red" : "#64748b"}
          />
        </button>
      </div>

      <div className="property-info">

        <h3>{property.title}</h3>

        <p className="property-location">
          <MapPin size={16} />
          {property.location}
        </p>

        <h2 className="property-price">
          ₹{property.price.toLocaleString("en-IN")}
        </h2>

        <div className="property-features">
          <span><BedDouble size={17} /> {property.bedrooms} Beds</span>
          <span><Bath size={17} /> {property.bathrooms} Baths</span>
          <span><Maximize size={17} /> {property.area} Sq.ft</span>
        </div>

        <Link
          to={`/property/${property.id}`}
          className="details-btn"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}

export default PropertyCard;