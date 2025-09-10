// Header.jsx
import React from 'react';

const Header = ({ title }) => {
  return (
    <header className="hero">
      <div className="hero-content">
        <h1 className="hero-title">{title}</h1>
      </div>
    </header>
  );
};

export default Header;