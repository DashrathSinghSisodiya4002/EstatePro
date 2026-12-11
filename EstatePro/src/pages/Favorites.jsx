import { useFavorites } from "../context/FavoritesContext";
import PropertyCard from "../components/PropertyCard";

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="properties-page">

      <div className="properties-header">
        <h1>My Favorite Properties</h1>
        <p>Your saved properties are here.</p>
      </div>

      <div className="properties-container">
        <div className="property-grid">

          {favorites.length > 0 ? (
            favorites.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
              />
            ))
          ) : (
            <p className="no-properties">
              No favorite properties added yet.
            </p>
          )}

        </div>
      </div>

    </div>
  );
}

export default Favorites;