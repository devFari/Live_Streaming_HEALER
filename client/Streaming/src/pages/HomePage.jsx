// HomePage.jsx
import React from 'react';
import Card from './Card';
import Footer from './Footer';

const HomePage = () => {
  return (
    <>
      <header className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Streaming CDLA<br />Ressonância Magnética<br />para Médicos
          </h1>
          <a href="tel:+5581981657761" className="button">
            Suporte
          </a>
        </div>
        <div className="hero-image-container">
          <img src="/imagens/ggg.png" alt="Exame de ressonância magnética do cérebro" className="hero-image" />
        </div>
      </header>

      <main className="container">
        <section className="section">
          <h2 className="section-title">Exames ao Vivo</h2>
          <div className="card-grid">
            <Card imageSrc="/imagens/1.png" imageAlt="Exame do paciente 1" title="RM Casa Forte" script="startRMCF.bat" />
            <Card imageSrc="/imagens/2.png" imageAlt="Exame de RM da coluna" title="RM ITC" script="startRMITC.bat" />
            <Card imageSrc="/imagens/3.png" imageAlt="Exame de RM do tornozelo" title="RM Piedade" script="startRMPiedade.bat" />
            <Card imageSrc="/imagens/4.png" imageAlt="Exame de RM do tornozelo" title="RM Centro 01" script="startRMCentro1.bat" />
            <Card imageSrc="/imagens/5.png" imageAlt="Exame de RM do tornozelo" title="RM Centro 02" script="startRMCentro2.bat" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default HomePage;