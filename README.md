# QuizMaster - Full-Stack DevOps Project

A full-stack quiz web application deployed with **Docker** and an automated **Jenkins CI/CD pipeline** triggered from **GitHub** (Pipeline script from SCM).

## Architecture

```
Browser --> Nginx (frontend container, port 8081 -> 80)
              |-- serves the Vite-built HTML/CSS/JS
              |-- /api/*  --> Node.js + Express (backend container, port 5000)
```

| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, JavaScript (Vite), served by Nginx |
| Backend | Node.js, Express REST API |
| Containers | Docker (multi-stage frontend build), Docker Compose |
| Automation | Shell script (`build-image.sh`) |
| CI/CD | Jenkins declarative pipeline (`Jenkinsfile`) |
| Version control | Git, GitHub |

## Project structure

```
quizmaster/
├── backend/
│   ├── src/ (app.js, server.js, questions.js)
│   ├── test/api.test.js
│   ├── Dockerfile
│   ├── .dockerignore
│   └── package.json
├── frontend/
│   ├── src/ (main.js, quiz.js, style.css)
│   ├── test/quiz.test.js
│   ├── index.html
│   ├── nginx.conf
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── vite.config.js
│   └── package.json
├── compose.yaml
├── build-image.sh
├── Jenkinsfile
└── .gitignore
```

## API

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/health | Health check |
| GET | /api/questions | Questions (correct answers hidden) |
| POST | /api/submit | Score answers, add to leaderboard |
| GET | /api/leaderboard | Top 10 scores |

## Quick start (Docker)

```bash
docker compose up -d --build
# open http://localhost:8081
```

See `STEPS.md` for the complete GitHub + Jenkins + Docker walkthrough.
