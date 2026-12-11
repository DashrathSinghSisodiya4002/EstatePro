import { useState } from "react";
import { useProperties } from "../context/PropertyContext";
import PropertyCard from "../components/PropertyCard";

function Properties() {
  const { properties } = useProperties();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.title.toLowerCase().includes(search.toLowerCase()) ||
      property.location.toLowerCase().includes(search.toLowerCase());

    const matchesLocation =
      location === "All" ||
      property.location.toLowerCase().includes(location.toLowerCase());

    const matchesMinPrice =
      minPrice === "" || property.price >= Number(minPrice);

    const matchesMaxPrice =
      maxPrice === "" || property.price <= Number(maxPrice);

    return (
      matchesSearch &&
      matchesLocation &&
      matchesMinPrice &&
      matchesMaxPrice
    );
  });

  const clearFilters = () => {
    setSearch("");
    setLocation("All");
    setMinPrice("");
    setMaxPrice("");
  };

  return (
    <div className="properties-page">
      <div className="properties-header">
        <h1>Explore Properties</h1>
        <p>Find your perfect property with EstatePro</p>
      </div>

      <div className="properties-container">
        <div className="filter-section">
          <input
            type="text"
            placeholder="Search property name or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="All">All Locations</option>
            <option value="Indore">Indore</option>
            <option value="Bhopal">Bhopal</option>
            <option value="Ujjain">Ujjain</option>
          </select>

          <input
            type="number"
            placeholder="Min Price (₹)"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />

          <input
            type="number"
            placeholder="Max Price (₹)"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />

          <button onClick={clearFilters}>Clear Filters</button>
        </div>

        <div className="properties-count">
          <h2>Available Properties</h2>
          <span>{filteredProperties.length} Properties Found</span>
        </div>

        <div className="property-grid">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
              />
            ))
          ) : (
            <p className="no-properties">
              No properties found. Try different filters.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Properties;