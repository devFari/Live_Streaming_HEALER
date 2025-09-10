# 🏥 Serviço de Streaming de Exames em Tempo Real - HEALER

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## 🌟 Visão Geral
Plataforma que permite aos médicos da **HEALER** acompanhar exames de ressonância magnética em tempo real diretamente de qualquer local com acesso à VPN.

**Principais benefícios:**
- Monitoramento remoto durante procedimentos
- Agilidade na avaliação e orientação
- Qualidade superior de diagnóstico
- Segurança garantida por VPN dedicada

"Com essa ferramenta, os médicos podem monitorar os procedimentos à distância, garantindo maior agilidade na avaliação e orientação durante a execução dos exames."

## 🛠️ Como Funciona
1. **Captura de Imagem**: Sinal HDMI dos aparelhos de RM convertido para IP pelo codificador J-Tech
2. **Codificação**: Conversão para formato H.264 com eficiência de banda
3. **Transmissão**: Fluxo de vídeo Full HD pela rede interna via TCP/IP
4. **Acesso Médico**: Visualização via navegador ou VLC após conexão VPN

**Tecnologia Chave**: Codificador J-Tech HDMI to IP (Full HD, H.264, baixo consumo de banda)

## 📂 Estrutura do Projeto

```markdown

| Pasta/Arquivo                      | Tipo        | Descrição                          |
|------------------------------------|-------------|------------------------------------|
| `Instalações/`                     | Diretório   | Scripts de instalação              |
| ├── `express.bat`                  | Executável  | Instala o Express                  |
| └── `Dowload Node.lnk`             | Atalho      | Download do Node.js                |
| `public/`                          | Diretório   | Interface do usuário               |
| ├── `imagens/`                     | Diretório   | Ativos visuais                     |
| ├── `index.html`                   | HTML        | Tela inicial                       |
| ├── `inicial.html`                 | HTML        | Painel principal                   |
| ├── `Política_de_Privacidade.html` | HTML        | Política de privacidade            |
| ├── `script.js`                    | JavaScript  | Lógica frontend                    |
| ├── `sobre.html`                   | HTML        | Informações do serviço             |
| └── `style.css`                    | CSS         | Estilos principais                 |
| `script/`                          | Diretório   | Scripts por unidade                |
| ├── `startRMCF.bat`                | Executável  | Streaming - Casa Forte             |
| ├── `startRMCentro1.bat`           | Executável  | Streaming - Centro (RM 01)         |
| ├── `startRMCentro2.bat`           | Executável  | Streaming - Centro (RM 02)         |
| ├── `startRMITC.bat`               | Executável  | Streaming - ITC                    |
| └── `startRMPiedade.bat`           | Executável  | Streaming - Piedade                |
| `package.json`                     | JSON        | Dependências do projeto            |
| `package-lock.json`                | JSON        | Versões exatas das dependências    |
| `README.md`                        | Markdown    | Documentação do projeto            |
| `server.js`                        | JavaScript  | Servidor Node.js principal         |
| `start_server.bat`                 | Executável  | Inicializador do serviço           |

```

## ✨ Benefícios para Médicos
- ✅ **Acompanhamento remoto em tempo real**  
- ✅ **Interface intuitiva** sem complexidades  
- ✅ **Segurança garantida** via VPN da clínica  
- ✅ **Qualidade Full HD** para avaliação precisa  
- ✅ **Multiunidade** (5 estações de RM disponíveis)  

## ⚙️ Pré-requisitos
- Conexão à VPN
- Node.js v18.x+
- VLC Media Player

## 🚀 Instalação e Uso
1. Execute o atalho **`start_server.bat`** na área de trabalho
2. Selecione a unidade desejada na interface
3. Acompanhe o exame em tempo real
4. Para desenvolvedores:

**Para desenvolvedores:**
```bash
# Clonar repositório
git clone https://github.com/devFari/CDLA_streamingRM.git

# Instalar dependências
npm install

# Iniciar servidor
node server.js
```

## ❓ Dúvidas Frequentes
🔒 Não consigo acessar a VPN
Contate o setor de TI para credenciais: (00) 90000-00000

**📺 O streaming não carrega**
Verifique sua conexão com a VPN
Confira se o serviço está ativo
Se persistir: matheus.henrique@luciloavila.com.br

**📱 Posso acessar por celular?**
Não, apenas computadores conectados à VPN por questões de segurança

**👨💻 Responsável Técnico**
Matheus Henrique
Suporte e Infraestrutura - HEALER

📧 matheushnfarias@gmail.com
📞 (00) 90000-00000

## 🔄 Fluxo de Trabalho

```mermaid
graph TD
    A[Médico] -->|Conecta via VPN| B(Servidor CDLA)
    B --> C{Seleciona Unidade}
    C --> D[RM Casa Forte]
    C --> E[RM Centro 01]
    C --> F[RM Centro 02]
    C --> G[RM ITC]
    C --> H[RM Piedade]
    D --> I[Transmissão ao vivo]
    E --> I
    F --> I
    G --> I
    H --> I
    I --> J[Visualização no Navegador]
```

## 🔐 Política de Segurança
Transmissões criptografadas

Acesso restrito à VPN

Nenhum dado armazenado

Auditoria de acesso permanente

## 💡 Tecnologias Utilizadas
Frontend: HTML5, CSS3, JavaScript

Backend: Node.js, Express

Ferramentas: VS Code, GitHub, Gemini AI

Protocolos: TCP/IP, RTSP
