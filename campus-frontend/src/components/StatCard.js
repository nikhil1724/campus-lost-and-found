import React from 'react';

const StatCard = ({ icon, title, value, description, trend, trendUp, gradient = 'grad-blue' }) => {
    return (
        <div className={`stat-card ${gradient}`}>
            <div className="stat-header">
                <div className="stat-icon-box">
                    {icon}
                </div>
                {trend && (
                    <div className={`stat-trend ${trendUp ? 'up' : 'down'}`}>
                        {trendUp ? '↑' : '↓'} {trend}
                    </div>
                )}
            </div>
            
            <div>
                <p className="stat-name">{title}</p>
                <div className="stat-value">{value}</div>
                <p className="stat-description">{description}</p>
            </div>
        </div>
    );
};

export default StatCard;
