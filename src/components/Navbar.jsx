import { Link } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <h1>Dhanunjaya Hotel</h1>
      <div>
        <Link to="/">Home</Link>
        <Link to="/hotels">Hotels</Link>
        <Link to="/admin">Add Hotel</Link>
         <Link to="/about">About Us</Link>
      </div>
    </div>
  );
};

export default Navbar;
