import React from 'react';
// Import icons needed for the value propositions and stats
import { FaCheck, FaTrophy, FaBriefcase, FaBolt, FaMagic, FaCogs, FaUser } from 'react-icons/fa';
import './AboutUsSection.css'; // Assuming you'll link the CSS here

const AboutUsSection = () => {
    // Data for the key value propositions on the left
    const propositions = [
        {
            icon: FaMagic, // Placeholder for the 'User-Centric' icon
            title: 'User-Centric Design',
            description: 'Intuitive UI/UX that guarantees user satisfaction and engagement.',
        },
        {
            icon: FaCogs, // Placeholder for the 'Technology' icon
            title: 'Cutting-Edge Technology',
            description: 'Latest frameworks and tools for scalable, robust solutions.',
        },
        {
            icon: FaUser, // Placeholder for the 'Client-Focused' icon
            title: 'Client-Focused Approach',
            description: 'Your success is our priority, every step of the way.',
        },
    ];

    // Data for the key statistics/benefits on the right
    const stats = [
        {
            icon: FaCheck,
            title: '100%',
            subtitle: 'Client Satisfaction',
            iconClass: 'icon-success', // For the green checkmark
        },
        {
            icon: FaTrophy,
            title: '15+',
            subtitle: 'Projects Delivered',
            iconClass: 'icon-trophy', // For the gold trophy
        },
        {
            icon: FaBriefcase,
            title: '24/7',
            subtitle: 'Support Available',
            iconClass: 'icon-support', // For the briefcase
        },
        {
            icon: FaBolt,
            title: 'Fast',
            subtitle: 'Turnaround Time',
            iconClass: 'icon-speed', // For the bolt/lightning
        },
    ];

    return (
        <section className="about-us-section">
            <div className="about-us-container">
                
                {/* 1. LEFT CONTENT: Headline, Text, and Value Propositions */}
                <div className="about-content-left">
                    <div className="about-badge">ABOUT APPDOST</div>
                    
                    <h2 className="about-title">
                        Your Trusted Partner for <br />
                        <span className="digital-transform-highlight">Complete Digital Transformation</span>
                    </h2>
                    
                    <p className="about-text">
                        AppDost is your partner for complete digital transformation. Founded
                        in 2025, we are a full-service IT solutions provider specializing in
                        turning innovative ideas into powerful, market-ready products. Our
                        expertise spans the entire development lifecycle, from intuitive UI/UX
                        design to robust software development.
                    </p>

                    {/* Value Propositions List */}
                    <div className="value-propositions">
                        {propositions.map((prop, index) => (
                            <div key={index} className="prop-item">
                                <prop.icon className="prop-icon" />
                                <div>
                                    <h3 className="prop-title">{prop.title}</h3>
                                    <p className="prop-description">{prop.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="btn-discover">
                        Discover Our Services →
                    </button>
                </div>

                {/* 2. RIGHT CONTENT: Stats and Benefits Grid */}
                <div className="stats-grid-right">
                    {stats.map((stat, index) => {
                        const IconComponent = stat.icon;
                        return (
                            <div key={index} className="stat-card">
                                <IconComponent className={`stat-icon ${stat.iconClass}`} />
                                <div className="stat-value">{stat.title}</div>
                                <div className="stat-subtitle">{stat.subtitle}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default AboutUsSection;