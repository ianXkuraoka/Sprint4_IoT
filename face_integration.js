// Módulo de integração de reconhecimento facial - VERSÃO CORRIGIDA
// Conecta a câmera do usuário com a API de reconhecimento facial

const FaceRecognition = {
    video: null,
    canvas: null,
    stream: null,
    isActive: false,
    apiUrl: 'http://localhost:5000/api',
    
    init: function() {
        this.canvas = document.createElement('canvas');
        console.log('[FaceRecognition] Módulo inicializado');
    },
    
    startCamera: async function() {
        try {
            console.log('[FaceRecognition] Solicitando acesso à câmera...');
            this.stream = await navigator.mediaDevices.getUserMedia({ 
                video: { width: 640, height: 480 } 
            });
            
            this.video = document.createElement('video');
            this.video.srcObject = this.stream;
            this.video.autoplay = true;
            this.isActive = true;
            
            return new Promise((resolve) => {
                this.video.onloadedmetadata = () => {
                    console.log('[FaceRecognition] Câmera iniciada com sucesso');
                    resolve(true);
                };
            });
        } catch (error) {
            console.error('[FaceRecognition] Erro ao acessar câmera:', error);
            throw new Error('Não foi possível acessar a câmera. Verifique as permissões.');
        }
    },
    
    stopCamera: function() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }
        if (this.video) {
            this.video.srcObject = null;
            this.video = null;
        }
        this.isActive = false;
        console.log('[FaceRecognition] Câmera parada');
    },
    
    captureFrame: function() {
        if (!this.video) {
            console.error('[FaceRecognition] Vídeo não disponível para captura');
            return null;
        }
        
        this.canvas.width = this.video.videoWidth;
        this.canvas.height = this.video.videoHeight;
        
        const ctx = this.canvas.getContext('2d');
        ctx.drawImage(this.video, 0, 0);
        
        const imageData = this.canvas.toDataURL('image/jpeg', 0.8);
        console.log('[FaceRecognition] Frame capturado');
        return imageData;
    },
    
    register: async function(nome, userId, email) {
        try {
            console.log('[FaceRecognition] Registrando usuário:', nome);
            const imagem = this.captureFrame();
            if (!imagem) throw new Error('Não foi possível capturar imagem');
            
            const response = await fetch(this.apiUrl + '/registrar', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ imagem: imagem, nome: nome, user_id: userId, email: email })
            });
            
            const data = await response.json();
            console.log('[FaceRecognition] Resposta do registro:', data);
            return data;
        } catch (error) {
            console.error('[FaceRecognition] Erro ao registrar:', error);
            throw error;
        }
    },
    
    authenticate: async function() {
        try {
            console.log('[FaceRecognition] Autenticando usuário...');
            const imagem = this.captureFrame();
            if (!imagem) throw new Error('Não foi possível capturar imagem');
            
            const response = await fetch(this.apiUrl + '/autenticar', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ imagem: imagem })
            });
            
            const data = await response.json();
            console.log('[FaceRecognition] Resposta da autenticação:', data);
            return data;
        } catch (error) {
            console.error('[FaceRecognition] Erro ao autenticar:', error);
            throw error;
        }
    },
    
    checkStatus: async function() {
        try {
            const response = await fetch(this.apiUrl + '/status');
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('[FaceRecognition] Erro ao verificar status:', error);
            return { status: 'offline' };
        }
    }
};

// Inicializar módulo quando o documento carregar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        FaceRecognition.init();
    });
} else {
    FaceRecognition.init();
}

// FUNÇÕES DE INTEGRAÇÃO COM A INTERFACE

function showFaceRegister() {
    console.log('[showFaceRegister] Função chamada');
    
    // Verificar se showModal existe
    if (typeof showModal !== 'function') {
        console.error('[showFaceRegister] ERRO: showModal não está definida!');
        alert('Erro: Sistema de modal não carregado. Recarregue a página.');
        return;
    }
    
    console.log('[showFaceRegister] Abrindo modal de registro');
    
    var modalContent = '<div style="padding: 1rem;">' +
        '<div style="text-align: center; margin-bottom: 1.5rem;">' +
        '<i class="fas fa-user-plus" style="font-size: 3rem; color: var(--primary-blue);"></i>' +
        '<h3 style="margin-top: 1rem;">Registrar Novo Usuário</h3>' +
        '<p style="color: var(--text-secondary);">Preencha os dados e posicione seu rosto na câmera</p>' +
        '</div>' +
        '<div style="margin-bottom: 1rem;">' +
        '<div style="margin-bottom: 1rem;">' +
        '<label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #000;">Nome Completo</label>' +
        '<input type="text" id="register-name" placeholder="Ex: João Silva" style="width: 100%; padding: 0.75rem; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem; background: white; color: #000; pointer-events: auto !important; cursor: text; z-index: 9999;">' +
        '</div>' +
        '<div style="margin-bottom: 1rem;">' +
        '<label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #000;">CPF</label>' +
        '<input type="text" id="register-cpf" placeholder="000.000.000-00" style="width: 100%; padding: 0.75rem; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem; background: white; color: #000; pointer-events: auto !important; cursor: text; z-index: 9999;">' +
        '</div>' +
        '<div style="margin-bottom: 1rem;">' +
        '<label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #000;">Email</label>' +
        '<input type="email" id="register-email" placeholder="email@exemplo.com" style="width: 100%; padding: 0.75rem; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem; background: white; color: #000; pointer-events: auto !important; cursor: text; z-index: 9999;">' +
        '</div>' +
        '</div>' +
        '<div id="face-video-container-register" style="position: relative; width: 100%; max-width: 400px; margin: 1rem auto; background: #000; border-radius: 8px; overflow: hidden;">' +
        '<video id="face-video-register" autoplay style="width: 100%; display: block;"></video>' +
        '<div id="face-overlay-register" style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.3); color: white; font-size: 1.2rem;">' +
        '<div><i class="fas fa-spinner fa-spin"></i> Iniciando câmera...</div>' +
        '</div>' +
        '</div>' +
        '<div id="face-result-register" style="margin-top: 1rem; padding: 1rem; border-radius: 8px; display: none;"></div>' +
        '</div>';
    
    showModal('Registro de Rosto', modalContent, [
        { text: 'Cancelar', action: 'cancelFaceRegister()', class: 'btn-secondary' },
        { text: 'Registrar Rosto', action: 'attemptFaceRegister()', class: 'btn-primary', id: 'btn-face-register' }
    ]);
    
    console.log('[showFaceRegister] Modal criado, configurando inputs...');
    
    // Configurar inputs para serem clicáveis
    setTimeout(function() {
        var inputs = ['register-name', 'register-cpf', 'register-email'];
        inputs.forEach(function(id) {
            var input = document.getElementById(id);
            if (input) {
                input.style.pointerEvents = 'auto';
                input.style.cursor = 'text';
                input.style.zIndex = '9999';
                input.addEventListener('click', function(e) {
                    e.stopPropagation();
                    e.preventDefault();
                    this.focus();
                    console.log('[showFaceRegister] Input clicado:', id);
                });
                input.addEventListener('mousedown', function(e) {
                    e.stopPropagation();
                });
                input.addEventListener('focus', function() {
                    console.log('[showFaceRegister] Input focado:', id);
                });
                console.log('[showFaceRegister] Input configurado:', id);
            } else {
                console.error('[showFaceRegister] Input não encontrado:', id);
            }
        });
    }, 100);
    
    // Iniciar câmera
    setTimeout(function() {
        console.log('[showFaceRegister] Iniciando câmera...');
        FaceRecognition.startCamera().then(function() {
            var videoElement = document.getElementById('face-video-register');
            var overlay = document.getElementById('face-overlay-register');
            
            if (videoElement && FaceRecognition.video) {
                videoElement.srcObject = FaceRecognition.video.srcObject;
                if (overlay) overlay.style.display = 'none';
                console.log('[showFaceRegister] Câmera exibida no modal');
            }
        }).catch(function(error) {
            console.error('[showFaceRegister] Erro ao iniciar câmera:', error);
            var overlay = document.getElementById('face-overlay-register');
            if (overlay) {
                overlay.innerHTML = 
                    '<div style="padding: 1rem; text-align: center;">' +
                    '<i class="fas fa-exclamation-triangle" style="font-size: 2rem; color: var(--error);"></i>' +
                    '<p style="margin-top: 0.5rem;">' + error.message + '</p>' +
                    '</div>';
            }
        });
    }, 500);
}

function attemptFaceRegister() {
    console.log('[attemptFaceRegister] Tentando registrar...');
    
    var nome = document.getElementById('register-name').value.trim();
    var cpf = document.getElementById('register-cpf').value.trim();
    var email = document.getElementById('register-email').value.trim();
    var resultDiv = document.getElementById('face-result-register');
    var btnRegister = document.getElementById('btn-face-register');
    
    console.log('[attemptFaceRegister] Dados:', { nome: nome, cpf: cpf, email: email });
    
    if (!nome || !cpf || !email) {
        console.warn('[attemptFaceRegister] Campos vazios');
        if (resultDiv) {
            resultDiv.style.display = 'block';
            resultDiv.style.background = 'rgba(239, 68, 68, 0.1)';
            resultDiv.style.border = '2px solid var(--error)';
            resultDiv.innerHTML = 
                '<div style="text-align: center;">' +
                '<i class="fas fa-exclamation-circle" style="font-size: 2rem; color: var(--error);"></i>' +
                '<p style="margin-top: 0.5rem;">Por favor, preencha todos os campos</p>' +
                '</div>';
        }
        return;
    }
    
    if (btnRegister) {
        btnRegister.disabled = true;
        btnRegister.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Registrando...';
    }
    
    var userId = cpf.replace(/\D/g, '');
    
    FaceRecognition.register(nome, userId, email).then(function(result) {
        console.log('[attemptFaceRegister] Resultado:', result);
        
        if (result.sucesso) {
            if (resultDiv) {
                resultDiv.style.display = 'block';
                resultDiv.style.background = 'rgba(16, 185, 129, 0.1)';
                resultDiv.style.border = '2px solid var(--success)';
                resultDiv.innerHTML = 
                    '<div style="text-align: center;">' +
                    '<i class="fas fa-check-circle" style="font-size: 2rem; color: var(--success);"></i>' +
                    '<h4 style="margin: 0.5rem 0; color: var(--success);">Registro Bem-sucedido!</h4>' +
                    '<p style="margin: 0.5rem 0;">' + result.mensagem + '</p>' +
                    '<p style="font-size: 0.9rem; color: var(--text-secondary);">Agora você pode fazer login usando reconhecimento facial</p>' +
                    '</div>';
            }
            
            setTimeout(function() {
                cancelFaceRegister();
                if (typeof showNotification === 'function') {
                    showNotification('Registro facial concluído! Faça login com reconhecimento facial.', 'success');
                }
            }, 2500);
        } else {
            if (resultDiv) {
                resultDiv.style.display = 'block';
                resultDiv.style.background = 'rgba(239, 68, 68, 0.1)';
                resultDiv.style.border = '2px solid var(--error)';
                resultDiv.innerHTML = 
                    '<div style="text-align: center;">' +
                    '<i class="fas fa-times-circle" style="font-size: 2rem; color: var(--error);"></i>' +
                    '<h4 style="margin: 0.5rem 0; color: var(--error);">Falha no Registro</h4>' +
                    '<p style="margin: 0.5rem 0;">' + result.mensagem + '</p>' +
                    '</div>';
            }
            
            if (btnRegister) {
                btnRegister.disabled = false;
                btnRegister.innerHTML = 'Tentar Novamente';
            }
        }
    }).catch(function(error) {
        console.error('[attemptFaceRegister] Erro:', error);
        
        if (resultDiv) {
            resultDiv.style.display = 'block';
            resultDiv.style.background = 'rgba(239, 68, 68, 0.1)';
            resultDiv.style.border = '2px solid var(--error)';
            resultDiv.innerHTML = 
                '<div style="text-align: center;">' +
                '<i class="fas fa-exclamation-triangle" style="font-size: 2rem; color: var(--error);"></i>' +
                '<h4 style="margin: 0.5rem 0; color: var(--error);">Erro</h4>' +
                '<p style="margin: 0.5rem 0;">' + error.message + '</p>' +
                '</div>';
        }
        
        if (btnRegister) {
            btnRegister.disabled = false;
            btnRegister.innerHTML = 'Tentar Novamente';
        }
    });
}

function cancelFaceRegister() {
    console.log('[cancelFaceRegister] Cancelando registro');
    FaceRecognition.stopCamera();
    if (typeof closeModal === 'function') {
        closeModal();
    }
}

function showFaceLogin() {
    console.log('[showFaceLogin] Função chamada');
    
    if (typeof showModal !== 'function') {
        alert('Erro: Função showModal não encontrada. Verifique se script.js está carregado.');
        console.error('showModal is not defined. Make sure script.js is loaded before face_integration.js');
        return;
    }
    
    console.log('[showFaceLogin] Abrindo modal de autenticação');
    
    var modalContent = '<div style="padding: 1rem;">' +
        '<div style="text-align: center; margin-bottom: 1.5rem;">' +
        '<i class="fas fa-user-lock" style="font-size: 3rem; color: var(--primary-blue);"></i>' +
        '<h3 style="margin-top: 1rem;">Reconhecimento Facial</h3>' +
        '<p style="color: var(--text-secondary);">Posicione seu rosto na frente da câmera</p>' +
        '</div>' +
        '<div id="face-video-container-login" style="position: relative; width: 100%; max-width: 400px; margin: 0 auto; background: #000; border-radius: 8px; overflow: hidden;">' +
        '<video id="face-video-login" autoplay style="width: 100%; display: block;"></video>' +
        '<div id="face-overlay-login" style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.3); color: white; font-size: 1.2rem;">' +
        '<div><i class="fas fa-spinner fa-spin"></i> Iniciando câmera...</div>' +
        '</div>' +
        '</div>' +
        '<div id="face-result-login" style="margin-top: 1rem; padding: 1rem; border-radius: 8px; display: none;"></div>' +
        '</div>';
    
    showModal('Autenticação Facial', modalContent, [
        { text: 'Cancelar', action: 'cancelFaceLogin()', class: 'btn-secondary' },
        { text: 'Tentar Reconhecer', action: 'attemptFaceAuth()', class: 'btn-primary', id: 'btn-face-auth' }
    ]);
    
    console.log('[showFaceLogin] Modal criado, configurando botão...');
    
    // Adicionar event listener diretamente ao botão após modal ser criado
    setTimeout(function() {
        var btnAuth = document.getElementById('btn-face-auth');
        if (btnAuth) {
            btnAuth.onclick = function() {
                attemptFaceAuth();
            };
            console.log('[showFaceLogin] Event listener adicionado ao botão');
        }
    }, 100);
    
    setTimeout(function() {
        console.log('[showFaceLogin] Iniciando câmera...');
        FaceRecognition.startCamera().then(function() {
            var videoElement = document.getElementById('face-video-login');
            var overlay = document.getElementById('face-overlay-login');
            
            if (videoElement && FaceRecognition.video) {
                videoElement.srcObject = FaceRecognition.video.srcObject;
                if (overlay) overlay.style.display = 'none';
                console.log('[showFaceLogin] Câmera exibida no modal');
            }
        }).catch(function(error) {
            console.error('[showFaceLogin] Erro ao iniciar câmera:', error);
            var overlay = document.getElementById('face-overlay-login');
            if (overlay) {
                overlay.innerHTML = 
                    '<div style="padding: 1rem; text-align: center;">' +
                    '<i class="fas fa-exclamation-triangle" style="font-size: 2rem; color: var(--error);"></i>' +
                    '<p style="margin-top: 0.5rem;">' + error.message + '</p>' +
                    '</div>';
            }
        });
    }, 500);
}

function attemptFaceAuth() {
    console.log('[attemptFaceAuth] INICIO - Tentando autenticar...');
    
    var btnAuth = document.getElementById('btn-face-auth');
    var resultDiv = document.getElementById('face-result-login');
    
    console.log('[attemptFaceAuth] Botao encontrado?', btnAuth !== null);
    console.log('[attemptFaceAuth] ResultDiv encontrado?', resultDiv !== null);
    
    if (btnAuth) {
        btnAuth.disabled = true;
        btnAuth.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Reconhecendo...';
    }
    
    console.log('[attemptFaceAuth] Chamando FaceRecognition.authenticate()...');
    
    FaceRecognition.authenticate().then(function(result) {
        console.log('[attemptFaceAuth] RESPOSTA RECEBIDA');
        console.log('[attemptFaceAuth] Resultado completo:', result);
        console.log('[attemptFaceAuth] result.sucesso =', result.sucesso);
        
        if (result.sucesso) {
            if (resultDiv) {
                resultDiv.style.display = 'block';
                resultDiv.style.background = 'rgba(16, 185, 129, 0.1)';
                resultDiv.style.border = '2px solid var(--success)';
                resultDiv.innerHTML = 
                    '<div style="text-align: center;">' +
                    '<i class="fas fa-check-circle" style="font-size: 2rem; color: var(--success);"></i>' +
                    '<h4 style="margin: 0.5rem 0; color: var(--success);">Autenticação Bem-sucedida!</h4>' +
                    '<p style="margin: 0.5rem 0;">' + result.mensagem + '</p>' +
                    '<p style="font-size: 0.9rem; color: var(--text-secondary);">Confiança: ' + (100 - result.confianca).toFixed(1) + '%</p>' +
                    '</div>';
            }
            
            console.log('[attemptFaceAuth] Iniciando login automático em 2s...');
            
            setTimeout(function() {
                console.log('[attemptFaceAuth] Executando login automático agora!');
                
                // Fechar modal primeiro
                cancelFaceLogin();
                console.log('[attemptFaceAuth] Modal fechado');
                
                // Aguardar um momento para o modal fechar
                setTimeout(function() {
                    // Fazer login automático
                    if (typeof INVESTMENT_DATA !== 'undefined') {
                        INVESTMENT_DATA.currentUser.name = result.nome;
                        console.log('[attemptFaceAuth] Nome atualizado:', result.nome);
                        
                        var userNameElement = document.getElementById('user-name');
                        if (userNameElement) {
                            userNameElement.textContent = result.nome;
                        }
                    }
                    
                    // Mostrar aplicação principal
                    console.log('[attemptFaceAuth] Chamando showMainApp()...');
                    if (typeof showMainApp === 'function') {
                        showMainApp();
                        console.log('[attemptFaceAuth] showMainApp() executado!');
                    } else {
                        console.error('[attemptFaceAuth] showMainApp não existe!');
                    }
                    
                    // Mostrar notificação
                    if (typeof showNotification === 'function') {
                        showNotification('Bem-vindo de volta, ' + result.nome + '!', 'success');
                    }
                }, 300);
            }, 2000);
        } else {
            if (resultDiv) {
                resultDiv.style.display = 'block';
                resultDiv.style.background = 'rgba(239, 68, 68, 0.1)';
                resultDiv.style.border = '2px solid var(--error)';
                resultDiv.innerHTML = 
                    '<div style="text-align: center;">' +
                    '<i class="fas fa-times-circle" style="font-size: 2rem; color: var(--error);"></i>' +
                    '<h4 style="margin: 0.5rem 0; color: var(--error);">Falha na Autenticação</h4>' +
                    '<p style="margin: 0.5rem 0;">' + result.mensagem + '</p>' +
                    '<p style="font-size: 0.9rem; color: var(--text-secondary);">Usuário não reconhecido. Você precisa se registrar primeiro.</p>' +
                    '</div>';
            }
            
            if (btnAuth) {
                btnAuth.disabled = false;
                btnAuth.innerHTML = 'Tentar Novamente';
            }
        }
    }).catch(function(error) {
        console.error('[attemptFaceAuth] Erro:', error);
        
        if (resultDiv) {
            resultDiv.style.display = 'block';
            resultDiv.style.background = 'rgba(239, 68, 68, 0.1)';
            resultDiv.style.border = '2px solid var(--error)';
            resultDiv.innerHTML = 
                '<div style="text-align: center;">' +
                '<i class="fas fa-exclamation-triangle" style="font-size: 2rem; color: var(--error);"></i>' +
                '<h4 style="margin: 0.5rem 0; color: var(--error);">Erro</h4>' +
                '<p style="margin: 0.5rem 0;">' + error.message + '</p>' +
                '</div>';
        }
        
        if (btnAuth) {
            btnAuth.disabled = false;
            btnAuth.innerHTML = 'Tentar Novamente';
        }
    });
}

function cancelFaceLogin() {
    console.log('[cancelFaceLogin] Cancelando login');
    FaceRecognition.stopCamera();
    if (typeof closeModal === 'function') {
        closeModal();
    }
}

// Verificar status da API ao carregar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        FaceRecognition.checkStatus().then(function(status) {
            if (status.status === 'online') {
                console.log('[FaceRecognition] API ONLINE - Usuários registrados:', status.usuarios_registrados);
            } else {
                console.warn('[FaceRecognition] API OFFLINE');
            }
        });
    });
} else {
    FaceRecognition.checkStatus().then(function(status) {
        if (status.status === 'online') {
            console.log('[FaceRecognition] API ONLINE - Usuários registrados:', status.usuarios_registrados);
        } else {
            console.warn('[FaceRecognition] API OFFLINE');
        }
    });
}

console.log('[face_integration_fixed.js] Arquivo carregado com sucesso');
