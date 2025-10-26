import React from 'react';
import './StatisticsBar.css';
import {
    FaLaptop,
    FaMobileAlt,
    FaBullseye,
    FaRocket,
} from 'react-icons/fa'; // Assuming you use react-icons

const statsData = [
    {
        value: '10+',
        label: 'WEB PROJECTS',
        icon: FaLaptop,
        colorClass: 'color-indigo',
    },
    {
        value: '4+',
        label: 'ANDROID APPS',
        icon: FaMobileAlt,
        colorClass: 'color-purple',
    },
    {
        value: '1',
        label: 'CRM PROJECT',
        icon: FaBullseye,
        colorClass: 'color-red',
    },
    {
        value: '2025',
        label: 'FOUNDED YEAR',
        icon: FaRocket,
        colorClass: 'color-pink',
    },
];

export default function StatisticsBar() {
    return (
        <section className="statistics-section">
            <div className="stats-card-wrapper">
                {statsData.map((stat, index) => {
                    const IconComponent = stat.icon;
                    return (
                        <div key={index} className="stat-item">
                            <div className="stat-icon-container">
                                <IconComponent className={`stat-icon ${stat.colorClass}`} />
                            </div>
                            <p className={`stat-value ${stat.colorClass}`}>{stat.value}</p>
                            <p className="stat-label">{stat.label}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}