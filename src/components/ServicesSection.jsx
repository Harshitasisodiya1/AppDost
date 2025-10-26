import React from "react";
import "./ServiceSection.css";
// Import icons needed for the service cards.
// We'll use Fa and Fi icons as placeholders for the briefcase, globe, etc.
import {
  FaMobileAlt, // For Android App Development
  FaGlobe, // For Web Development
  FaBriefcase, // For CRM Software (or FaSitemap)
  FaCloud, // For Cloud Solutions
  FaLock, // For Cybersecurity
  FaCheckCircle, // For list items
} from "react-icons/fa";

// For UI/UX, we'll use a placeholder or assume a specific icon is available.
// Let's assume FaPaintBrush or use a more abstract one like FaPalette
import { FaPalette } from "react-icons/fa"; 

// Data structure for the service cards
const servicesData = [
  {
    title: "Android App Development",
    description: "Custom Android applications built with the latest technologies to bring your ideas to life.",
    icon: FaMobileAlt,
    items: ["Native & Hybrid Apps", "Play Store Deployment", "Maintenance & Support"],
  },
  {
    title: "Web Development",
    description: "Responsive and scalable web applications tailored to your business needs.",
    icon: FaGlobe,
    items: ["Responsive Design", "E-commerce Solutions", "Progressive Web Apps"],
  },
  {
    title: "UI/UX Development",
    description: "Beautiful, intuitive user interfaces that enhance user experience and engagement.",
    icon: FaPalette, // Placeholder icon
    items: ["User Research", "Wireframing", "Brand Identity"],
  },
  {
    title: "CRM Software",
    description: "Comprehensive CRM solutions to manage customer relationships and boost productivity.",
    icon: FaBriefcase, // Placeholder icon
    items: ["Custom Development", "Integration Services", "Training & Support"],
  },
  {
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services for modern businesses.",
    icon: FaCloud,
    items: ["AWS, Azure, GCP", "Migration Services", "Performance Tuning"],
  },
  {
    title: "Cybersecurity",
    description: "Protect your business with robust security solutions and best practices.",
    icon: FaLock,
    items: ["Security Audits", "Penetration Testing", "Compliance"],
  },
];

export default function ServicesSection() {
  return (
    // Main container for the service grid
    <section className="services-section">
      <div className="services-container">
        
        {/* Map through the services data to render each card */}
        <div className="services-grid">
          {servicesData.map((service, index) => {
            // Dynamically assign the icon component
            const IconComponent = service.icon; 

            return (
              <div key={index} className="service-card">
                
                {/* Icon and Title Area */}
                <div className="card-header">
                  <div className="card-icon-wrapper">
                    {/* The icon from the data object */}
                    <IconComponent className="service-icon" /> 
                  </div>
                  <h3 className="card-title">{service.title}</h3>
                  <p className="card-description">{service.description}</p>
                </div>
                
                {/* Key Features/Items List */}
                <ul className="card-features">
                  {service.items.map((item, i) => (
                    <li key={i} className="feature-item">
                      <FaCheckCircle className="check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}