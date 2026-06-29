# Plataforma de Podcasts e Áudios — API REST

API REST desenvolvida para o **Trabalho Final da disciplina de Cloud Computing** (UNIDAVI),
com foco em desenvolvimento de API, cultura DevOps e Integração Contínua (CI) usando GitHub Actions.

O tema é uma **Plataforma de Podcasts e Áudios**, cuja entidade central é o recurso `podcasts`.

[![CI](https://github.com/yanclopes/trabalho-final-cc/actions/workflows/ci.yml/badge.svg)](https://github.com/yanclopes/trabalho-final-cc/actions/workflows/ci.yml)

---

## 🧱 Tecnologias

- **Node.js 20**
- **Express** (framework HTTP)
- **Jest** + **Supertest** (testes unitários)
- **ESLint** (análise estática)
- **Docker** (containerização)
- **GitHub Actions** (CI)

---

## 📂 Estrutura de diretórios

```
trabalho-final-cc/
├── api/
│   ├── index.js              # Código-fonte da API (rotas Express)
│   ├── package.json          # Dependências e scripts
│   ├── .eslintrc.json        # Configuração do ESLint
│   ├── data/
│   │   └── podcasts.json      # Dados simulados (12 registros)
│   └── tests/
│       └── api.test.js        # Testes unitários (Jest + Supertest)
├── .github/
│   └── workflows/
│       └── ci.yml             # Pipeline de Integração Contínua
├── Dockerfile                 # Imagem Docker da API
├── .dockerignore
├── .gitignore
└── README.md
```

---

## 📡 Rotas da API

| Método | Rota              | Descrição                                   | Códigos HTTP |
|--------|-------------------|---------------------------------------------|--------------|
| GET    | `/status`         | Saúde da aplicação (nome, versão, status)   | 200          |
| GET    | `/podcasts`       | Lista todos os podcasts (mín. 10 registros) | 200, 500     |
| GET    | `/podcasts/{id}`  | Retorna um único podcast pelo id            | 200, 404, 500|

### Exemplos de resposta

**`GET /status`**
```json
{
  "nome": "API Plataforma de Podcasts e Áudios",
  "versao": "1.0.0",
  "status": "online"
}
```

**`GET /podcasts`**
```json
{
  "total": 12,
  "dados": [
    {
      "id": 1,
      "titulo": "Café Brasil",
      "autor": "Luciano Pires",
      "categoria": "Sociedade e Cultura",
      "duracaoSegundos": 2940
    }
  ]
}
```

**`GET /podcasts/99999` (não encontrado)**
```json
{
  "erro": "Podcast com id 99999 não encontrado."
}
```

---

## ✅ Pré-requisitos

- [Node.js 20+](https://nodejs.org/) e npm instalados
  (verifique com `node --version` e `npm --version`)
- (Opcional) [Docker](https://www.docker.com/) para execução em container

---

## ▶️ Execução local (sem container)

```bash
# 1. Clonar o repositório
git clone https://github.com/yanclopes/trabalho-final-cc.git
cd trabalho-final-cc/api

# 2. Instalar as dependências
npm install

# 3. Iniciar a API
npm start
```

A API ficará disponível em **http://localhost:3000**.

Teste rapidamente:
```bash
curl http://localhost:3000/status
curl http://localhost:3000/podcasts
curl http://localhost:3000/podcasts/1
```

### Rodar os testes
```bash
cd api
npm test
```

### Rodar a análise estática (lint)
```bash
cd api
npm run lint
```

---

## 🐳 Execução com container (Docker)

A partir da **raiz do repositório** (onde está o `Dockerfile`):

```bash
# 1. Construir a imagem
docker build -t yanclops/trabalho-final-cc:latest .

# 2. Executar o container (mapeando a porta 3000)
docker run -p 3000:3000 yanclops/trabalho-final-cc:latest
```

A API ficará disponível em **http://localhost:3000**.

### (Opcional) Publicar a imagem no Docker Hub
```bash
docker login
docker push yanclops/trabalho-final-cc:latest
```

---

## 🔁 Integração Contínua (CI)

A cada `push` ou `pull request` na branch `main`, o pipeline definido em
`.github/workflows/ci.yml` executa automaticamente.

**Job `build-e-testes` (CI):**
1. Checkout do código
2. Configuração do Node.js 20
3. Instalação das dependências (`npm ci`)
4. Análise estática com ESLint (`npm run lint`)
5. Execução dos testes unitários com cobertura (`npm test`)
6. Publicação do relatório de cobertura como artefato

**Job `deploy` (CD):** roda **apenas em push na `main`** e **somente se o job de testes
passar**. Faz build da imagem Docker e push para o Docker Hub
(`yanclops/trabalho-final-cc`).

> O deploy depende de dois **secrets** configurados no repositório
> (Settings → Secrets and variables → Actions):
> - `DOCKERHUB_USERNAME` → `yanclops`
> - `DOCKERHUB_TOKEN` → um *Access Token* gerado no Docker Hub

O status pode ser acompanhado na aba **Actions** do repositório.

---

## 🤖 Uso de IA

A ferramenta de IA generativa **Claude (Anthropic)** foi utilizada para: gerar os **dados
simulados** de `api/data/podcasts.json` (a partir da estrutura de campos definida por mim), gerar
os **comentários explicativos** do código (`index.js`, testes e `ci.yml`) e **apoiar a redação** do
relatório técnico e deste README. A lógica da API, as rotas, os testes e o pipeline foram definidos
e escritos por mim, assim como a revisão de todos os dados e comentários.

---

## 👤 Autor

- GitHub: [@yanclopes](https://github.com/yanclopes)
- Docker Hub: [yanclops](https://hub.docker.com/u/yanclops)

Trabalho Final — Cloud Computing — UNIDAVI — 2026.
