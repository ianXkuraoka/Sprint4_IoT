# Instruções de Uso - Sistema Avançado

## Modo Avançado - Guia Completo

### Inicialização
1. Execute: `python main.py`
2. Escolha "1" para Modo Avançado
3. A janela de vídeo abrirá com informações sobrepostas

### Interface Visual
- **Verde**: Modo detecção normal
- **Amarelo**: Modo registro ativo
- **Texto no rosto**: Nome + confiança do reconhecimento
- **Informações superiores**: Contador de rostos, parâmetros atuais
- **Informações inferiores**: Instruções de controle

### Fluxo de Registro
1. **Ativar registro**: Pressione 'R'
2. **Posicionar rosto**: Coloque o rosto na área detectada (retângulo amarelo)
3. **Capturar**: Pressione SPACE
4. **Nomear**: Digite o nome no terminal quando solicitado
5. **Confirmação**: Sistema exibirá sucesso e começará reconhecimento automático

### Ajuste de Parâmetros em Tempo Real
- **Configurações rápidas**: 1 (padrão), 2 (sensível), 3 (conservador)  
- **Ajuste fino scaleFactor**: + para aumentar, - para diminuir
- **Ajuste fino minNeighbors**: ↑ para aumentar, ↓ para diminuir

### Interpretação dos Resultados
- **Nome + número baixo**: Pessoa reconhecida com alta confiança
- **Nome + número alto**: Reconhecimento incerto
- **"Desconhecido"**: Pessoa não cadastrada ou confiança muito baixa

### Dicas para Melhor Performance
- Iluminação uniforme no rosto
- Evitar sombras fortes
- Rosto centralizado na tela
- Registrar múltiplas expressões da mesma pessoa (execute registro várias vezes)
- Para pessoas com óculos: registrar com e sem óculos

### Solução de Problemas Comuns
- **Não detecta rostos**: Diminua scaleFactor ou minNeighbors
- **Muitos falsos positivos**: Aumente scaleFactor ou minNeighbors  
- **Reconhecimento impreciso**: Registre mais amostras da mesma pessoa
- **Performance lenta**: Aumente scaleFactor

## Estrutura de Arquivos Criados

```
deteccao-facial/
├── main.py
├── README.md  
├── explicativo.txt
├── guia_uso.md           # Este arquivo
├── rostos_registrados/   # Imagens capturadas
│   ├── pessoa1_1.jpg
│   ├── pessoa1_2.jpg
│   └── ...
└── dados_rostos.pkl      # Dados do modelo treinado
```

## Backup e Migração

### Para fazer backup dos rostos registrados:
```bash
# Copie estes arquivos:
cp dados_rostos.pkl backup/
cp -r rostos_registrados/ backup/
```

### Para restaurar em outra máquina:
```bash
# Cole os arquivos na mesma pasta do main.py
# O sistema carregará automaticamente os dados
```

## Comandos Avançados

### Resetar sistema (apagar todos os rostos):
```bash
rm -rf rostos_registrados/
rm dados_rostos.pkl
```

### Verificar rostos registrados:
```bash
ls rostos_registrados/
# Conta quantas pessoas: ls rostos_registrados/ | cut -d'_' -f1 | sort -u | wc -l
```