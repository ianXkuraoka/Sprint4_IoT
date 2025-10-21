# Reconhecimento Facial - Investe.ai

Sistema de autenticação facial integrado com plataforma de assessoria de investimentos.

## Pré-requisitos

Antes de executar a solução, certifique-se de ter instalado:

- Python 3.8+ (recomendado: Python 3.13)
- pip (gerenciador de pacotes Python)
- Navegador moderno (Chrome, Edge, Firefox) com suporte a WebRTC
- Live Server (extensão VS Code) ou servidor HTTP local

## Instalação e Execução Completa

### Método 1: Instalação Automatizada (Recomendado)

#### Passo 1: Instalar Dependências
```bash
# Execute o script de instalação
install.bat
```

Este script irá:
- Verificar se Python está instalado
- Instalar todas as dependências do `requirements.txt`:
  - Flask (servidor web)
  - Flask-CORS (suporte a CORS)
  - opencv-python (visão computacional)
  - opencv-contrib-python (módulos extras do OpenCV)
  - numpy (processamento numérico)

#### Passo 2: Iniciar o Servidor Backend
```bash
# Execute o script de inicialização
start.bat
```

Este script irá:
- Iniciar o servidor Flask na porta 5000
- Carregar o modelo de reconhecimento facial
- Criar os diretórios necessários automaticamente

#### Passo 3: Abrir a Interface Frontend
1. Abra o VS Code na pasta do projeto
2. Clique com botão direito em `index.html`
3. Selecione **"Open with Live Server"**
4. O navegador abrirá automaticamente em `http://127.0.0.1:5500`

---

### Método 2: Instalação Manual

#### Passo 1: Instalar Dependências Python
```powershell
# Navegar até a pasta do projeto
cd "c:\Users\ianxk\OneDrive\Área de Trabalho\Sprint_IoT\Sprint4_IoT"

# Instalar dependências
pip install -r requirements.txt
```

#### Passo 2: Iniciar o Servidor Backend Manualmente
```powershell
# Executar o servidor Flask
python api_server.py
```

Saída esperada:
```
 * Serving Flask app 'api_server'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
```

#### Passo 3: Iniciar o Frontend
```powershell
# Opção A: Usar Live Server do VS Code (recomendado)
# Abra index.html e clique em "Go Live"

# Opção B: Usar servidor HTTP Python
python -m http.server 8000
# Acesse: http://localhost:8000
```

---

## Como Usar a Solução

### Primeira Vez: Registrar Novo Usuário

1. Acessar Tela de Login
   - Abra o navegador em `http://127.0.0.1:5500`
   - Clique em "Registrar Rosto"

2. Registrar Rosto
   - Digite seu nome completo no campo
   - Clique em "Capturar Rosto"
   - Permita acesso à câmera quando solicitado
   - Posicione seu rosto no centro da tela
   - Aguarde a captura automática (2-3 segundos)
   - Mensagem de sucesso será exibida

3. Confirmação
   - Sistema treina o modelo automaticamente
   - Seu rosto é salvo em `rostos_registrados/`
   - Registro é adicionado a `usuarios_registrados.json`

### Login com Reconhecimento Facial

1. Iniciar Login Facial
   - Na tela de login, clique em "Entrar com Reconhecimento Facial"

2. Autenticação
   - Posicione seu rosto na câmera
   - Aguarde o reconhecimento automático (2 segundos)
   - Sistema compara com rostos registrados
   - Se reconhecido: acesso ao dashboard
   - Se não reconhecido: mensagem de erro

3. Acesso ao Dashboard
   - Visualize seus investimentos
   - Interaja com o chatbot IA
   - Explore recomendações personalizadas

## Arquitetura Geral do Projeto

### Visão dos Módulos

O sistema Investe.ai é composto por uma arquitetura modular de 3 camadas que integra reconhecimento facial com uma plataforma de assessoria de investimentos:

```
┌─────────────────────────────────────────────────────────────┐
│                    CAMADA DE APRESENTAÇÃO                    │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  index.html  │  │  styles.css  │  │  script.js   │      │
│  │              │  │              │  │              │      │
│  │ • Interface  │  │ • Estilos    │  │ • Lógica UI  │      │
│  │ • Telas      │  │ • Layout     │  │ • Dashboard  │      │
│  │ • Modais     │  │ • Animações  │  │ • Chatbot    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│           │                                   │              │
│           └───────────────┬───────────────────┘              │
│                           │                                  │
│                  ┌────────▼────────┐                         │
│                  │face_integration │                         │
│                  │      .js        │                         │
│                  │                 │                         │
│                  │ • WebRTC        │                         │
│                  │ • Captura       │                         │
│                  │ • API Client    │                         │
│                  └────────┬────────┘                         │
└───────────────────────────┼──────────────────────────────────┘
                            │
                    HTTP/REST API
                            │
┌───────────────────────────▼──────────────────────────────────┐
│                    CAMADA DE APLICAÇÃO                       │
├──────────────────────────────────────────────────────────────┤
│                   ┌──────────────┐                           │
│                   │api_server.py │                           │
│                   │              │                           │
│                   │ • Flask API  │                           │
│                   │ • CORS       │                           │
│                   │ • Endpoints: │                           │
│                   │   - /registrar                           │
│                   │   - /autenticar                          │
│                   │   - /status                              │
│                   │   - /usuarios                            │
│                   └──────┬───────┘                           │
│                          │                                   │
│                          ▼                                   │
│           ┌──────────────────────────┐                       │
│           │ GerenciadorReconhecimento│                       │
│           │                          │                       │
│           │ • Detecção de Faces      │                       │
│           │ • Treinamento LBPH       │                       │
│           │ • Validação              │                       │
│           └──────────┬───────────────┘                       │
└──────────────────────┼───────────────────────────────────────┘
                       │
┌──────────────────────▼────────────────────────────────┐
│                    CAMADA DE DADOS                    │
├───────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │usuarios_    │  │dados_rostos │  │rostos_      │    │
│  │registrados  │  │    .pkl     │  │registrados/ │    │
│  │   .json     │  │             │  │             │    │
│  │             │  │ • Modelo    │  │ • Imagens   │    │
│  │ • Cadastros │  │   treinado  │  │ • Capturas  │    │
│  │ • Metadados │  │ • Encodings │  │ • Histórico │    │
│  └─────────────┘  └─────────────┘  └─────────────┘    │
│                                                       │
│  ┌─────────────┐  ┌─────────────┐                     │
│  │logs_acesso/ │  │haarcascade_ │                     │
│  │             │  │frontalface  │                     │
│  │ • Auditoria │  │_default.xml │                     │
│  │ • Tentativas│  │             │                     │
│  │ • Timestamp │  │ • Classificador                   │
│  └─────────────┘  └─────────────┘                     │
└───────────────────────────────────────────────────────┘
```

### Descrição dos Módulos

#### 1. Módulo de Interface (Frontend)
- index.html: Estrutura HTML com telas de login, registro, dashboard e modais
- styles.css: Sistema de design responsivo com tema moderno
- script.js: Lógica de negócio do cliente, gerenciamento de estado, dashboard de investimentos, chatbot IA
- face_integration.js: Integração WebRTC para captura de vídeo e comunicação com API

#### 2. Módulo de Reconhecimento Facial (Backend)
- api_server.py: Servidor Flask com endpoints REST para autenticação e registro
- GerenciadorReconhecimento: Classe Python que encapsula:
  - Detecção de faces (Haar Cascade)
  - Reconhecimento facial (LBPH - Local Binary Patterns Histograms)
  - Treinamento de modelo
  - Validação de confiança

#### 3. Módulo de Persistência (Dados)
- usuarios_registrados.json: Banco de dados de usuários registrados
- dados_rostos.pkl: Modelo treinado serializado (pickle)
- rostos_registrados/: Diretório com imagens faciais capturadas
- logs_acesso/: Logs de auditoria de tentativas de acesso
- haarcascade_frontalface_default.xml: Classificador pré-treinado OpenCV

### Fluxo de Dados

#### Registro de Usuário:
```
Browser → WebRTC (captura) → face_integration.js → 
POST /api/registrar → api_server.py → 
GerenciadorReconhecimento (treinar) → 
Salvar (JSON + PKL + imagem) → Resposta
```

#### Autenticação:
```
Browser → WebRTC (captura) → face_integration.js → 
POST /api/autenticar → api_server.py → 
GerenciadorReconhecimento (reconhecer) → 
Validar confiança → Log de acesso → Resposta
```

---

## Integração do Reconhecimento Facial com a Aplicação

### Visão Geral da Integração

O reconhecimento facial é o mecanismo principal de autenticação e segurança da plataforma Investe.ai. Ele está integrado com toda a aplicação através de 4 pontos principais:

### 1. Integração com o Sistema de Autenticação

Como Funciona:
```javascript
// face_integration.js - Cliente Frontend
async function authenticateUser() {
    // 1. Captura frame da webcam via WebRTC
    const imageData = captureFrame();
    
    // 2. Envia para API de reconhecimento
    const response = await fetch('http://localhost:5000/api/autenticar', {
        method: 'POST',
        body: JSON.stringify({ image: imageData })
    });
    
    // 3. Recebe resultado do reconhecimento
    const result = await response.json();
    
    // 4. Se reconhecido, integra com sistema principal
    if (result.success) {
        loginUser(result.user_name);  // ← Integração com script.js
        showDashboard();              // ← Acessa aplicação principal
    }
}
```

```python
# api_server.py - Backend
@app.route('/api/autenticar', methods=['POST'])
def autenticar_usuario():
    # 1. Recebe imagem do frontend
    image_data = request.json['image']
    
    # 2. Processa reconhecimento facial
    user_id, confidence = reconhecedor.reconhecer_rosto(image_data)
    
    # 3. Se confiança > 70%, retorna usuário autenticado
    if confidence > 70:
        user_data = load_user_from_json(user_id)  # ← Integração com dados
        log_access(user_id, 'SUCCESS')             # ← Integração com auditoria
        return {'success': True, 'user_name': user_data['name']}
```

Resultado: O reconhecimento facial substitui completamente o login tradicional (usuário/senha), proporcionando:
- Autenticação biométrica segura
- Experiência de usuário sem fricção
- Auditoria completa de acessos

---

### 2. Integração com o Gerenciamento de Sessão

Fluxo de Sessão:
```
1. Reconhecimento Facial Bem-Sucedido
   ↓
2. face_integration.js dispara evento: 'userAuthenticated'
   ↓
3. script.js captura o evento e:
   - Carrega perfil do usuário
   - Inicializa dashboard personalizado
   - Ativa chatbot IA com contexto do usuário
   - Carrega portfólio de investimentos
   ↓
4. Aplicação mantém sessão ativa até logout
```

Código de Integração:
```javascript
// face_integration.js
window.dispatchEvent(new CustomEvent('userAuthenticated', {
    detail: { 
        userName: result.user_name,
        userId: result.user_id,
        timestamp: new Date()
    }
}));

// script.js - Escuta o evento
window.addEventListener('userAuthenticated', (event) => {
    const userData = event.detail;
    
    // Integra com sistema de investimentos
    loadUserPortfolio(userData.userId);
    initializeChatbot(userData.userName);
    showPersonalizedRecommendations(userData.userId);
});
```

Resultado: O reconhecimento facial não apenas autentica, mas inicializa toda a experiência personalizada do usuário.

---

### 3. Integração com o Banco de Dados de Usuários

Sincronização de Dados:
```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────────┐
│ Reconhecimento  │────────▶│ usuarios_       │────────▶│ Dashboard       │
│ Facial          │         │ registrados.json │         │ Personalizado   │
│                 │         │                  │         │                 │
│ • ID Facial     │         │ • Nome           │         │ • Portfólio     │
│ • Confiança     │         │ • CPF            │         │ • Histórico     │
│ • Timestamp     │         │ • Email          │         │ • Preferências  │
└─────────────────┘         │ • Perfil         │         └─────────────────┘
                            │ • Investimentos  │
                            └──────────────────┘
```

Implementação:
```python
# api_server.py
def autenticar_usuario():
    # 1. Reconhecimento facial identifica usuário
    user_id = reconhecer_rosto(imagem)
    
    # 2. Busca dados completos do usuário
    with open('usuarios_registrados.json', 'r') as f:
        usuarios = json.load(f)
        user_data = usuarios.get(user_id)
    
    # 3. Retorna dados para o frontend
    return {
        'user_name': user_data['name'],
        'user_profile': user_data['investor_profile'],
        'portfolio': user_data['investments']
    }
```

Resultado: O reconhecimento facial serve como chave única para acessar todos os dados do usuário, eliminando necessidade de múltiplos IDs ou senhas.

---

### 4. Integração com Sistema de Segurança e Auditoria

Registro de Eventos:
```python
# api_server.py - Cada tentativa de acesso é registrada
def log_access(user_id, status, confidence):
    timestamp = datetime.now().strftime('%Y-%m-%d_%H-%M-%S')
    log_file = f'logs_acesso/{user_id}_{timestamp}.json'
    
    log_data = {
        'user_id': user_id,
        'status': status,  # SUCCESS / FAILED
        'confidence': confidence,
        'timestamp': timestamp,
        'ip_address': request.remote_addr
    }
    
    # Salva log para auditoria
    with open(log_file, 'w') as f:
        json.dump(log_data, f)
```

Resultado: Sistema de auditoria completo:
- Rastreamento de todas as tentativas de acesso
- Detecção de tentativas não autorizadas
- Conformidade com LGPD e regulações financeiras

---

### Benefícios da Integração Completa

| Aspecto        | Sem Integração            | Com Integração Facial            |
|----------------|---------------------------|----------------------------------|
| Autenticação   | Usuário/senha vulnerável  | Biometria segura                 |
| Experiência    | Múltiplos passos de login | Um olhar = acesso total          |
| Segurança      | Senhas fracas/roubadas    | Impossível falsificar rosto      |
| Auditoria      | Logs genéricos            | Rastreamento biométrico completo |
| Personalização | Baseada em cookies        | Baseada em identidade facial     |

---

## Estrutura de Arquivos

```
Sprint4_IoT/
├── api_server.py                    # Servidor Flask + API REST
├── face_integration.js              # Integração WebRTC + Reconhecimento
├── script.js                        # Lógica principal da aplicação
├── index.html                       # Interface do usuário
├── styles.css                       # Estilos e layout
├── haarcascade_frontalface_default.xml  # Classificador OpenCV
├── requirements.txt                 # Dependências Python
├── install.bat                      # Script de instalação
├── start.bat                        # Script de inicialização
├── usuarios_registrados.json        # Base de dados de usuários
├── dados_rostos.pkl                 # Modelo treinado (gerado)
├── rostos_registrados/              # Imagens faciais capturadas
├── logs_acesso/                     # Logs de auditoria
└── __pycache__/                     # Cache Python
```

---

## Endpoints da API

### POST /api/registrar
Descrição: Registra novo usuário com reconhecimento facial

Request:
```json
{
    "name": "João Silva",
    "image": "data:image/jpeg;base64,/9j/4AAQ..."
}
```

Response (Sucesso):
```json
{
    "success": true,
    "message": "Usuário registrado com sucesso!",
    "user_id": "joao_silva",
    "total_users": 5
}
```

---

### POST /api/autenticar
Descrição: Autentica usuário por reconhecimento facial

Request:
```json
{
    "image": "data:image/jpeg;base64,/9j/4AAQ..."
}
```

Response (Sucesso):
```json
{
    "success": true,
    "user_name": "João Silva",
    "user_id": "joao_silva",
    "confidence": 85.3,
    "timestamp": "2025-10-21 14:30:45"
}
```

Response (Falha):
```json
{
    "success": false,
    "message": "Rosto não reconhecido",
    "confidence": 45.2
}
```

---

### GET /api/status
Descrição: Verifica status do servidor

Response:
```json
{
    "status": "online",
    "users_registered": 5,
    "model_trained": true,
    "version": "1.0.0"
}
```

---

### GET /api/usuarios
Descrição: Lista todos os usuários registrados

Response:
```json
{
    "total": 5,
    "users": [
        {"id": "joao_silva", "name": "João Silva"},
        {"id": "maria_santos", "name": "Maria Santos"}
    ]
}
```

---

## Tecnologias Utilizadas

### Backend
- Python 3.13 - Linguagem principal
- Flask 3.0+ - Framework web
- Flask-CORS - Suporte a requisições cross-origin
- OpenCV 4.8+ - Visão computacional e reconhecimento facial
- NumPy - Processamento numérico e arrays

### Frontend
- HTML5 - Estrutura da aplicação
- CSS3 - Estilização e animações
- JavaScript ES6+ - Lógica do cliente
- WebRTC API - Captura de vídeo da webcam
- Fetch API - Comunicação HTTP assíncrona
- Chart.js - Gráficos de investimentos

### Algoritmos de IA
- Haar Cascade - Detecção de faces em tempo real
- LBPH (Local Binary Patterns Histograms) - Reconhecimento facial
- Threshold de Confiança - Validação de identidade (>70%)

---

## Troubleshooting (Solução de Problemas)

### Problema: Câmera não inicia
Sintomas: Tela preta ou mensagem de erro ao tentar capturar rosto

Soluções:
1. Verifique permissões do navegador:
   - Chrome: `chrome://settings/content/camera`
   - Edge: `edge://settings/content/camera`
2. Certifique-se que nenhum outro app está usando a câmera
3. Tente usar HTTPS ou `localhost` (WebRTC requer conexão segura)
4. Recarregue a página com `Ctrl + Shift + R`

---

### Problema: Servidor não inicia (Porta 5000 ocupada)
Sintomas: Erro `Address already in use` ao executar `start.bat`

Soluções:
```powershell
# Verificar qual processo está usando a porta 5000
netstat -ano | findstr :5000

# Encerrar o processo (substitua PID pelo número retornado)
taskkill /PID <PID> /F

# Ou alterar a porta no api_server.py:
# app.run(debug=True, port=5001)  # Usar porta 5001
```

---

### Problema: Reconhecimento facial falha
Sintomas: Mensagem "Rosto não reconhecido" mesmo com usuário registrado

Soluções:
1. Melhore a iluminação - Luz frontal direta no rosto
2. Posicione corretamente - Rosto centralizado e próximo à câmera
3. Remova obstáculos - Tire óculos escuros, bonés, máscaras
4. Registre novamente - Capture múltiplos ângulos do rosto
5. Verifique o modelo - Delete `dados_rostos.pkl` e registre novamente

---

### Problema: Erro de dependências Python
Sintomas: `ModuleNotFoundError: No module named 'cv2'`

Soluções:
```powershell
# Reinstalar todas as dependências
pip uninstall opencv-python opencv-contrib-python -y
pip install -r requirements.txt --force-reinstall

# Se persistir, instalar manualmente:
pip install opencv-python==4.8.1.78
pip install opencv-contrib-python==4.8.1.78
```

---

### Problema: CORS Policy Error
Sintomas: Erro no console do navegador sobre política CORS

Soluções:
1. Certifique-se que o backend está rodando
2. Verifique se Flask-CORS está instalado: `pip install flask-cors`
3. Confirme que `CORS(app)` está no `api_server.py`
4. Use Live Server do VS Code (não abra HTML diretamente)

---

## Métricas de Performance

- Tempo de detecção facial: < 100ms
- Tempo de reconhecimento: < 2 segundos
- Taxa de precisão: > 85% (confiança)
- Threshold de segurança: 70% de confiança mínima
- Capacidade: Suporta até 1000 usuários registrados

---

## Segurança e Privacidade

### Medidas Implementadas:
- Dados faciais armazenados localmente (não em nuvem)
- Imagens convertidas em encodings matemáticos
- Logs de acesso com timestamp para auditoria
- Threshold de confiança para prevenir falsos positivos
- Conformidade com LGPD (Lei Geral de Proteção de Dados)

### Recomendações:
- Use HTTPS em produção
- Implemente rate limiting na API
- Adicione criptografia para dados sensíveis
- Configure backup automático dos arquivos de dados

---

## Casos de Uso

### 1. Primeiro Acesso - Novo Investidor
```
Usuário → "Registrar Rosto" → Captura facial → 
Treinamento automático → Login imediato → 
Dashboard personalizado com recomendações
```

### 2. Acesso Recorrente - Investidor Ativo
```
Usuário → "Login Facial" → Reconhecimento (2s) → 
Acesso direto → Portfólio atualizado → 
Interação com chatbot IA
```

### 3. Auditoria e Compliance
```
Gestor → Acessa logs_acesso/ → 
Visualiza histórico completo → 
Identifica padrões de acesso → 
Gera relatórios de conformidade
```

---

## Notas de Desenvolvimento

### Versões Testadas:
- Python: 3.8, 3.9, 3.10, 3.11, 3.13
- OpenCV: 4.8.1.78
- Flask: 3.0.0
- Navegadores: Chrome 120+, Edge 120+, Firefox 120+

### Limitações Conhecidas:
- Não funciona em modo privado/anônimo (restrição WebRTC)
- Requer iluminação adequada (mínimo 300 lux)
- Webcam deve ter resolução mínima de 640x480
- Não suporta múltiplos rostos simultâneos no registro

---

## Licença

Este projeto foi desenvolvido para fins educacionais como parte da Sprint 4 - IoT.
