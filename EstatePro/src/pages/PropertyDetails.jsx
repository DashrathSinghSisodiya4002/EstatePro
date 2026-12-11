import { useParams, Link } from "react-router-dom";
import { useProperties } from "../context/PropertyContext";

import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  ArrowLeft,
  User,
  Phone
} from "lucide-react";

function PropertyDetails() {
  const { id } = useParams();
  const { properties } = useProperties();

  const property = properties.find(
    (item) => String(item.id) === id
  );

  if (!property) {
    return (
      <div className="not-found">
        <h2>Property Not Found</h2>
        <Link to="/properties">Back to Properties</Link>
      </div>
    );
  }

  return (
    <div className="details-page">

      <Link to="/properties" className="back-link">
        <ArrowLeft size={18} />
        Back to Properties
      </Link>

      <div className="details-container">

        <img
          src={property.image}
          alt={property.title}
          className="details-image"
        />

        <div className="details-content">

          <span className="details-type">
            {property.type}
          </span>

          <h1>{property.title}</h1>

          <p className="property-location">
            <MapPin size={18} />
            {property.location}
          </p>

          <h2 className="details-price">
            ₹{property.price.toLocaleString("en-IN")}
          </h2>

          <div className="details-features">
            <span>
              <BedDouble />
              {property.bedrooms} Bedrooms
            </span>

            <span>
              <Bath />
              {property.bathrooms} Bathrooms
            </span>

            <span>
              <Maximize />
              {property.area} Sq.ft
            </span>
          </div>

          <h3>Property Description</h3>
          <p>{property.description}</p>

          <div className="owner-details">
            <h3>Property Owner Details</h3>

            <p>
              <User size={18} />
              Owner Name: {property.ownerName || "Not Available"}
            </p>

            <p>
              <Phone size={18} />
              Mobile Number: {property.ownerPhone || "Not Available"}
            </p>
          </div>

          <Link
            to={`/book-visit/${property.id}`}
            className="details-btn"
          >
            Book Property Visit
          </Link>

        </div>
      </div>
    </div>
  );
}

export default PropertyDetails;