import React from 'react';
import Alert from './ui/Alert';

const AlertMessage = ({ type = 'info', message, onClose, autoClose = 5000 }) => {
  if (!message) return null;
  return <Alert type={type} message={message} onClose={onClose} autoClose={autoClose} />;
};

export default AlertMessage;
