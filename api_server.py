"""
API Server para integração do reconhecimento facial com a aplicação web Investe.ai
Utiliza Flask para criar endpoints REST que conectam o módulo de reconhecimento facial
com a interface web, permitindo autenticação e registro de presença dos usuários.
"""

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import cv2
import numpy as np
import base64
import pickle
import os
from datetime import datetime
import json

app = Flask(__name__)
CORS(app)

# Configurações
PASTA_ROSTOS = "rostos_registrados"
ARQUIVO_DADOS = "dados_rostos.pkl"
ARQUIVO_USUARIOS = "usuarios_registrados.json"
PASTA_LOGS = "logs_acesso"

# Criar diretórios necessários
for pasta in [PASTA_ROSTOS, PASTA_LOGS]:
    if not os.path.exists(pasta):
        os.makedirs(pasta)

# Classe de gerenciamento de reconhecimento facial
class GerenciadorReconhecimento:
    def __init__(self):
        # Usar arquivo local para evitar problemas com caracteres especiais no caminho
        cascade_path = 'haarcascade_frontalface_default.xml'
        if not os.path.exists(cascade_path):
            # Fallback para o caminho do OpenCV
            cascade_path = os.path.join(cv2.data.haarcascades, 'haarcascade_frontalface_default.xml')
        
        self.face_cascade = cv2.CascadeClassifier(cascade_path)
        
        # Verificar se carregou corretamente
        if self.face_cascade.empty():
            raise RuntimeError(f"Erro ao carregar Haar Cascade: {cascade_path}")
        self.reconhecedor = cv2.face.LBPHFaceRecognizer_create()
        self.rostos_conhecidos = []
        self.nomes_rostos = []
        self.modelo_treinado = False
        self.nomes_unicos = []
        self.carregar_dados()
    
    def carregar_dados(self):
        try:
            if os.path.exists(ARQUIVO_DADOS):
                with open(ARQUIVO_DADOS, 'rb') as f:
                    dados = pickle.load(f)
                    self.rostos_conhecidos = dados.get('rostos', [])
                    self.nomes_rostos = dados.get('nomes', [])
                
                if len(self.rostos_conhecidos) > 0:
                    self.treinar_modelo()
                    print(f"Modelo carregado com {len(set(self.nomes_rostos))} usuários")
        except Exception as e:
            print(f"Erro ao carregar dados: {e}")
    
    def salvar_dados(self):
        try:
            dados = {
                'rostos': self.rostos_conhecidos,
                'nomes': self.nomes_rostos
            }
            with open(ARQUIVO_DADOS, 'wb') as f:
                pickle.dump(dados, f)
        except Exception as e:
            print(f"Erro ao salvar dados: {e}")
    
    def treinar_modelo(self):
        try:
            if len(self.rostos_conhecidos) > 0:
                self.nomes_unicos = list(set(self.nomes_rostos))
                labels = [self.nomes_unicos.index(nome) for nome in self.nomes_rostos]
                self.reconhecedor.train(self.rostos_conhecidos, np.array(labels))
                self.modelo_treinado = True
        except Exception as e:
            print(f"Erro ao treinar modelo: {e}")
    
    def detectar_rosto(self, frame):
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        faces = self.face_cascade.detectMultiScale(
            gray,
            scaleFactor=1.1,
            minNeighbors=5,
            minSize=(100, 100)
        )
        return faces, gray
    
    def reconhecer_rosto(self, face_gray):
        if not self.modelo_treinado or len(self.rostos_conhecidos) == 0:
            return None, 0
        
        try:
            face_redimensionada = cv2.resize(face_gray, (100, 100))
            label, confianca = self.reconhecedor.predict(face_redimensionada)
            
            if confianca < 80:
                nome = self.nomes_unicos[label]
                return nome, confianca
            else:
                return None, confianca
        except Exception as e:
            print(f"Erro no reconhecimento: {e}")
            return None, 0
    
    def registrar_rosto(self, frame, nome, user_id):
        try:
            faces, gray = self.detectar_rosto(frame)
            
            if len(faces) == 0:
                return False, "Nenhum rosto detectado"
            
            x, y, w, h = faces[0]
            rosto = gray[y:y+h, x:x+w]
            rosto_redimensionado = cv2.resize(rosto, (100, 100))
            
            # Adicionar múltiplas amostras
            for _ in range(5):
                self.rostos_conhecidos.append(rosto_redimensionado.copy())
                self.nomes_rostos.append(user_id)
            
            # Salvar imagem
            contador = len([n for n in self.nomes_rostos if n == user_id])
            nome_arquivo = f"{PASTA_ROSTOS}/{user_id}_{contador}.jpg"
            rosto_bgr = frame[y:y+h, x:x+w]
            cv2.imwrite(nome_arquivo, rosto_bgr)
            
            # Retreinar modelo
            self.treinar_modelo()
            self.salvar_dados()
            
            return True, "Rosto registrado com sucesso"
            
        except Exception as e:
            return False, f"Erro ao registrar: {str(e)}"

# Inicializar gerenciador
gerenciador = GerenciadorReconhecimento()

# Gerenciamento de usuários
def carregar_usuarios():
    if os.path.exists(ARQUIVO_USUARIOS):
        with open(ARQUIVO_USUARIOS, 'r', encoding='utf-8') as f:
            return json.load(f)
    return {}

def salvar_usuarios(usuarios):
    with open(ARQUIVO_USUARIOS, 'w', encoding='utf-8') as f:
        json.dump(usuarios, f, indent=2, ensure_ascii=False)

def registrar_log_acesso(user_id, nome, sucesso, confianca=None):
    log_entry = {
        'timestamp': datetime.now().isoformat(),
        'user_id': user_id,
        'nome': nome,
        'sucesso': sucesso,
        'confianca': confianca
    }
    
    log_file = f"{PASTA_LOGS}/acesso_{datetime.now().strftime('%Y%m%d')}.json"
    
    logs = []
    if os.path.exists(log_file):
        with open(log_file, 'r', encoding='utf-8') as f:
            logs = json.load(f)
    
    logs.append(log_entry)
    
    with open(log_file, 'w', encoding='utf-8') as f:
        json.dump(logs, f, indent=2, ensure_ascii=False)

# Rotas da API
@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

@app.route('/api/status', methods=['GET'])
def status():
    usuarios = carregar_usuarios()
    return jsonify({
        'status': 'online',
        'modelo_treinado': gerenciador.modelo_treinado,
        'usuarios_registrados': len(usuarios),
        'rostos_cadastrados': len(set(gerenciador.nomes_rostos))
    })

@app.route('/api/registrar', methods=['POST'])
def registrar():
    try:
        data = request.json
        
        if 'imagem' not in data or 'nome' not in data or 'user_id' not in data:
            return jsonify({'sucesso': False, 'mensagem': 'Dados incompletos'}), 400
        
        # Decodificar imagem base64
        imagem_data = data['imagem'].split(',')[1]
        imagem_bytes = base64.b64decode(imagem_data)
        nparr = np.frombuffer(imagem_bytes, np.uint8)
        frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        nome = data['nome']
        user_id = data['user_id']
        
        # Registrar rosto
        sucesso, mensagem = gerenciador.registrar_rosto(frame, nome, user_id)
        
        if sucesso:
            # Salvar dados do usuário
            usuarios = carregar_usuarios()
            usuarios[user_id] = {
                'nome': nome,
                'data_registro': datetime.now().isoformat(),
                'email': data.get('email', ''),
                'ultimo_acesso': None
            }
            salvar_usuarios(usuarios)
            
            registrar_log_acesso(user_id, nome, True)
        
        return jsonify({
            'sucesso': sucesso,
            'mensagem': mensagem
        })
        
    except Exception as e:
        return jsonify({
            'sucesso': False,
            'mensagem': f'Erro no servidor: {str(e)}'
        }), 500

@app.route('/api/autenticar', methods=['POST'])
def autenticar():
    try:
        data = request.json
        
        if 'imagem' not in data:
            return jsonify({'sucesso': False, 'mensagem': 'Imagem não fornecida'}), 400
        
        # Decodificar imagem base64
        imagem_data = data['imagem'].split(',')[1]
        imagem_bytes = base64.b64decode(imagem_data)
        nparr = np.frombuffer(imagem_bytes, np.uint8)
        frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        # Detectar e reconhecer rosto
        faces, gray = gerenciador.detectar_rosto(frame)
        
        if len(faces) == 0:
            return jsonify({
                'sucesso': False,
                'mensagem': 'Nenhum rosto detectado'
            })
        
        x, y, w, h = faces[0]
        face_gray = gray[y:y+h, x:x+w]
        
        user_id, confianca = gerenciador.reconhecer_rosto(face_gray)
        
        if user_id:
            usuarios = carregar_usuarios()
            usuario = usuarios.get(user_id, {})
            
            # Atualizar último acesso
            usuario['ultimo_acesso'] = datetime.now().isoformat()
            usuarios[user_id] = usuario
            salvar_usuarios(usuarios)
            
            registrar_log_acesso(user_id, usuario.get('nome', 'Desconhecido'), True, confianca)
            
            return jsonify({
                'sucesso': True,
                'user_id': user_id,
                'nome': usuario.get('nome'),
                'confianca': float(confianca),
                'mensagem': f'Bem-vindo, {usuario.get("nome")}!'
            })
        else:
            registrar_log_acesso('desconhecido', 'Desconhecido', False, confianca)
            
            return jsonify({
                'sucesso': False,
                'mensagem': 'Usuário não reconhecido',
                'confianca': float(confianca)
            })
        
    except Exception as e:
        return jsonify({
            'sucesso': False,
            'mensagem': f'Erro no servidor: {str(e)}'
        }), 500

@app.route('/api/usuarios', methods=['GET'])
def listar_usuarios():
    usuarios = carregar_usuarios()
    return jsonify({
        'sucesso': True,
        'usuarios': usuarios
    })

@app.route('/api/logs', methods=['GET'])
def listar_logs():
    try:
        data_param = request.args.get('data', datetime.now().strftime('%Y%m%d'))
        log_file = f"{PASTA_LOGS}/acesso_{data_param}.json"
        
        if os.path.exists(log_file):
            with open(log_file, 'r', encoding='utf-8') as f:
                logs = json.load(f)
            return jsonify({
                'sucesso': True,
                'logs': logs
            })
        else:
            return jsonify({
                'sucesso': True,
                'logs': []
            })
    except Exception as e:
        return jsonify({
            'sucesso': False,
            'mensagem': str(e)
        }), 500

@app.route('/api/remover/<user_id>', methods=['DELETE'])
def remover_usuario(user_id):
    try:
        usuarios = carregar_usuarios()
        
        if user_id not in usuarios:
            return jsonify({
                'sucesso': False,
                'mensagem': 'Usuário não encontrado'
            }), 404
        
        # Remover do arquivo de usuários
        del usuarios[user_id]
        salvar_usuarios(usuarios)
        
        # Remover do modelo de reconhecimento
        indices_remover = [i for i, nome in enumerate(gerenciador.nomes_rostos) if nome == user_id]
        
        for i in sorted(indices_remover, reverse=True):
            del gerenciador.rostos_conhecidos[i]
            del gerenciador.nomes_rostos[i]
        
        # Retreinar modelo
        if len(gerenciador.rostos_conhecidos) > 0:
            gerenciador.treinar_modelo()
        else:
            gerenciador.modelo_treinado = False
        
        gerenciador.salvar_dados()
        
        # Remover imagens
        for arquivo in os.listdir(PASTA_ROSTOS):
            if arquivo.startswith(user_id + '_'):
                os.remove(os.path.join(PASTA_ROSTOS, arquivo))
        
        return jsonify({
            'sucesso': True,
            'mensagem': 'Usuário removido com sucesso'
        })
        
    except Exception as e:
        return jsonify({
            'sucesso': False,
            'mensagem': str(e)
        }), 500

if __name__ == '__main__':
    print("="*60)
    print("SERVIDOR API - RECONHECIMENTO FACIAL INVESTE.AI")
    print("="*60)
    print(f"Usuarios registrados: {len(carregar_usuarios())}")
    print(f"Modelo treinado: {gerenciador.modelo_treinado}")
    print("Servidor iniciado em: http://localhost:5000")
    print("="*60)
    
    app.run(debug=False, host='0.0.0.0', port=5000)
