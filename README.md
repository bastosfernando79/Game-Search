# 🎮 Game Search

Aplicação web para buscar informações sobre jogos a partir de um dataset de vendas de video games. Digite o nome de um jogo e veja os consoles em que ele roda, gênero, publisher, desenvolvedora, nota da crítica, total de vendas e ano de lançamento.

---

## 🖥️ Tecnologias

**Backend**
- [Python 3](https://www.python.org/)
- [FastAPI](https://fastapi.tiangolo.com/) — framework para criação da API REST
- [pandas](https://pandas.pydata.org/) — leitura e filtragem do dataset CSV
- [Uvicorn](https://www.uvicorn.org/) — servidor ASGI

**Frontend**
- [React](https://react.dev/) — interface do usuário
- [Vite](https://vitejs.dev/) — bundler e servidor de desenvolvimento

---

## 📊 Dataset

O dataset utilizado é o `Video_Games_Sales_Cleaned.csv`, contendo informações sobre vendas de jogos ao redor do mundo.

| Coluna | Descrição |
|---|---|
| `title` | Nome do jogo |
| `console` | Console(s) em que o jogo está disponível |
| `genre` | Gênero do jogo |
| `publisher` | Empresa publicadora |
| `developer` | Empresa desenvolvedora |
| `critic_score` | Nota da crítica |
| `total_sales` | Total de vendas globais (em milhões) |
| `release_year` | Ano de lançamento |

---

## 🚀 Como rodar o projeto

### Pré-requisitos

- Python 3.10+
- Node.js 18+
- npm

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/game-search.git
cd game-search
```

### 2. Backend

```bash
cd backend
pip install fastapi uvicorn pandas
python -m uvicorn main:app --reload
```

A API estará disponível em `http://localhost:8000`.

> Coloque o arquivo `Video_Games_Sales_Cleaned.csv` dentro da pasta `backend/` e ajuste o caminho no `main.py` se necessário.

### 3. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

---

## 📁 Estrutura do projeto

```
game-search/
├── backend/
│   ├── main.py
│   └── Video_Games_Sales_Cleaned.csv
└── frontend/
    └── src/
        └── App.jsx
```

---

## 📄 Licença

Este projeto está sob a licença MIT.
