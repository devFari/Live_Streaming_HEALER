// Card.jsx
import React from 'react';

const Card = ({ imageSrc, imageAlt, title, script }) => {
  const handleButtonClick = () => {
    // Ação para o botão, como executar um script ou navegar
    // Por enquanto, apenas um alerta para demonstrar a funcionalidade
    alert(`Iniciando a transmissão de ${title}...`);
    console.log(`Script a ser executado: ${script}`);
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-logo">Streaming RM-CDLA</div>
        <img src={imageSrc} alt={imageAlt} className="card-image" />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <button onClick={handleButtonClick} className="button button-card">
          Entrar na Transmissão
        </button>
      </div>
    </div>
  );
};

export default Card;