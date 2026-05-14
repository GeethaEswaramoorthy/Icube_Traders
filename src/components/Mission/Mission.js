import React from "react";
import "./Mission.css";

function Mission() {
  return (
    <div className="mission-page">

      <div className="mission-hero">
        <h1>Our Mission</h1>
      </div>

      <div className="mission-container">

        <div className="mission-image">
          <img
            src="https://static.vecteezy.com/system/resources/previews/003/396/738/non_2x/businessman-clicks-on-virtual-screen-mission-photo.jpg"
            alt="Steel Industry"
          /> 
        </div>

        <div className="mission-content">
          <h2>Committed to Industrial Excellence</h2>
          <p>
            ICUBE Traders is dedicated to supplying high-quality steel
            and metal materials that meet industrial standards.
            Our mission is to build strong partnerships through
            integrity, reliability, and consistent supply.
          </p>

          <ul>
            <li>✔ Deliver premium quality materials</li>
            <li>✔ Ensure on-time bulk delivery</li>
            <li>✔ Maintain transparent pricing</li>
            <li>✔ Support sustainable industrial growth</li>
          </ul>
        </div>

      </div>

    </div>
  );
}

export default Mission;
