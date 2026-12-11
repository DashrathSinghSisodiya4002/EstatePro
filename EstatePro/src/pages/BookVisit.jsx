import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useProperties } from "../context/PropertyContext";

function BookVisit() {
  const { id } = useParams();
  const { properties } = useProperties();

  const property = properties.find(
    (item) => String(item.id) === id
  );

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookings = JSON.parse(
      localStorage.getItem("estateBookings") || "[]"
    );

    bookings.push({
      ...formData,
      propertyId: property.id,
      propertyTitle: property.title,
      bookingId: Date.now(),
    });

    localStorage.setItem(
      "estateBookings",
      JSON.stringify(bookings)
    );

    alert("Property visit booked successfully!");

    setFormData({
      name: "",
      phone: "",
      date: "",
      time: "",
    });
  };

  if (!property) {
    return (
      <div className="not-found">
        <h2>Property Not Found</h2>
        <Link to="/properties">Back to Properties</Link>
      </div>
    );
  }

  return (
    <div className="properties-page">
      <div className="properties-header">
        <h1>Book Property Visit</h1>
        <p>Schedule your visit to the selected property.</p>
      </div>

      <div className="properties-container">
        <form className="property-form" onSubmit={handleSubmit}>

          <h3>Property: {property.title}</h3>

          <input
            name="name"
            placeholder="Your Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            type="tel"
            placeholder="Mobile Number"
            value={formData.phone}
            onChange={handleChange}
            pattern="[0-9]{10}"
            title="Enter a valid 10 digit mobile number"
            required
          />

          <input
            name="date"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={formData.date}
            onChange={handleChange}
            required
          />

          <select
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          >
            <option value="">Select Visit Time</option>
            <option value="10:00 AM">10:00 AM</option>
            <option value="12:00 PM">12:00 PM</option>
            <option value="02:00 PM">02:00 PM</option>
            <option value="04:00 PM">04:00 PM</option>
          </select>

          <button type="submit" className="details-btn">
            Confirm Booking
          </button>

        </form>
      </div>
    </div>
  );
}

export default BookVisit;