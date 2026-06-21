import React from 'react';

const QuickActionCard = ({ icon, title, description, buttonText, onClick }) => {
    return (
        <div className="quick-action-card">
            <div className="action-icon">
                {icon}
            </div>
            <h3 className="action-title">{title}</h3>
            <p className="action-description">{description}</p>
            <button className="action-button" onClick={onClick}>
                {buttonText}
            </button>
        </div>
    );
};

export default QuickActionCard;
