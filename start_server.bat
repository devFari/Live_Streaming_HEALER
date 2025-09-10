@echo off
title Servidor Frontend
echo Iniciando o servidor Node.js...
start /B node server.js
timeout /t 2 > nul
start "Página Inicial" http://localhost:3000
echo Servidor iniciado e pagina aberta.
exit