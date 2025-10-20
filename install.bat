@echo off
echo ============================================================
echo INSTALACAO DO SISTEMA DE RECONHECIMENTO FACIAL INVESTE.AI
echo ============================================================
echo.

echo [1/5] Verificando Python...
python --version
if errorlevel 1 (
    echo ERRO: Python nao encontrado. Instale Python 3.7+ primeiro.
    pause
    exit /b 1
)
echo Python OK!
echo.

echo [2/5] Criando ambiente virtual...
python -m venv .venv
if errorlevel 1 (
    echo ERRO: Falha ao criar ambiente virtual.
    pause
    exit /b 1
)
echo Ambiente virtual criado!
echo.

echo [3/5] Ativando ambiente virtual e instalando dependencias...
call .venv\Scripts\activate.bat
pip install --upgrade pip
pip install -r requirements.txt
if errorlevel 1 (
    echo ERRO: Falha ao instalar dependencias.
    pause
    exit /b 1
)
echo Dependencias instaladas!
echo.

echo [4/5] Criando estrutura de diretorios...
if not exist "rostos_registrados" mkdir rostos_registrados
if not exist "logs_acesso" mkdir logs_acesso
echo Diretorios criados!
echo.

echo [5/5] Instalacao concluida com sucesso!
echo.
echo ============================================================
echo COMO EXECUTAR:
echo   1. Execute: start.bat
echo   2. Abra navegador em: http://localhost:5000
echo ============================================================
echo.
pause
