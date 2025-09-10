// Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-links">
        <Link to="/sobre">Sobre</Link>
        <a href="https://www.linkedin.com/in/matheus-henrique-gpti/" target="_blank" rel="noopener noreferrer">
          Contato
        </a>
        <Link to="/politica-de-privacidade">Política de Privacidade</Link>
      </div>
      <p className="footer-copyright">
        &copy; produced by{' '}
        <a href="https://www.linkedin.com/in/matheus-henrique-gpti/" target="_blank" rel="noopener noreferrer">
          DevFari
        </a>
      </p>
    </footer>
  );
};

export default Footer;