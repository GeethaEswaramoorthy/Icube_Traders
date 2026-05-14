import React from "react";
import "./Aboutus.css";

function AboutUs() {
  return (
    <div className="aboutus-page">

      {/* HERO SECTION */}
      <div className="aboutus-hero">
        <h1>About ICUBE Traders</h1>
        <p>Trusted Partner in Metal & Steel Trading</p>
      </div>

      {/* MAIN CONTENT */}
      <div className="aboutus-container">

        <div className="aboutus-image">
          <img
            src="https://img.freepik.com/free-photo/about-as-service-contact-information-concept_53876-138509.jpg?semt=ais_user_personalization&w=740&q=80"
            alt="Steel Industry"
          />
        </div>

        <div className="aboutus-content">
          <h2>Who We Are</h2>

          <p>
            ICUBE Traders is a leading supplier of high-quality steel,
            metal sheets, rods, and industrial raw materials.
            We serve construction, manufacturing, and infrastructure industries
            with reliable and timely supply solutions.
          </p>

          <p>
            With years of experience in the metal trading sector,
            we focus on quality assurance, competitive pricing,
            and long-term partnerships with our clients.
          </p>

          <ul>
            <li>✔ Strong Supplier Network</li>
            <li>✔ Bulk Order Capability</li>
            <li>✔ Timely Delivery</li>
            <li>✔ Transparent Business Practices</li>
          </ul>
        </div>

      </div>

      {/* COMPANY STATS */}
      <div className="aboutus-stats">

        <div className="stat">
          <h3>10+</h3>
          <p>Years Experience</p>
        </div>

        <div className="stat">
          <h3>500+</h3>
          <p>Clients Served</p>
        </div>

        <div className="stat">
          <h3>1000+</h3>
          <p>Successful Deliveries</p>
        </div>

        <div className="stat">
          <h3>24/7</h3>
          <p>Support</p>
        </div>

      </div>

    </div>
  );
}

export default AboutUs;
