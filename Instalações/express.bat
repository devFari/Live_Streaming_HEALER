@echo off
set "targetDir=C:\CDLA_stremingRM"

echo Verificando se a pasta existe...
if not exist "%targetDir%" (
    echo A pasta nao existe. Criando agora...
    mkdir "%targetDir%"
    if errorlevel 1 (
        echo Nao foi possivel criar a pasta. Verifique as permissoes.
        pause
        exit /b
    )
) else (
    echo A pasta ja existe.
)

echo.
echo Entrando na pasta %targetDir%...
cd /d "%targetDir%"
if errorlevel 1 (
    echo Nao foi possivel entrar na pasta.
    pause
    exit /b
)

echo.
echo Iniciando a instalacao do Node.js e Express.js...
echo Isso pode levar alguns minutos.

echo.
echo Instalando o Express.js...
npm install express

echo.
echo Instalacao concluida!
echo Pressione qualquer tecla para sair.
pause