import { useState } from "react";
import { useProperties } from "../context/PropertyContext";

function AddProperty() {
  const { addProperty } = useProperties();

  const initialForm = {
    title: "",
    location: "",
    price: "",
    type: "House",
    bedrooms: "",
    bathrooms: "",
    area: "",
    image: "",
    description: "",
    ownerName: "",
    ownerPhone: "",
  };

  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addProperty({
      ...formData,
      price: Number(formData.price),
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      area: Number(formData.area),
    });

    alert("Property added successfully!");

    setFormData(initialForm);
  };

  return (
    <div className="properties-page">
      <div className="properties-header">
        <h1>Register Your Property</h1>
        <p>Enter your property details below.</p>
      </div>

      <div className="properties-container">
        <form className="property-form" onSubmit={handleSubmit}>

          <input
            name="title"
            placeholder="Property Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            name="location"
            placeholder="Property Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <input
            name="price"
            type="number"
            placeholder="Property Price (₹)"
            value={formData.price}
            onChange={handleChange}
            min="1"
            required
          />

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option>House</option>
            <option>Apartment</option>
            <option>Commercial</option>
            <option>Rental</option>
          </select>

          <input
            name="bedrooms"
            type="number"
            placeholder="Bedrooms"
            value={formData.bedrooms}
            onChange={handleChange}
            min="0"
            required
          />

          <input
            name="bathrooms"
            type="number"
            placeholder="Bathrooms"
            value={formData.bathrooms}
            onChange={handleChange}
            min="0"
            required
          />

          <input
            name="area"
            type="number"
            placeholder="Area (Sq.ft)"
            value={formData.area}
            onChange={handleChange}
            min="1"
            required
          />

          <input
            name="image"
            type="url"
            placeholder="Property Image URL"
            value={formData.image}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Property Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <input
            name="ownerName"
            placeholder="Property Owner Name"
            value={formData.ownerName}
            onChange={handleChange}
            required
          />

          <input
            name="ownerPhone"
            type="tel"
            placeholder="Owner Mobile Number"
            value={formData.ownerPhone}
            onChange={handleChange}
            pattern="[0-9]{10}"
            title="Enter a valid 10 digit mobile number"
            required
          />

          <button type="submit" className="details-btn">
            Register Property
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddProperty;