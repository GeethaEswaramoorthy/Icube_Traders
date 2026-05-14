import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been submitted successfully!");
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  };

  return (
    <div className="contact-page">

      {/* HERO SECTION */}
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>We are here to support your industrial needs</p>
      </div>

      {/* CONTACT SECTION */}
      <div className="contact-container">

        {/* FORM */}
        <div className="contact-form">
          <h2>Send Enquiry</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">Submit</button>
          </form>
        </div>

        {/* COMPANY INFO */}
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p><strong>Address:</strong> Chennai, Tamil Nadu, India</p>
          <p><strong>Phone:</strong> +91 1234567890</p>
          <p><strong>Email:</strong> info@icubetraders.com</p>
          {/* <p> 🌐 www.icubetraders.com</p> */}
          <p><strong>Working Hours:</strong> Mon - Sat : 9:00 AM - 6:00 PM</p>
          <br></br>
          {/* <br></br> */}
          <div className="contact-image">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpsTAwNPbWsrAEqQNuTAzeZ_yTyvatRrPhMA&s"
            alt="Contact us"
          /> 
           </div>
        
        </div>
      </div>

    </div>
  );
}

export default Contact;
