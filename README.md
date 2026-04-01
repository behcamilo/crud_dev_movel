# CRUD de Usuários — Node.js + Flutter

Projeto fullstack com backend em Node.js e frontend em Flutter Web, comunicando-se via API REST para gerenciamento de usuários.

---

## Funcionalidades

* Criar usuários
* Listar usuários
* Atualizar usuários
* Deletar usuários

---

## Estrutura do Repositório

```
/
├── backend_crud/    # API REST com Node.js, Express, PostgreSQL e Swagger
└── frontend_crud/   # Aplicativo Flutter Web que consome a API
```

---

## Tecnologias

| Camada   | Tecnologias                                              |
| -------- | -------------------------------------------------------- |
| Backend  | Node.js, Express.js, PostgreSQL, Docker, Swagger/OpenAPI |
| Frontend | Flutter, Dart, pacote `http`, Material Design            |

---

## Pré-requisitos

* Git
* Node.js (v18 ou superior)
* Docker (em execução)
* Flutter SDK

---

## Como Rodar

### 1. Clonar o repositório

```bash
git clone https://github.com/behcamilo/crud_dev_movel.git
cd dev_movel
```

---

### 2. Subir o Backend

```bash
cd backend_crud

# Subir banco de dados (PostgreSQL)
docker compose up -d

# Instalar dependências
npm install

# Iniciar servidor
node --watch server.js
```

A aplicação backend estará disponível em:
http://localhost:3000

A documentação da API (Swagger) também pode ser acessada em:
http://localhost:3000/api-docs

Nesta implementação, a interface do Swagger está configurada na rota principal da aplicação, podendo ser acessada diretamente em http://localhost:3000.

---

### 3. Subir o Frontend

```bash
cd frontend_crud

# Instalar dependências
flutter pub get

# Executar no navegador
flutter run -d chrome
```

---

## Acesso à Aplicação

Ao executar o Flutter Web, a aplicação abrirá automaticamente no navegador em um endereço como:

[http://localhost:XXXXX](http://localhost:XXXXX)

A porta pode variar a cada execução.

---

## Arquitetura do Frontend

```
lib/
├── models/usuario_model.dart
├── screens/
│   ├── tela_principal.dart
│   ├── tela_cadastro.dart
│   ├── tela_listagem.dart
│   └── tela_edicao.dart
├── services/api_service.dart
└── main.dart
```

---

## Observação

Projeto desenvolvido para fins acadêmicos na disciplina de Desenvolvimento Móvel.
