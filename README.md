# 💳 Identificador de Bandeira de Cartão de Crédito
Projeto desenvolvido durante o bootcamp TIVIT da DIO.me, proposto pelo professor Felipão.

Um aplicativo web interativo e seguro para identificar a bandeira de cartões de crédito através de validação com o algoritmo de Luhn.

## 📋 Descrição

Este projeto é uma solução completa e simplificada para identificar automaticamente a bandeira (issuer) de um cartão de crédito. A aplicação realiza validações robustas utilizando expressões regulares e o famoso algoritmo de Luhn para garantir a legitimidade do número inserido.

## 🎯 Funcionalidades

✅ **Identifica 10 bandeiras de cartão:**
- Visa
- Mastercard
- American Express
- Diners Club
- Discover
- Enroute
- JCB
- Voyager
- Hipercard
- Aura

✅ **Validações:**
- Verifica se o número contém apenas dígitos
- Aplica o algoritmo de Luhn para validação
- Remove espaços e hífens automaticamente
- Exibe mensagens de erro/sucesso claras

✅ **Interface amigável:**
- Design moderno e responsivo
- Funciona em desktop e mobile
- Campo de entrada com máximo de caracteres
- Busca ao pressionar Enter
- Mascara o número do cartão (mostra apenas os 4 últimos dígitos)

## 📁 Estrutura do Projeto

```
assets/
├── index.js           # Lógica de identificação de bandeiras
├── index.html         # Interface web
├── style.css          # Estilização
└── README.md          # Este arquivo
```

## 🚀 Como Usar

### 1. **Abrindo a aplicação:**
Abra o arquivo `index.html` no seu navegador favorito.

### 2. **Inserindo um número de cartão:**
- Digite o número do cartão no campo de entrada
- Pode incluir espaços ou hífens (serão removidos automaticamente)
- Máximo de 25 caracteres

### 3. **Identificando a bandeira:**
- Clique no botão "Identificar Bandeira"
- Ou pressione Enter após digitar
- Aguarde o resultado

### 4. **Interpretando os resultados:**
- ✅ **Sucesso (verde):** Mostra o nome da bandeira e número de dígitos
- ❌ **Erro (vermelho):** Exibe mensagem explicando o problema

## 💻 Tecnologia Utilizada

### Frontend
- **HTML5** - Estrutura da página
- **CSS3** - Estilização moderna com gradientes
- **JavaScript** - Lógica de validação

## 🔐 Segurança

- ⚠️ **IMPORTANTE:** Este é um projeto educacional. Nunca transmita números reais de cartão de crédito pela internet
- A validação é feita localmente no navegador
- Nenhum dado é armazenado ou enviado para servidores
- Use apenas números de teste para validação

## 📝 Exemplos de Números de Teste

**Visa (16 dígitos):**
```
4532015112830366
```

**Mastercard (16 dígitos):**
```
5425233010103442
```

**American Express (15 dígitos):**
```
378282246310005
```

**Diners Club (14 dígitos):**
```
36227206271667
```

**Discover (16 dígitos):**
```
6011111111111117
```

**JCB (16 dígitos):**
```
3530111333300000
```

**Hipercard (19 dígitos):**
```
3841000000000131
```

**Aura (16 dígitos):**
```
5078601721173425
```


