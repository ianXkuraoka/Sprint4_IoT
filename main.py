import cv2
import sys
import os
import pickle
import numpy as np
import unicodedata
import threading
import time

def normalizar_texto(texto):
    
    # Remove acentos e caracteres especiais de strings
    if not texto:
        return ""
    
    # Remove acentos
    texto = unicodedata.normalize('NFKD', texto)
    texto = ''.join([c for c in texto if not unicodedata.combining(c)])
    
    # Remove caracteres especiais, mantém apenas letras, números, espaços e hífens
    caracteres_permitidos = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 -_'
    texto = ''.join([c for c in texto if c in caracteres_permitidos])
    
    # Remove espaços extras
    texto = ' '.join(texto.split())
    
    return texto.strip()

class GerenciadorRostos:
    
    # Classe para gerenciar registro, armazenamento e reconhecimento de rostos
    
    def __init__(self):
        self.pasta_rostos = "rostos_registrados"
        self.arquivo_dados = "dados_rostos.pkl"
        self.rostos_conhecidos = []
        self.nomes_rostos = []
        self.reconhecedor = cv2.face.LBPHFaceRecognizer_create()
        self.modelo_treinado = False
        
        # Criar pasta se não existir
        if not os.path.exists(self.pasta_rostos):
            os.makedirs(self.pasta_rostos)
        
        # Carregar dados existentes
        self.carregar_dados()
        
        # Variáveis para entrada de texto
        self.aguardando_nome = False
    
    def carregar_dados(self):
        # Carrega dados de rostos registrados anteriormente
        try:
            if os.path.exists(self.arquivo_dados):
                with open(self.arquivo_dados, 'rb') as f:
                    dados = pickle.load(f)
                    self.rostos_conhecidos = dados.get('rostos', [])
                    self.nomes_rostos = dados.get('nomes', [])
                
                # Treinar modelo se houver dados
                if len(self.rostos_conhecidos) > 0:
                    self.treinar_modelo()
                    print(f"Carregados {len(set(self.nomes_rostos))} rostos conhecidos")
        except Exception as e:
            print(f"Erro ao carregar dados: {e}")
    
    def salvar_dados(self):
        # Salva dados de rostos registrados
        try:
            dados = {
                'rostos': self.rostos_conhecidos,
                'nomes': self.nomes_rostos
            }
            with open(self.arquivo_dados, 'wb') as f:
                pickle.dump(dados, f)
            print("Dados salvos com sucesso")
        except Exception as e:
            print(f"Erro ao salvar dados: {e}")
    
    def iniciar_registro_direto(self, frame, face_coords):
        # Inicia registro direto: captura nome e salva automaticamente
        if self.aguardando_nome:
            return
        
        self.aguardando_nome = True
        
        # Salvar temporariamente os dados do rosto
        rosto_temporario = {
            'frame': frame.copy(),
            'coords': face_coords
        }
        
        def processar_registro():
            try:
                print("\n" + "="*60)
                print("MODO REGISTRO ATIVO")
                print("Digite o nome da pessoa e pressione ENTER para salvar:")
                print("(ou deixe vazio e pressione ENTER para cancelar)")
                nome = input("Nome: ").strip()
                
                if nome:
                    nome_normalizado = normalizar_texto(nome)
                    if nome_normalizado:
                        print(f"Processando registro de: '{nome_normalizado}'...")
                        sucesso = self._salvar_rosto_interno(rosto_temporario['frame'], 
                                                           rosto_temporario['coords'], 
                                                           nome_normalizado)
                        if sucesso:
                            print(f"SUCESSO: Rosto de '{nome_normalizado}' registrado.")
                            print(f"O sistema reconhecera '{nome_normalizado}' automaticamente.")
                        else:
                            print("ERRO: Falha ao registrar rosto. Tente novamente.")
                    else:
                        print("ERRO: Nome contem caracteres invalidos. Use apenas letras e numeros.")
                else:
                    print("Registro cancelado.")
                
                self.aguardando_nome = False
                print("="*60)
                print("Continue usando o sistema. O rosto sera reconhecido automaticamente.")
                print()
                
            except Exception as e:
                print(f"ERRO no registro: {e}")
                self.aguardando_nome = False
        
        # Executar em thread separada
        thread_registro = threading.Thread(target=processar_registro, daemon=True)
        thread_registro.start()
        
        return True
    
    def _salvar_rosto_interno(self, frame, face_coords, nome):
        # Método interno para salvar rosto com nome associado
        try:
            x, y, w, h = face_coords
            rosto = frame[y:y+h, x:x+w]
            rosto_gray = cv2.cvtColor(rosto, cv2.COLOR_BGR2GRAY)
            rosto_redimensionado = cv2.resize(rosto_gray, (100, 100))
            
            # Adicionar múltiplas amostras do mesmo rosto
            for _ in range(5):
                self.rostos_conhecidos.append(rosto_redimensionado.copy())
                self.nomes_rostos.append(nome)
            
            # Salvar imagem do rosto
            contador = len([n for n in self.nomes_rostos if n == nome])
            nome_arquivo = f"{self.pasta_rostos}/{nome}_{contador}.jpg"
            cv2.imwrite(nome_arquivo, rosto)
            
            # Retreinar modelo
            self.treinar_modelo()
            self.salvar_dados()
            
            return True
            
        except Exception as e:
            print(f"Erro ao salvar rosto: {e}")
            return False
    
    def treinar_modelo(self):
        # Treina o modelo de reconhecimento facial
        try:
            if len(self.rostos_conhecidos) > 0:
                # Criar labels únicos para cada nome
                nomes_unicos = list(set(self.nomes_rostos))
                labels = [nomes_unicos.index(nome) for nome in self.nomes_rostos]
                
                self.reconhecedor.train(self.rostos_conhecidos, np.array(labels))
                self.modelo_treinado = True
                self.nomes_unicos = nomes_unicos
        except Exception as e:
            print(f"Erro ao treinar modelo: {e}")
    
    def reconhecer_rosto(self, face_gray):
        # Reconhece um rosto e retorna o nome se conhecido
        if not self.modelo_treinado or len(self.rostos_conhecidos) == 0:
            return "Desconhecido", 0
        
        try:
            face_redimensionada = cv2.resize(face_gray, (100, 100))
            label, confianca = self.reconhecedor.predict(face_redimensionada)
            
            # Quanto menor a confiança, melhor o match (0 = match perfeito)
            if confianca < 80:  # Threshold mais rigoroso
                nome = self.nomes_unicos[label]
                return nome, confianca
            else:
                return "Desconhecido", confianca
        except Exception as e:
            print(f"Erro no reconhecimento: {e}")
            return "Desconhecido", 0

def detectar_rostos_tempo_real_avancado():

    #Detecção facial avançada com controles interativos e registro de rostos
    
    # Parâmetros iniciais
    scale_factor = 1.1
    min_neighbors = 5
    
    # Inicializar gerenciador de rostos
    gerenciador = GerenciadorRostos()
    
    # Carrega o classificador Haar Cascade
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    
    if face_cascade.empty():
        print("ERRO: Não foi possível carregar o classificador Haar Cascade.")
        return
    
    # Inicializa captura de vídeo
    cap = cv2.VideoCapture(0)
    
    if not cap.isOpened():
        print("ERRO: Não foi possível acessar a webcam.")
        return
    
    # Variáveis de controle simplificadas
    rosto_selecionado = None
    
    print("=== DETECÇÃO FACIAL AVANCADA ===")
    print("CONTROLES:")
    print("R - Registrar rosto (processo completo)")
    print("1, 2, 3 - Configurações de parâmetros")
    print("+/- - Ajustar scaleFactor")
    print("W/S ou Setas - Ajustar minNeighbors")
    print("Q ou ESC - Sair")
    print()
    print("FLUXO DE REGISTRO: R -> Digite nome -> ENTER")
    print("(O sistema captura automaticamente o primeiro rosto detectado)")
    print()
    
    while True:
        ret, frame = cap.read()
        
        if not ret:
            print("ERRO: Não foi possível capturar imagem da webcam.")
            break
        
        # Converte para escala de cinza
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        
        # Detecta rostos
        try:
            faces = face_cascade.detectMultiScale(
                gray,
                scaleFactor=scale_factor,
                minNeighbors=min_neighbors,
                minSize=(30, 30)
            )
        except Exception as e:
            print(f"Erro na detecção: {e}")
            faces = []
        
        # Processa cada rosto detectado
        for i, (x, y, w, h) in enumerate(faces):
            # Extrai rosto para reconhecimento
            face_gray = gray[y:y+h, x:x+w]
            
            # Tenta reconhecer o rosto
            nome, confianca = gerenciador.reconhecer_rosto(face_gray)
            
            # Cor do retângulo baseado no status
            if gerenciador.aguardando_nome:
                cor = (0, 165, 255)  # Laranja para processamento
            else:
                cor = (0, 255, 0)  # Verde para modo normal
            
            # Desenha retângulo
            cv2.rectangle(frame, (x, y), (x+w, y+h), cor, 2)
            
            # Adiciona nome e confiança
            if nome != "Desconhecido":
                texto = f"{nome} ({confianca:.1f})"
                cv2.putText(frame, texto, (x, y-10), 
                           cv2.FONT_HERSHEY_SIMPLEX, 0.6, cor, 2)
            else:
                cv2.putText(frame, "Desconhecido", (x, y-10), 
                           cv2.FONT_HERSHEY_SIMPLEX, 0.6, cor, 2)
        
        # Informações na tela (sem caracteres especiais)
        info_y = 30
        cv2.putText(frame, f"Rostos: {len(faces)}", (10, info_y), 
                   cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
        
        info_y += 25
        cv2.putText(frame, f"scaleFactor: {scale_factor:.2f}", (10, info_y), 
                   cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)
        
        info_y += 20
        cv2.putText(frame, f"minNeighbors: {min_neighbors}", (10, info_y), 
                   cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)
        
        info_y += 25
        if gerenciador.aguardando_nome:
            modo_texto = "REGISTRANDO..."
            cor_modo = (0, 165, 255)  # Laranja
        else:
            modo_texto = "DETECAO"
            cor_modo = (0, 255, 0)  # Verde
        
        cv2.putText(frame, f"Status: {modo_texto}", (10, info_y), 
                   cv2.FONT_HERSHEY_SIMPLEX, 0.6, cor_modo, 2)
        
        # Instruções no rodapé
        h_frame = frame.shape[0]
        cv2.putText(frame, "R:Registrar | 1/2/3:Config | +/-:Scale | W/S:Neighbors", 
                   (10, h_frame - 40), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 255, 255), 1)
        cv2.putText(frame, "Q ou ESC para sair", 
                   (10, h_frame - 20), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)
        
        cv2.imshow('Detecao Facial Avancada - OpenCV', frame)
        
        # Controles do teclado
        key = cv2.waitKey(1) & 0xFF
        
        if key == ord('q') or key == 27:  # Q ou ESC
            break
        elif key == ord('1'):  # Configuração padrão
            scale_factor = 1.1
            min_neighbors = 5
            print("Configuracao: Padrao")
        elif key == ord('2'):  # Configuração sensível
            scale_factor = 1.05
            min_neighbors = 3
            print("Configuracao: Sensivel")
        elif key == ord('3'):  # Configuração conservadora
            scale_factor = 1.3
            min_neighbors = 7
            print("Configuracao: Conservadora")
        elif key == ord('r') or key == ord('R'):  # Registro direto
            if not gerenciador.aguardando_nome and len(faces) > 0:
                # Capturar primeiro rosto detectado
                x, y, w, h = faces[0]
                rosto_selecionado = (x, y, w, h)
                print("Rosto capturado. Aguarde...")
                gerenciador.iniciar_registro_direto(frame, rosto_selecionado)
            elif gerenciador.aguardando_nome:
                print("AVISO: Ja existe um registro em andamento. Aguarde.")
            else:
                print("AVISO: Nenhum rosto detectado. Posicione-se na frente da camera.")
        elif key == ord('+') or key == ord('='):  # Aumentar scaleFactor
            scale_factor = min(scale_factor + 0.05, 2.0)
            print(f"scaleFactor: {scale_factor:.2f}")
        elif key == ord('-'):  # Diminuir scaleFactor
            scale_factor = max(scale_factor - 0.05, 1.01)
            print(f"scaleFactor: {scale_factor:.2f}")
        elif key == 0 or key == 224:  # Teclas especiais no Windows
            key = cv2.waitKey(1) & 0xFF
            if key == 72:  # Seta para cima
                min_neighbors = min(min_neighbors + 1, 20)
                print(f"minNeighbors: {min_neighbors}")
            elif key == 80:  # Seta para baixo
                min_neighbors = max(min_neighbors - 1, 1)
                print(f"minNeighbors: {min_neighbors}")
        elif key == ord('w') or key == ord('W'):  # W como alternativa para seta cima
            min_neighbors = min(min_neighbors + 1, 20)
            print(f"minNeighbors: {min_neighbors}")
        elif key == ord('s') or key == ord('S'):  # S como alternativa para seta baixo
            min_neighbors = max(min_neighbors - 1, 1)
            print(f"minNeighbors: {min_neighbors}")
    
    # Libera recursos
    cap.release()
    cv2.destroyAllWindows()

def detectar_rostos_tempo_real(scale_factor=1.1, min_neighbors=5):

    # Carrega o classificador Haar Cascade
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    
    if face_cascade.empty():
        print("ERRO: Não foi possível carregar o classificador Haar Cascade.")
        return
    
    # Inicializa captura de vídeo
    cap = cv2.VideoCapture(0)
    
    if not cap.isOpened():
        print("ERRO: Não foi possível acessar a webcam.")
        return
    
    print(f"Detecao facial iniciada com parametros:")
    print(f"- scaleFactor: {scale_factor}")
    print(f"- minNeighbors: {min_neighbors}")
    print("Pressione 'q' para sair ou 'ESC' para encerrar")
    
    while True:
        # Captura frame da webcam
        ret, frame = cap.read()
        
        if not ret:
            print("ERRO: Não foi possível capturar imagem da webcam.")
            break
        
        # Converte para escala de cinza
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        
        # Detecta rostos
        faces = face_cascade.detectMultiScale(
            gray,
            scaleFactor=scale_factor,
            minNeighbors=min_neighbors,
            minSize=(30, 30)
        )
        
        # Desenha retângulos ao redor dos rostos detectados
        for (x, y, w, h) in faces:
            cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 255, 0), 2)
        
        # Adiciona informações na tela
        cv2.putText(frame, f"Rostos detectados: {len(faces)}", (10, 30), 
                   cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)
        cv2.putText(frame, f"scaleFactor: {scale_factor}", (10, 60), 
                   cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 1)
        cv2.putText(frame, f"minNeighbors: {min_neighbors}", (10, 80), 
                   cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 1)
        cv2.putText(frame, "Pressione 'q' ou ESC para sair", (10, frame.shape[0] - 20), 
                   cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 1)
        
        # Exibe o frame com as detecções
        cv2.imshow('Detecao Facial - OpenCV Haar Cascade', frame)
        
        # Verifica teclas pressionadas
        key = cv2.waitKey(1) & 0xFF
        if key == ord('q') or key == 27:  # 'q' ou ESC
            break
    
    # Libera recursos
    cap.release()
    cv2.destroyAllWindows()

def main():

    # Função principal com menu de seleção
    
    print("=== DETECAO FACIAL COM OPENCV E HAAR CASCADE ===")
    print()
    
    print("Escolha o modo de operacao:")
    print("1 - Modo Avancado (Recomendado) - Controles interativos + Registro de rostos")
    print("2 - Modo Simples - Configuracao unica")
    print()
    
    try:
        opcao = input("Digite sua escolha (1-2): ").strip()
        
        if opcao == "1" or opcao == "":
            # Modo avançado
            detectar_rostos_tempo_real_avancado()
        elif opcao == "2":
            # Modo simples original
            print("\nEscolha uma configuracao de parametros:")
            print("1 - Padrao (scaleFactor=1.1, minNeighbors=5)")
            print("2 - Sensivel (scaleFactor=1.05, minNeighbors=3)")
            print("3 - Conservador (scaleFactor=1.3, minNeighbors=7)")
            print("4 - Personalizado")
            
            config_opcao = input("Digite sua escolha (1-4): ").strip()
            
            if config_opcao == "1":
                scale_factor = 1.1
                min_neighbors = 5
            elif config_opcao == "2":
                scale_factor = 1.05
                min_neighbors = 3
            elif config_opcao == "3":
                scale_factor = 1.3
                min_neighbors = 7
            elif config_opcao == "4":
                print("\nConfiguracoes personalizadas:")
                scale_factor = float(input("scaleFactor (recomendado 1.05-1.3): "))
                min_neighbors = int(input("minNeighbors (recomendado 3-8): "))
                
                if scale_factor <= 1.0:
                    print("AVISO: scaleFactor deve ser maior que 1.0. Usando valor padrao 1.1")
                    scale_factor = 1.1
                if min_neighbors < 1:
                    print("AVISO: minNeighbors deve ser maior que 0. Usando valor padrao 5")
                    min_neighbors = 5
            else:
                print("Opcao invalida. Usando configuracao padrao.")
                scale_factor = 1.1
                min_neighbors = 5
            
            detectar_rostos_tempo_real(scale_factor, min_neighbors)
        else:
            print("Opcao invalida. Usando modo avancado.")
            detectar_rostos_tempo_real_avancado()
            
    except ValueError:
        print("ERRO: Valores invalidos inseridos. Usando modo avancado.")
        detectar_rostos_tempo_real_avancado()
    except KeyboardInterrupt:
        print("\nPrograma interrompido pelo usuario.")
    except Exception as e:
        print(f"ERRO inesperado: {e}")
        print("Verifique se o OpenCV está instalado corretamente.")
        print("Para o modo avancado, instale tambem: pip install opencv-contrib-python")

if __name__ == "__main__":
    main()