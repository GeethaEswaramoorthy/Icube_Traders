import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <div>
      {/* ===== HOME SECTION ===== */}
      <section id="home" className="home">
        
        <div className="home-text">
          <h2>ICUBE Traders</h2>
          <h3>Leading Metal & Steel Trading Company</h3>

          <p>
            Supplying high-quality steel, metals, and industrial raw materials 
            to manufacturers and construction industries across India.
            Trusted for reliability, quality, and timely delivery.
          </p>

          <div className="home-buttons">
           <button className="btn-primary" onClick={() => navigate("/Products")}>
  Our Products
</button>
            
            {/* <button className="btn-secondary">Contact Us</button> */}
          </div>
        </div>

        <div className="home-image">
          <img
            src="https://www.ibef.org/assets/images/Manufacturing-2.jpg"
            alt="Steel Manufacturing"
          />
        </div>

      </section>

      {/* ===== PRODUCTS SECTION ===== */}
      <section className="products">
        <h3>Our Products</h3>

        <div className="product-cards">
          <div className="card">
             <img
            src="https://t4.ftcdn.net/jpg/02/70/54/01/360_F_270540128_SbIbnPpRno7A3BcZlO8gNqAjjKPJzYwI.jpg"
            alt="Steel rods"
          />
            <h4>Steel Rods</h4>
            <p>High strength TMT and structural steel rods.</p>
          </div>

          <div className="card">
            <img
            src="https://m.media-amazon.com/images/I/61GQpl5qCLL.jpg"
            alt="MS plates"
          />
            <h4>MS Plates</h4>
            <p>Premium mild steel plates for industrial use.</p>
          </div>

          <div className="card">
            <img
            src="https://www.malurtubes.com/wp-content/uploads/2022/07/corrugated-roofing-sheets-500x500-1-600x600.jpg"
            alt="Iron Sheets"
          />
            <h4>Iron Sheets</h4>
            <p>Durable sheets for fabrication and construction.</p>
          </div>

          <div className="card">
            <img
            src="data:image/jpeg;base64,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"
            alt="Steel Pipes & Tubes"
          />
            <h4>Steel Pipes & Tubes</h4>
            <p>Steel pipes and tubes are essential and versatile hollow metal components.</p>
          </div>
          <div className="card">
            <img
            src="https://ucboltsman.com/images/Hex%20Nuts.jpg"
            alt="Nuts"
          />
            <h4>Nuts</h4>
            <p>High-quality nuts for industrial and construction applications.</p>
          </div>
            <div className="card">
                 <img
            src="https://thumbs.dreamstime.com/b/bolts-16833410.jpg"
            alt="Bolts"
          />
            <h4>Bolts</h4>
            <p>Strong and durable bolts for all industrial needs.</p>
          </div>

        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="why">
        <h3>Why Choose ICUBE Traders?</h3>

        <div className="why-points">
          <div>✔ Quality Assured Materials</div>
          <div>✔ Competitive Pricing</div>
          <div>✔ Timely Delivery</div>
          <div>✔ Strong Supplier Network</div>
        </div>
      </section>

    </div>
  );
}

export default Home;
