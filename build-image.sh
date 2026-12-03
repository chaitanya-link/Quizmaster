#!/bin/bash
# Builds both Docker images and (re)starts the QuizMaster containers.
set -e

echo "Building backend image..."
docker build -t quizmaster-backend:latest ./backend || { echo "Backend build failed"; exit 1; }

echo "Building frontend image..."
docker build -t quizmaster-frontend:latest ./frontend || { echo "Frontend build failed"; exit 1; }

echo "Build OK"
docker images | grep quizmaster

# Remove old containers if they exist
docker rm -f quizmaster-frontend quizmaster-backend 2>/dev/null || true

# Start with Docker Compose
docker compose up -d

echo "Running at http://localhost:8081"
