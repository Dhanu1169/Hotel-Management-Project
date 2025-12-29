import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-section">
          <h2 className="footer-logo">Dhanunjaya Hotel</h2>
          <p>
            Book hotels at the best prices with comfort, trust and ease.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/hotels">Hotels</a></li>
            <li><a href="/admin">Add Hotel</a></li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@Dhanunjaya Hotel.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        © 2025 Dhanunjaya Hotel. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
