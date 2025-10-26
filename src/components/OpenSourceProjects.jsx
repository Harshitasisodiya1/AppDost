import React from 'react';
import './OpenSourceProjects.css';
import { FaRobot, FaPython, FaBook, FaComments } from 'react-icons/fa'; // Unique icons

const projects = [
    {
        title: 'DeepFake Detection',
        subtitle: 'AI/ML Summer Internship Project',
        description: 'Advanced deep learning model for detecting manipulated media using computer vision and neural networks. Summer internship research project.',
        tags: ['AI/ML', 'Jupyter'],
        colorClass: 'deepfake-card',
        icon: FaRobot,
    },
    {
        title: 'NooBot',
        subtitle: 'Intelligent Python Automation Bot',
        description: 'Smart automation bot built with Python for task scheduling, data processing, and intelligent workflow automation.',
        tags: ['Python', 'Automation'],
        colorClass: 'noobot-card',
        icon: FaPython,
    },
    {
        title: 'EduTools',
        subtitle: 'Educational Web Platform',
        description: 'Collection of educational tools and utilities for students and teachers. Interactive learning resources and study aids.',
        tags: ['HTML/CSS', 'Education'],
        colorClass: 'edutools-card',
        icon: FaBook,
    },
    {
        title: 'Dialogflow Chatbot',
        subtitle: 'Conversational AI Assistant',
        description: 'Intelligent chatbot using Google\'s Dialogflow ES for natural language processing and automated customer support.',
        tags: ['Dialogflow', 'NLP'],
        colorClass: 'dialogflow-card',
        icon: FaComments,
    },
];

export default function OpenSourceProjects() {
    return (
        <section className="open-source-section">
            <div className="open-source-header">
                <h2 className="open-source-title">Open Source & Innovation Projects</h2>
                <p className="open-source-subtitle">
                    Explore our contributions to AI, automation, and educational technology
                </p>
            </div>

            <div className="projects-grid-container">
                {projects.map((project, index) => {
                    const Icon = project.icon;
                    return (
                        <div key={index} className={`project-card ${project.colorClass}`}>
                            
                            {/* Top Icon Area */}
                            <div className="card-top-icon-area">
                                <Icon />
                            </div>

                            {/* Text Content */}
                            <div className="card-content-body">
                                <h3 className="project-title-card">{project.title}</h3>
                                <span className="project-subtitle-card">{project.subtitle}</span>
                                
                                <div className="project-tags-list">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="tech-tag-os">{tag}</span>
                                    ))}
                                </div>
                                
                                <p className="project-description-os">{project.description}</p>
                                
                                {/* Button */}
                                <a href="#github" className="btn-github">
                                    View on GitHub →
                                </a>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
