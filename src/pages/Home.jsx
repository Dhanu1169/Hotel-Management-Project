import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import HotelCard from "../components/HotelCard";
import "../styles/home.css";
import "../styles/cards.css";

const Home = () => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/hotels")
      .then(res => setHotels(res.data.slice(0, 4))); // show only 4 hotels
  }, []);

  return (
    <>
      {/* ================= HERO BANNER ================= */}
      <div className="hero">
        <div className="hero-overlay">
          <h1>Book Hotels at the Best Prices</h1>
          <p>Luxury • Budget • Resorts • Premium Stays</p>

          <Link to="/hotels" className="hero-btn">
            Explore Hotels
          </Link>
        </div>
      </div>

      {/* ================= QUICK INFO ================= */}
      <div className="home-info">
        <div className="info-card">🏨 100+ Hotels</div>
        <div className="info-card">💰 Best Price</div>
        <div className="info-card">⚡ Fast Booking</div>
      </div>

      {/* ================= FEATURED HOTELS ================= */}
      <section style={{ padding: "40px" }}>
        <h2 style={{ marginBottom: "20px" }}>Featured Hotels</h2>

        <div className="hotel-grid">
          {hotels.map(hotel => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <Link to="/hotels" className="hero-btn">
            View All Hotels
          </Link>
        </div>
      </section>

      {/* ================= POPULAR CITIES ================= */}
      <section style={{ padding: "40px", background: "#f8fafc" }}>
        <h2>Popular Cities</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "20px",
          marginTop: "20px"
        }}>
          {["Goa", "Hyderabad", "Bangalore", "Chennai", "Delhi", "Mumbai"].map(city => (
            <div key={city} className="info-card">
              <h3>{city}</h3>
              <p>Explore Hotels</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section style={{ padding: "40px" }}>
        <h2>Why Choose Dhanunjaya Hotel?</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "25px",
          marginTop: "20px"
        }}>
          <div className="info-card">💰 Best Price Guarantee</div>
          <div className="info-card">🏨 Verified Hotels</div>
          <div className="info-card">⚡ Fast & Easy Booking</div>
          <div className="info-card">📞 24/7 Support</div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section style={{ padding: "40px", background: "#f1f5f9" }}>
        <h2>How Booking Works</h2>

        <ol style={{ marginTop: "20px", lineHeight: "2", fontSize: "16px" }}>
          <li>Search hotels by city</li>
          <li>Compare prices and images</li>
          <li>Select hotel & confirm booking</li>
          <li>Enjoy your stay</li>
        </ol>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section style={{ padding: "40px" }}>
        <h2>What Our Users Say</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px"
        }}>
          <div className="info-card">
            ⭐⭐⭐⭐⭐ <br />
            Easy booking and great hotel options.
          </div>
          <div className="info-card">
            ⭐⭐⭐⭐ <br />
            Clean UI and smooth experience.
          </div>
          <div className="info-card">
            ⭐⭐⭐⭐⭐ <br />
            Best prices compared to others.
          </div>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section style={{
        padding: "50px",
        textAlign: "center",
        background: "#1e3a8a",
        color: "white"
      }}>
        <h2>Ready to Book Your Stay?</h2>
        <p style={{ margin: "10px 0" }}>
          Find the best hotels at the best prices
        </p>

        <Link to="/hotels" className="hero-btn">
          Start Booking
        </Link>
      </section>
    </>
  );
};

export default Home;
