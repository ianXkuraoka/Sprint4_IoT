@echo off
echo ============================================================
echo INICIANDO SERVIDOR INVESTE.AI + RECONHECIMENTO FACIAL
echo ============================================================
echo.

if not exist ".venv\Scripts\python.exe" (
    echo ERRO: Ambiente virtual nao encontrado!
    echo Execute primeiro: install.bat
    echo.
    pause
    exit /b 1
)

echo Ativando ambiente virtual...
call .venv\Scripts\activate.bat

echo.
echo Servidor sera iniciado em: http://localhost:5000
echo.
echo Pressione Ctrl+C para parar o servidor
echo.
echo ============================================================

.venv\Scripts\python.exe api_server.py
