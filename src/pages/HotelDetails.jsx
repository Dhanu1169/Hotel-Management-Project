import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const HotelDetails = () => {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/hotels/${id}`)
      .then(res => setHotel(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!hotel) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <img src={hotel.image} className="w-full h-60 object-cover rounded" />
      <h1 className="text-3xl font-bold mt-4">{hotel.name}</h1>
      <p>{hotel.location}</p>
      <p className="text-xl font-bold">₹{hotel.price}/night</p>

      <Link
        to={`/booking/${hotel.id}`}
        className="inline-block mt-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        Book Now
      </Link>
    </div>
  );
};

export default HotelDetails;
