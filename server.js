const express = require('express');
const { exec } = require('child_process');
const path = require('path');

const app = express();
const port = 3000;

// Serve os arquivos estáticos do seu frontend a partir da pasta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Rota para executar os arquivos .bat
app.get('/run-bat/:filename', (req, res) => {
    const filename = req.params.filename;
    
    // Constrói o caminho completo para o arquivo na pasta 'scripts'
    const batPath = path.join(__dirname, 'scripts', filename);

    console.log(`Tentando executar: ${batPath}`);

    // A nova linha de comando usa 'start' com o parâmetro '/B' para não abrir uma nova janela
    exec(`start "" /B "${batPath}"`, (error, stdout, stderr) => {
        if (error) {
            console.error(`Erro ao executar o arquivo .bat: ${error.message}`);
            res.status(500).json({ success: false, message: `Erro ao executar o arquivo ${filename}.` });
            return;
        }
        // ... o restante do código permanece o mesmo
    });
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});