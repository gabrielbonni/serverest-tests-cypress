
# 🚀 Testes Automatizados com Cypress – ServeRest

![Cypress](https://img.shields.io/badge/Cypress-%2300D8B6.svg?style=for-the-badge&logo=cypress&logoColor=white)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow?style=for-the-badge)
![License](https://img.shields.io/badge/uso-educacional-blue?style=for-the-badge)

Este repositório foi criado para demonstrar e praticar testes automatizados de ponta a ponta (**E2E**) com o **Cypress**, abrangendo **frontend** e **API** da aplicação [ServeRest](https://serverest.dev/).

---

## 🧪 O que está sendo testado?

### 🖥️ Frontend

Testes na interface web validando cenários completos de login, cadastro e redirecionamento.

#### ✅ Cenários:

1. **Login inválido**
   - Verifica campos visíveis
   - Tenta login com credenciais erradas
   - Valida a mensagem de erro e a permanência na URL correta

2. **Cadastro de usuário**
   - Acessa tela de cadastro
   - Preenche dados obrigatórios
   - Valida sucesso ou falha por email duplicado
   - Confirma redirecionamento ou permanência na tela

3. **Login válido**
   - Login com usuário real
   - Validação de redirecionamento para `/admin/home`

---

### 🔌 API

Testes diretos nos endpoints da [API REST do ServeRest](https://serverest.dev/#/).

#### ✅ Cenários:

1. **GET /usuarios**
   - Valida status, corpo e estrutura da resposta

2. **POST /usuarios**
   - Cadastra novo usuário
   - Verifica sucesso ou falha (email duplicado)
   - Captura o `_id` do usuário criado

3. **POST /login**
   - Realiza login com usuário válido
   - Valida presença do `token` no retorno

---

## ⚙️ Como executar o projeto

### 📌 Pré-requisitos

- Node.js (v16 ou superior)
- npm (gerenciado com o Node)

### 💻 Instalação

```bash
git clone https://github.com/gabrielbonni/serverest-tests-cypress.git
cd serverest-tests-cypress
npm install
```

### ▶️ Executando os testes

#### 🖼️ Modo interativo (com interface gráfica):

```bash
npx cypress open
```

#### 💻 Modo headless (via terminal):

```bash
npx cypress run
```

---

## 🗂️ Estrutura de pastas

```
cypress/
├── e2e/
│   ├── frontend.spec.js     # Testes de interface (UI)
│   └── api.spec.js          # Testes da API REST
├── support/
│   └── e2e.js               # Setup global dos testes
```

---

## 📌 Boas práticas adotadas

- Nomes claros e descritivos para os testes
- Cobertura de caminhos positivos e negativos
- Validações de mensagens e URLs com precisão
- Logs de apoio para depuração (`cy.log`)
- Separação clara de testes de API e UI

---

## 👨‍💻 Autor

Desenvolvido por **Gabriel Bonni**  
💼 [LinkedIn](https://www.linkedin.com/in/gabrielbonni)  
💻 [GitHub](https://github.com/gabrielbonni)

---

## 📄 Licença

Projeto livre para fins **de testes e de aprendizado**.  

---
