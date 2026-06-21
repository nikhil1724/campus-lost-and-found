import React from 'react';

const Spinner = ({ size = 'md', centered = false, message = '' }) => {
  const sizeClasses = {
    sm: 'spinner',
    md: 'spinner',
    lg: 'spinner spinner-lg',
  };

  const containerClass = centered ? 'spinner-center' : '';

  return (
    <div className={containerClass}>
      <div className={sizeClasses[size]} />
      {message && <p style={{ marginLeft: '12px' }}>{message}</p>}
    </div>
  );
};

export default Spinner;
