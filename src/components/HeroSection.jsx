import React from "react";
import "./HeroSection.css";
import {
  FaLaptopCode,
  FaMobileAlt,
  FaBolt,
  FaCheckCircle,
  FaLock,
  FaHeadset,
} from "react-icons/fa";

export default function HeroSection() {
  
  return (
    <section className="hero">
      {/* Glass container that holds both sides */}
      <div className="hero-container">
        {/* LEFT CONTENT */}
        <div className="hero-content">
          <div className="hero-badge">💻 Complete IT Solution Provider Since 2025</div>

          <h1 className="hero-title">
            Transform Your <span className="highlight1">Ideas</span> Into{" "}
            <span className="highlight2">Digital Reality</span>
          </h1>

          <p className="hero-text">
            Your trusted partner for comprehensive IT solutions. From mobile apps to enterprise
            software, we bring innovation and excellence to every project with our expert team of
            developers.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">Explore Our Services →</button>
            <button className="btn-secondary">Get Free Consultation</button>
          </div>

          <div className="hero-features">
            <span>
              <FaCheckCircle className="icon" /> 100% Client Satisfaction
            </span>
            <span>
              <FaLock className="icon" /> Secure & Scalable
            </span>
            <span>
              <FaHeadset className="icon" /> 24/7 Support
            </span>
          </div>
        </div>

        {/* RIGHT SIDE CARDS */}
        <div className="hero-cards">
          <div className="info-card">
            <FaLaptopCode className="info-icon" />
            <p>Web Development</p>
            <h4>+10 Projects</h4>
          </div>

          <div className="info-card">
            <FaMobileAlt className="info-icon" />
            <p>Mobile Apps</p>
            <h4>+4 Apps</h4>
          </div>

          <div className="info-card">
            <FaBolt className="info-icon" />
            <p>Fast Delivery</p>
            <h4>On Time</h4>
          </div>
        </div>
      </div>
    </section>
  );
}
