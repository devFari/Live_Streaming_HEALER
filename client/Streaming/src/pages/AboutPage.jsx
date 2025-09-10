// AboutPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const AboutPage = () => {
  return (
    <>
      <Header title="Sobre o Serviço" />
      <main className="container">
        <section className="section">
          <h2 className="section-title">Sobre o Serviço de Acompanhamento de Exames em Tempo Real</h2>
          <p>Bem-vindo à plataforma de transmissão ao vivo de exames por imagem, uma solução inovadora desenvolvida especialmente para os médicos da Clínica Lucilo Ávila. Nosso objetivo é proporcionar uma maneira prática, segura e eficiente de acompanhar a realização de exames diagnósticos em tempo real, de qualquer local, desde que conectado à VPN da clínica.</p>
          <p>Com essa ferramenta, os médicos podem monitorar os procedimentos à distância, garantindo maior agilidade na avaliação e orientação durante a execução dos exames. Tudo isso com a qualidade e a confiabilidade que a Clínica Lucilo Ávila já oferece, agora com a conveniência do acesso remoto.</p>
        </section>

        <hr />

        <section className="section">
          <h2 className="section-title">Como Funciona?</h2>
          <p>Nossa plataforma utiliza o codificador <strong>J-Tech HDMI to IP</strong>, um equipamento de alta tecnologia que converte o sinal HDMI dos aparelhos de Ressonância em um fluxo de vídeo digital no formato <strong>H.264</strong>, transmitido por meio da rede interna (TCP/IP). Essa solução combina alta definição de imagem (Full HD) com um baixo consumo de banda, garantindo uma transmissão fluída e estável.</p>
          <p>Para acessar o streaming, basta conectar-se à <strong>VPN da clínica</strong> e abrir a interface do serviço em qualquer navegador ou player compatível, como o VLC. A plataforma foi projetada para ser intuitiva, dispensando configurações complexas e permitindo que os médicos foquem no que realmente importa: a análise dos exames.</p>
        </section>

        <hr />

        <section className="section">
          <h2 className="section-title">Benefícios para os Médicos</h2>
          <ul>
            <li><strong>Acompanhamento Remoto em Tempo Real:</strong> Visualize os exames enquanto são realizados, permitindo intervenções rápidas e orientações precisas durante o procedimento. Isso agiliza o diagnóstico e melhora a eficiência do atendimento.</li>
            <li><strong>Praticidade e Facilidade de Uso:</strong> A interface foi desenvolvida pensando na rotina médica, com um design simplificado e funcionalidades que atendem às necessidades específicas dos profissionais. Tudo está organizado para que o acesso ao streaming seja direto e sem complicações.</li>
            <li><strong>Segurança e Confidencialidade:</strong> Todas as transmissões são realizadas exclusivamente pela rede interna da clínica, protegidas pela VPN, garantindo a privacidade e a integridade dos dados dos pacientes.</li>
          </ul>
        </section>

        <hr />

        <section className="section">
          <h2 className="section-title">Responsável Técnico</h2>
          <p>Este serviço foi implementado e é mantido por <strong>Matheus Henrique</strong>, responsável pela área de Suporte e Infraestrutura do Centro de Diagnósticos por Imagem Lucilo Ávila.</p>
          <p>Para dúvidas, sugestões ou suporte técnico, entre em contato:</p>
          <ul>
            <li><strong>E-mail:</strong> <a href="mailto:matheus.henrique@luciloavila.com.br">matheus.henrique@luciloavila.com.br</a></li>
            <li><strong>Telefone/WhatsApp:</strong> <a href="tel:+5581981657761">(81) 98165-7761</a></li>
          </ul>
          <p>Estamos à disposição para garantir que a experiência com a plataforma seja sempre a melhor possível.</p>
        </section>

        <hr />

        <section className="section">
          <h2 className="section-title">Dúvidas Frequentes</h2>
          <p>
            <strong>Não consigo acessar a VPN da clínica?</strong><br />
            Entre em contato com o setor de TI para receber as credenciais e instruções de conexão.
          </p>
          <p>
            <strong>O que fazer se o streaming não carregar?</strong><br />
            Se o problema persistir, contate o suporte técnico.
          </p>
          <p>
            <strong>Posso acessar de qualquer dispositivo?</strong><br />
            Não, a plataforma é compatível apenas com computadores e desde que conectados à VPN.
          </p>
          <p>
            Com essa ferramenta, a Clínica Lucilo Ávila reforça seu compromisso com a inovação e a excelência no atendimento, proporcionando aos senhores médicos mais recursos para um diagnóstico ágil e preciso.
          </p>
        </section>
        
        <Link to="/" className="button">Voltar para a Página Inicial</Link>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;