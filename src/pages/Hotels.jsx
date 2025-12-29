import { useEffect, useState } from "react";
import axios from "axios";
import HotelCard from "../components/HotelCard";
import "../styles/cards.css";
import "../styles/hotels-anim.css";

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      axios.get("http://localhost:5000/hotels")
        .then(res => {
          setHotels(res.data);
          setLoading(false);
        });
    }, 2000); // ⏳ mascot shows for 2 seconds
  }, []);

  if (loading) {
    return (
      <div className="mascot-screen">
        <div className="mascot">
          🧍‍♂️
        </div>
        <h2>Finding best hotels for you...</h2>
      </div>
    );
  }

  return (
    <div className="hotel-grid hotel-enter">
      {hotels.map(hotel => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  );
};

export default Hotels;
