// PrivacyPolicyPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const PrivacyPolicyPage = () => {
  return (
    <>
      <Header title="Política de Privacidade" />
      <main className="container">
        <section className="section">
          <h2 className="section-title">LGPD – Lei Geral de Proteção de Dados (Lei nº 13.709/2018)</h2>
          <p>A Lei Geral de Proteção de Dados, ou LGPD, estabelece regras sobre como dados pessoais devem ser tratados por empresas e órgãos públicos, visando a proteção dos direitos fundamentais de liberdade e de privacidade e o livre desenvolvimento da personalidade da pessoa natural.</p>
          <ul>
            <li>Dados Pessoais Sensíveis: A LGPD protege de forma mais rigorosa dados sensíveis, como dados de saúde, biométricos e genéticos.</li>
            <li>Bases Legais para o Tratamento de Dados: Os dados podem ser tratados com o consentimento do titular. Também é permitido o tratamento para proteger a vida ou a saúde do titular ou de terceiros, ou para a tutela da saúde em procedimentos realizados por profissionais e serviços de saúde.</li>
            <li>Restrições ao Tratamento de Dados Sensíveis: O tratamento de dados sensíveis só é permitido em casos específicos. O compartilhamento desses dados com fins econômicos é proibido, a menos que esteja vinculado à prestação de serviços de saúde.</li>
            <li>Direitos do Titular: Todo titular dos dados tem direito a acessar, corrigir, apagar e portar seus dados, além de revogar o consentimento e saber como seus dados são usados.</li>
            <li>Princípios: A lei é guiada por princípios como boa-fé, finalidade, adequação, necessidade, transparência, segurança e prevenção.</li>
            <li>Sanções por Infrações: A lei prevê sanções como advertência, multa (até 2% do faturamento anual, limitada a R$ 50 milhões), bloqueio e eliminação de dados.</li>
          </ul>
        </section>

        <section className="section">
          <h2 className="section-title">Outras Legislações e Normativas Aplicáveis</h2>
          <ul>
            <li>Código Penal (Art. 154): É considerado crime revelar um segredo profissional.</li>
            <li>Código Penal (Art. 269): O profissional de medicina é obrigado a notificar doenças de notificação compulsória.</li>
            <li>Resolução do CFM nº 1.605/2000: Um médico não pode revelar o conteúdo de um prontuário sem o consentimento do paciente. Em casos de notificação compulsória, a comunicação deve ser feita apenas às autoridades competentes, sem a divulgação do prontuário.</li>
            <li>Código de Ética Médica (Art. 85): O médico tem o dever de proteger o sigilo do paciente e garantir que sua equipe também o faça.</li>
            <li>Constituição Federal (Art. 5º, X): A intimidade, a vida privada, a honra e a imagem das pessoas são invioláveis.</li>
            <li>Declaração de Helsinque: Em pesquisas clínicas, é exigido o consentimento formal, livre e esclarecido do paciente, e seu bem-estar deve ser priorizado.</li>
          </ul>
        </section>
        
        <Link to="/" className="button">Voltar para a Página Inicial</Link>
      </main>
      <Footer />
    </>
  );
};

export default PrivacyPolicyPage;