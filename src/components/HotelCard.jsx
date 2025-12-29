import "../styles/cards.css";

const HotelCard = ({ hotel }) => {
  return (
    <div className="hotel-card">
      <img src={hotel.image} alt={hotel.name} />

      <div className="hotel-info">
        <h3>{hotel.name}</h3>
        <p>{hotel.location}</p>
        <p className="price">₹{hotel.price}</p>
      </div>
    </div>
  );
};

export default HotelCard;
