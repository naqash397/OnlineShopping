import React from 'react';
import Navbar from './componet/Navber';
import { Link } from 'react-router-dom';
import woman18 from '../src/assets/woman18.webp';


function Contact() {
  return (
    <div>
      <Navbar />

      {/* Header Section */}
      <div className="contact-header">
        <h1>Contact</h1>
        <p>
          <Link to="/" className="contact-link">Home</Link> / Contact
        </p>
      </div>

      {/* Main Contact Content */}
      <div className="contact-container">
        {/* Left Side - Contact Form */}
        <div className="contact-form">
          <h2>Get in Touch</h2>
          <form>
            <input type="text" placeholder="Name" required />
            <input type="email" placeholder="Email" required />
            <input type="tel" placeholder="Phone Number" required />
            <textarea placeholder="Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

        {/* Right Side - Image */}
        <div className="contact-image">
          <img src={woman18} alt="Contact Visual" />
        </div>
      </div>
    </div>
  );
}

export default Contact;
