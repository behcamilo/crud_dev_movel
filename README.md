# CRUD de Usuários — Node.js + Flutter

Projeto fullstack com backend em Node.js e frontend em Flutter Web, comunicando-se via API REST para gerenciar usuários.

---

## Estrutura do Repositório

```
/
├── backend_crud/    # API REST com Node.js, Express, PostgreSQL e Swagger
└── frontend_crud/   # Aplicativo Flutter Web que consome a API
```

---

## Tecnologias

| Camada    | Tecnologias                                              |
|-----------|----------------------------------------------------------|
| Backend   | Node.js, Express.js, PostgreSQL, Docker, Swagger/OpenAPI |
| Frontend  | Flutter, Dart, pacote `http`, Material Design            |

---

## Pré-requisitos

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) v18+
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (em execução)
- [Flutter SDK](https://docs.flutter.dev/get-started/install)

---

## Como Rodar

### 1. Clonar o repositório

```bash
git clone <URL_DO_REPOSITORIO>
cd <NOME_DA_PASTA>
```

### 2. Subir o Backend

```bash
cd backend_crud

# Sobe o PostgreSQL e o pgAdmin via Docker
docker compose up -d

# Instala as dependências
npm install

# Inicia o servidor (reinicia automaticamente ao salvar)
node --watch server.js
```

A API ficará disponível em `http://localhost:3000`.  
Documentação interativa (Swagger): `http://localhost:3000/api-docs`

### 3. Subir o Frontend

```bash
cd frontend_crud

# Instala as dependências
flutter pub get

# Roda no Chrome
flutter run -d chrome
```

> O frontend espera o backend rodando em `http://127.0.0.1:3000`. Use `127.0.0.1` em vez de `localhost` para evitar problemas de resolução no Flutter Web.

---

## Arquitetura do Frontend

```
lib/
├── main.dart                   # Ponto de entrada, tema
├── models/usuario_model.dart   # Mapeamento JSON <-> Dart
├── services/api_service.dart   # Comunicação com a API
└── screens/
    ├── tela_principal.dart     # Menu de navegação
    ├── tela_cadastro.dart      # Formulário de cadastro (POST)
    └── tela_listagem.dart      # Listagem de usuários (GET)
```

---

## Resolução de Problemas

**`ClientException: Failed to fetch`**
1. Verifique se o servidor Node.js está rodando (`node --watch server.js`).
2. Confirme que `baseUrl` em `api_service.dart` usa `http://127.0.0.1:3000`.
3. Certifique-se que `app.use(cors())` está configurado **antes** das rotas no `app.js`.
