import React from 'react';
import './DevelopmentProcess.css';
const processSteps = [
    {
        number: 1,
        title: 'Discovery & Planning',
        description: 'We deep dive into your requirements, understand your business goals, analyze competitors, and create a comprehensive project roadmap with clear milestones.',
    },
    {
        number: 2,
        title: 'Design & Prototype',
        description: 'Our design team creates intuitive wireframes, stunning UI mockups, and interactive prototypes that bring your vision to life before development begins.',
    },
    {
        number: 3,
        title: 'Development & Testing',
        description: 'Expert developers write clean, scalable code while our QA team performs rigorous testing to ensure flawless functionality across all devices and platforms.',
    },
    {
        number: 4,
        title: 'Deployment & Support',
        description: 'We handle the complete deployment process and provide ongoing maintenance, updates, and 24/7 technical support to keep your solution running smoothly.',
    },
];

export default function DevelopmentProcess() {
    return (
        <section className="process-section">
            <div className="process-header">
                <h2 className="process-title">Our Development Process</h2>
                <p className="process-subtitle">
                    A proven methodology that ensures quality, efficiency, and client satisfaction
                </p>
            </div>

            <div className="process-timeline-container">
                {processSteps.map((step, index) => (
                    <div key={index} className="timeline-item">
                        
                        {/* The numbered circle */}
                        <div className="timeline-number-wrapper">
                            <span className="timeline-number">{step.number}</span>
                        </div>
                        
                        {/* The Content Card */}
                        <div className="timeline-card">
                            <h3 className="card-title">{step.title}</h3>
                            <p className="card-description">{step.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}