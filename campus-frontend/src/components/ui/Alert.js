import React, { useState, useEffect, useCallback } from 'react';

const Alert = ({ type = 'info', message, onClose, autoClose = 5000 }) => {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = useCallback(() => {
    setIsVisible(false);
    onClose?.();
  }, [onClose]);

  useEffect(() => {
    if (autoClose && isVisible) {
      const timer = setTimeout(() => {
        handleClose();
      }, autoClose);
      return () => clearTimeout(timer);
    }
  }, [autoClose, isVisible, handleClose]);

  if (!isVisible) return null;

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  return (
    <div className={`alert alert-${type}`}>
      <span className="alert-icon">{icons[type]}</span>
      <div className="alert-content">{message}</div>
      <button className="alert-close" onClick={handleClose} aria-label="Close alert">
        ✕
      </button>
    </div>
  );
};

export default Alert;
