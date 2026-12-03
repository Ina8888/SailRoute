# SailRoute

Sailing routing application with a Next.js web frontend, a FastAPI Python routing engine, and a PostGIS database.

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (or Docker Engine + Docker Compose)
- [Python 3.11+](https://www.python.org/downloads/)
- [Node.js 20+](https://nodejs.org/) and `npm`

---

## 1. Database Setup (PostgreSQL + PostGIS)

PostgreSQL is configured via environment variables and bound strictly to `127.0.0.1:5432` in `sailroute-diploma/docker-compose.yml`.

### macOS / Linux (bash/zsh)

```bash
cd sailroute-diploma
cp .env.example .env
# Edit .env and replace POSTGRES_PASSWORD with a local password
docker compose up -d
```

### Windows (PowerShell)

```powershell
cd sailroute-diploma
Copy-Item .env.example .env
# Edit .env and replace POSTGRES_PASSWORD with a local password
docker compose up -d
```

---

## 2. Routing Engine Backend (`sailroute-diploma/routing-engine`)

Create and activate a fresh Python virtual environment, install dependencies, and start the FastAPI server:

### macOS / Linux (bash/zsh)

```bash
cd sailroute-diploma/routing-engine
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Windows (PowerShell)

```powershell
cd sailroute-diploma\routing-engine
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

> **Note for `cfgrib`:** On macOS/Linux, `cfgrib` requires the `eccodes` C library (`brew install eccodes` on macOS or `sudo apt-get install libeccodes-dev` on Ubuntu/Debian) if prebuilt wheels are unavailable for your architecture.

The backend API will be available at `http://127.0.0.1:8000`.

---

## 3. Web Frontend (`sailroute-diploma/web`)

In a new terminal, install Node dependencies and start the Next.js development server:

```bash
cd sailroute-diploma/web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
