import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [hotel, setHotel] = useState({
    name: "",
    city: "",
    price: "",
    image: ""
  });

  const handleChange = (e) => {
    setHotel({ ...hotel, [e.target.name]: e.target.value });
  };

  const addHotel = async () => {
    if (!hotel.name || !hotel.city || !hotel.price || !hotel.image) {
      alert("Please fill all fields");
      return;
    }

    await axios.post("http://localhost:5000/hotels", {
      name: hotel.name,
      location: hotel.city,
      price: Number(hotel.price),
      image: hotel.image
    });

    // redirect to hotels page
    navigate("/hotels");
  };

  return (
    <div className="admin-container">
      <h2>Add New Hotel</h2>

      <input
        name="name"
        placeholder="Hotel Name"
        value={hotel.name}
        onChange={handleChange}
      />

      <input
        name="city"
        placeholder="City"
        value={hotel.city}
        onChange={handleChange}
      />

      <input
        name="price"
        type="number"
        placeholder="Price per Night"
        value={hotel.price}
        onChange={handleChange}
      />

      <input
        name="image"
        placeholder="Image URL"
        value={hotel.image}
        onChange={handleChange}
      />

      <button onClick={addHotel}>Add Hotel</button>
    </div>
  );
};

export default AdminDashboard;
