import { useProperties } from "../context/PropertyContext";
import { useFavorites } from "../context/FavoritesContext";

function Admin() {
  const { properties, deleteProperty } = useProperties();
  const { favorites } = useFavorites();

  const bookings = JSON.parse(
    localStorage.getItem("estateBookings") || "[]"
  );

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this property?"
    );

    if (confirmDelete) {
      deleteProperty(id);
    }
  };

  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>
      <p>Manage your properties and bookings</p>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <h3>Total Properties</h3>
          <h2>{properties.length}</h2>
        </div>

        <div className="admin-stat-card">
          <h3>Total Bookings</h3>
          <h2>{bookings.length}</h2>
        </div>

        <div className="admin-stat-card">
          <h3>Total Favorites</h3>
          <h2>{favorites.length}</h2>
        </div>
      </div>

      <div className="admin-property-section">
        <h2>Manage Properties</h2>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Location</th>
                <th>Price</th>
                <th>Type</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {properties.map((property) => (
                <tr key={property.id}>
                  <td>{property.title}</td>
                  <td>{property.location}</td>
                  <td>₹{property.price.toLocaleString("en-IN")}</td>
                  <td>{property.type}</td>
                  <td>
                    <button
                      className="admin-delete-btn"
                      onClick={() => handleDelete(property.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {properties.length === 0 && (
                <tr>
                  <td colSpan="5">No properties available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Admin;