import React from "react";
import "./Vision.css";

function Vision() {
  return (
    <div className="vision-page">

      {/* HERO SECTION */}
      <div className="vision-hero">
        <h1>Our Vision</h1>
      </div>

      {/* CONTENT SECTION */}
      <div className="vision-container">

        <div className="vision-content">
          <h2>Building the Future of Industrial Trading</h2>
          <p>
            Our vision at ICUBE Traders is to become a leading
            and trusted name in metal and steel trading across
            India and global markets.
          </p>

          <p>
            We aim to strengthen industries by providing
            reliable supply chains, innovative sourcing strategies,
            and sustainable trading practices.
          </p>

          <ul>
            <li>✔ Expand nationwide & international presence</li>
            <li>✔ Maintain global quality standards</li>
            <li>✔ Adopt sustainable industrial practices</li>
            <li>✔ Build long-term strategic partnerships</li>
          </ul>
        </div>

        <div className="vision-image">
          <img
            src="https://img.freepik.com/premium-photo/our-vision-business-technology-internet-network-concept-virtual-screen-future-sees-inscription-our-vision-concept_35148-11406.jpg"
            alt="Industrial Future"
          />
        </div>

      </div>

    </div>
  );
}

export default Vision;
