# Detecção e Reconhecimento Facial com OpenCV e Haar Cascade

## Objetivo

Este projeto implementa um sistema avançado de detecção e reconhecimento facial em tempo real utilizando OpenCV e classificadores Haar Cascade. O sistema captura vídeo da webcam, identifica rostos humanos, permite registro de rostos com nomes associados e reconhece pessoas previamente cadastradas.

## Funcionalidades

- Detecção facial em tempo real
- Registro e armazenamento de rostos com nomes
- Reconhecimento de pessoas cadastradas
- Controles interativos durante execução
- Ajuste de parâmetros sem reiniciar o programa
- Duas modalidades: Modo Avançado e Modo Simples

## Execução

### Pré-requisitos
- Python 3.7 ou superior
- Webcam funcional conectada ao computador

### Instalação das Dependências

Execute os seguintes comandos para instalar as bibliotecas necessárias:

```bash
pip install opencv-python opencv-contrib-python
```

### Como Executar

1. Navegue até o diretório do projeto
2. Execute o arquivo principal:

```bash
python main.py
```

3. Escolha entre os modos disponíveis:
   - **Modo Avançado (Recomendado)**: Controles interativos + Sistema de registro
   - **Modo Simples**: Funcionamento básico com configuração única

## Modo Avançado - Controles Interativos

### Controles do Teclado:
- **R**: Registrar rosto (processo completo)
- **1, 2, 3**: Mudar entre configurações predefinidas de parâmetros
- **+ ou =**: Aumentar scaleFactor
- **-**: Diminuir scaleFactor  
- **W/S ou Setas**: Ajustar minNeighbors
- **Q ou ESC**: Sair do programa

### Processo de Registro de Rostos:
1. Posicione o rosto na frente da câmera
2. Pressione **R** para capturar automaticamente
3. Digite o nome da pessoa no terminal
4. Pressione **ENTER** para salvar
5. O rosto será registrado e reconhecido automaticamente

## Dependências

- **opencv-python**: Biblioteca de visão computacional
- **opencv-contrib-python**: Módulos adicionais incluindo reconhecimento facial
- **numpy**: Processamento numérico (instalado automaticamente com OpenCV)
- **pickle**: Armazenamento de dados (biblioteca padrão Python)

## Arquivos Gerados

O programa cria automaticamente:
- **rostos_registrados/**: Pasta com imagens dos rostos capturados
- **dados_rostos.pkl**: Arquivo com dados de treinamento do reconhecedor

## Explicação dos Parâmetros

### scaleFactor
- **Descrição**: Define quanto a imagem é reduzida a cada escala durante a detecção
- **Valores recomendados**: 1.05 a 1.3
- **Impacto**: 
  - Valores menores (1.05-1.1): Detectam mais rostos, incluindo menores, mas aumentam tempo de processamento
  - Valores maiores (1.3+): Processamento mais rápido, mas podem não detectar rostos pequenos

### minNeighbors
- **Descrição**: Número mínimo de detecções vizinhas necessárias para confirmar um rosto
- **Valores recomendados**: 3 a 8
- **Impacto**:
  - Valores menores (3-4): Detectam mais rostos mas podem gerar falsos positivos
  - Valores maiores (6+): Reduzem falsos positivos mas podem não detectar alguns rostos verdadeiros

## Configurações Sugeridas por Cenário

- **Detecção máxima**: scaleFactor=1.05, minNeighbors=3
- **Uso geral**: scaleFactor=1.1, minNeighbors=5
- **Precisão alta**: scaleFactor=1.3, minNeighbors=7

## Sistema de Reconhecimento Facial

O projeto utiliza o algoritmo **LBPH (Local Binary Patterns Histograms)** para reconhecimento:

### Como Funciona:
1. **Registro**: Captura múltiplas amostras do rosto e treina o modelo
2. **Armazenamento**: Salva dados em arquivo pickle para persistência
3. **Reconhecimento**: Compara rostos detectados com base de dados
4. **Confiança**: Exibe nível de confiança do reconhecimento (0-100)

### Precisão:
- Valores de confiança < 50: Reconhecimento muito confiável
- Valores 50-80: Reconhecimento moderado
- Valores > 100: Pessoa não reconhecida (exibe "Desconhecido")

## Nota Ética sobre Uso de Dados Faciais

**IMPORTANTE**: Este software captura, armazena e processa dados biométricos faciais.

### Considerações Éticas e Legais:
- **Consentimento**: Sempre obtenha consentimento explícito antes de registrar dados faciais
- **Privacidade**: O sistema armazena dados localmente - gerencie com segurança
- **Uso Responsável**: Utilize apenas para fins educacionais, desenvolvimento ou aplicações autorizadas
- **Legislação**: Respeite leis locais de proteção de dados (LGPD, GDPR, etc.)
- **Transparência**: Informe claramente quando o sistema estiver em funcionamento
- **Direito ao Esquecimento**: Implemente formas de remover dados quando solicitado

### Recomendações de Segurança:
- Não utilize em espaços públicos sem autorização
- Não colete dados de menores sem consentimento dos responsáveis
- Mantenha arquivos de dados em local seguro
- Considere criptografia para dados sensíveis em produção
- Implemente logs de auditoria para uso em sistemas críticos

## Limitações Técnicas

### Detecção:
- Detecta apenas rostos frontais ou levemente angulados
- Sensível a condições de iluminação
- Pode gerar falsos positivos em objetos com padrões similares a rostos
- Performance varia conforme hardware disponível

### Reconhecimento:
- Requer múltiplas amostras para maior precisão
- Sensível a mudanças de iluminação, ângulo e expressão
- Não funciona adequadamente com óculos escuros ou máscaras
- Precisão diminui com alterações significativas na aparência