// src/NotFound.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './NotFound.css'; // Import the custom CSS for styling

const NotFound = () => {
    const navigate = useNavigate();

  const handleRedirect = () => {
    navigate('/'); // Navigate to the login page
  };

  return (
    <div className="not-found-container">
      <h1 className="not-found-title">Oops! Page Not Found</h1>
      <p className="not-found-message">
        We couldn't find the page you're looking for.
      </p>
      <button className="not-found-button" onClick={handleRedirect}>
        Go to Login
      </button>
    </div>
  );
};

export default NotFound;
