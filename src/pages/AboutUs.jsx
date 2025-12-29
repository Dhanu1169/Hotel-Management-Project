import "../styles/about.css";

const AboutUs = () => {
  return (
    <div className="about-container">
      <div className="about-card">
        <h1>About Me</h1>

        <p className="name">Dhanu Pallela</p>
        <p>B.Tech CSE Student</p>
        <p>Frontend Developer (React)</p>

        <div className="info">
          <p><span>📍 Location:</span> Vijayawada, India</p>
          <p><span>💻 Skills:</span> React, JavaScript, HTML, CSS</p>
          <p><span>🚀 Project:</span> Dhanunjaya Hotel – Hotel Booking App</p>
          <p><span>📧 Email:</span> dhanu@example.com</p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
