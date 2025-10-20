# Reconhecimento Facial - Investe.ai

Sistema de autenticacao facial para plataforma de investimentos.

## Instalacao

install.bat
start.bat

Abra index.html no Live Server.

## Uso

Registro: Registrar Rosto > Digite nome > Capture
Login: Login Facial > Capture > Aguarde 2s

## Arquitetura

Backend: Python 3.13 + Flask + OpenCV
Frontend: JavaScript + WebRTC
API: porta 5000

## Arquivos

api_server.py - Servidor Flask
face_integration.js - Integracao facial
script.js - Logica principal
index.html - Interface
usuarios_registrados.json - Dados
dados_rostos.pkl - Modelo
rostos_registrados/ - Imagens
logs_acesso/ - Logs

## API

POST /registrar - Cadastrar
POST /autenticar - Login
GET /status - Status
GET /usuarios - Listar

## Tecnologias

Python, Flask, OpenCV, NumPy
JavaScript, HTML5, CSS3, WebRTC

## Problemas

Camera nao inicia: Permissoes navegador
Servidor nao inicia: Porta 5000 ocupada
Reconhecimento falha: Melhore iluminacao

Sprint 4 - IoT
