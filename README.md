# Gut Health Tracking App Monorepo

This is a monorepo for a gut health tracking app with React Native (Expo) mobile app and FastAPI backend.

## Disclaimer

This app is for wellness tracking only. It does not provide medical advice, diagnosis, or treatment. All recommendations are educational suggestions and self-care tips. If you experience severe symptoms, seek immediate medical care.

## Run Locally

### Prerequisites

- Docker + Docker Compose
- Node.js 18+ and npm

### 1) Start backend (API + Postgres)

From the repo root:

```bash
docker compose -f infra/docker-compose.yml up --build
```

This starts:

- API: `http://localhost:8000`
- Postgres: `localhost:5432`
- OpenAPI docs: `http://localhost:8000/docs`

### 2) Seed demo data (optional but recommended)

In a new terminal from repo root:

```bash
python services/api/seed.py
```

### 3) Start mobile app (Expo)

In another terminal:

```bash
cd apps/mobile
npm install
npm run start
```

Then open the Expo UI and run on iOS simulator, Android emulator, or Expo Go.

### 4) If using Expo Go on a physical device

The app currently calls `http://localhost:8000`. On a phone, `localhost` points to the phone itself, not your computer.

Update API URLs in the mobile app to your machine LAN IP, for example:

`http://192.168.1.10:8000`

Then restart Expo.

## API Docs

Visit http://localhost:8000/docs for OpenAPI docs.

## Seed Data

Run the seed script after starting the API: `python services/api/seed.py`

## Export Data

Use the export endpoint to download CSV.
