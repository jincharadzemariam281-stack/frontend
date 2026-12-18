# SYNAPSE Frontend (`synapse-frontend`)

React + Vite editorial web application for **SYNAPSE — An Independent AI Learning & Discovery Platform**.

## Overview

SYNAPSE combines an editorial science-publication aesthetic with interactive educational features:
- **Homepage** — Editorial landing page featuring core AI disciplines, featured essay, curated dispatches, and a local Personal Learning Ledger.
- **Explore AI** — Searchable and filterable encyclopedia covering 12 core AI topics with dedicated detail pages (`/explore/:id`).
- **SYNAPSE AI Studio** — Adaptive Gemini-powered AI tutor routed securely through the Express backend with learning-level and response-style controls.
- **Knowledge Quiz** — Multi-category assessment engine with immediate explanatory feedback, progress tracking, score summary, and optional Gemini quiz generation.
- **Discover** — Curated educational essays on AI research highlights, structural biology, interpretability, and efficient machine learning.
- **About** — Platform manifesto, architecture overview, and local progress controls.

## Technology Stack

- **React** (`^19.0.0`)
- **Vite** (`^6.2.0`)
- **React Router** (`^7.1.0`)
- **Axios** (`^1.7.9`)
- **Lucide React** (`^1.0.0`)
- **CSS Variables & Modular Page/Component Stylesheets**

## Installation & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   Copy `.env.example` to `.env` and point `VITE_API_URL` to your running `synapse-backend` instance:
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_API_URL=http://localhost:3000
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Environment Variables

| Variable | Required | Description |
| :--- | :--- | :--- |
| `VITE_API_URL` | Yes | Base URL of the `synapse-backend` API (e.g. `http://localhost:3000` locally or `https://synapse-backend.onrender.com` in production) |

## API Endpoints Consumed

All requests are sent via `src/services/api.js` using Axios:
- `GET /api/topics` & `GET /api/topics/:id`
- `GET /api/quiz`
- `GET /api/discover` & `GET /api/discover/:id`
- `POST /api/ai/chat`
- `POST /api/ai/generate-quiz`
- `GET /api/health`

## Render Deployment

1. Push `synapse-frontend` to its own GitHub repository (`.env` is excluded via `.gitignore`).
2. Create a new **Static Site** on Render connected to the repository.
3. Configure:
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. Add a rewrite rule (or use included `public/_redirects` / `render.yaml`) so all SPA routes rewrite to `/index.html`.
5. Set environment variable in Render Dashboard:
   - `VITE_API_URL=https://<your-deployed-backend-url>`
