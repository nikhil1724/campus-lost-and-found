import React from 'react';

const Card = ({ children, className = '', hover = true, ...props }) => {
  return (
    <div className={`card ${hover ? '' : 'no-hover'} ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardHeader = ({ icon, title, subtitle }) => (
  <div className="card-header">
    {icon && <div className="card-icon">{icon}</div>}
    <div>
      {title && <h3 className="card-title">{title}</h3>}
      {subtitle && <p className="card-subtitle">{subtitle}</p>}
    </div>
  </div>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={`card-content ${className}`}>{children}</div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`card-footer ${className}`}>{children}</div>
);

export default Card;
