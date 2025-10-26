import React from 'react';
import './FeaturedProjects.css';
import { FaPlayCircle, FaGlobe, FaStar } from 'react-icons/fa'; // Added star for featured badge

// Enhanced projects data
const projectsData = [
    {
        category: 'AI-Powered Educational Platform',
        title: 'BEU Mate - Bihar Engineering',
        description: 'An AI-powered study companion for B.Tech students offering personalized learning, career guidance, and placement preparation.',
        imageUrl: 'https://tpssoft.com/wp-content/uploads/2023/07/education-platform.jpg',
        technologies: ['React Native', 'Node.js', 'AI/ML'],
        teamSize: '5 Members',
        duration: '6 Months',
        badges: ['Featured', 'AI'],
        buttons: [
            { label: 'Play Store', icon: FaPlayCircle, url: '#', primary: true },
            { label: 'Website', icon: FaGlobe, url: '#', primary: false },
        ]
    },
    {
        category: 'Educational Platform',
        title: 'Devskillquest',
        description: 'Interactive learning platform for aspiring developers to master coding skills through projects, challenges, and more.',
        imageUrl: 'https://img.freepik.com/premium-photo/online-education-platform-concept-man-sit-stack-books-access-education-platform_1029476-66441.jpg?w=2000',
        technologies: ['Next.js', 'TypeScript', 'PostgreSQL'],
        teamSize: '4 Members',
        duration: '4 Months',
        badges: ['New'],
        buttons: [
            { label: 'Website', icon: FaGlobe, url: '#', primary: false },
        ]
    },
    {
        category: 'Wedding Planning Portal',
        title: 'The Weddings Chapter',
        description: 'Premium wedding planning platform connecting couples with top vendors, venues, and services.',
        imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.tBZqoUTdVygtTMemfyHk1gHaFQ?rs=1&pid=ImgDetMain&o=7&rm=3',
        technologies: ['PHP', 'Laravel', 'MySQL'],
        teamSize: '6 Members',
        duration: '8 Months',
        badges: ['Featured', 'Web'],
        buttons: [
            { label: 'Website', icon: FaGlobe, url: '#', primary: false },
        ]
    },
];

export default function FeaturedProjects() {
    return (
        <section className="projects-section">
            <div className="projects-header">
                <h2 className="projects-title">Our Featured Projects</h2>
                <p className="projects-subtitle">
                    Real solutions for real businesses - explore our successful projects
                </p>
            </div>

            <div className="projects-grid-container">
                {projectsData.map((project, index) => (
                    <div key={index} className="project-card">
                        
                        {/* Image Area */}
                        <div className="project-image-area">
                            <img 
                                src={project.imageUrl} 
                                alt={project.title} 
                                className="project-image"
                            />
                            {/* Badges */}
                            <div className="project-badges">
                                {project.badges?.map((badge, i) => (
                                    <span key={i} className="badge">{badge} <FaStar className="badge-icon" /></span>
                                ))}
                            </div>
                        </div>
                        
                        <div className="card-content-body">
                            <span className="project-category">{project.category}</span>
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-description">{project.description}</p>
                            <p className="project-meta"><strong>Team:</strong> {project.teamSize} | <strong>Duration:</strong> {project.duration}</p>
                        </div>
                        
                        {/* Technology Tags */}
                        <div className="project-tags">
                            {project.technologies.map((tag, i) => (
                                <span key={i} className="tech-tag">{tag}</span>
                            ))}
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="project-buttons">
                            {project.buttons.map((button, i) => {
                                const Icon = button.icon;
                                return (
                                    <a 
                                        key={i} 
                                        href={button.url} 
                                        className={button.primary ? 'btn-project-primary' : 'btn-project-secondary'}
                                    >
                                        {button.icon && <Icon className="button-icon" />}
                                        {button.label}
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
            
            {/* View All Projects Button */}
            <div className="view-all-container">
                <button className="btn-view-all">
                    View All Projects →
                </button>
            </div>
        </section>
    );
}
