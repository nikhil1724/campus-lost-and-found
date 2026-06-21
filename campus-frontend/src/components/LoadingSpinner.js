import React from 'react';
import Spinner from './ui/Spinner';

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return <Spinner size="lg" centered message={message} />;
};

export default LoadingSpinner;
