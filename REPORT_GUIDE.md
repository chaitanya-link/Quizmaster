# DevOps Report Guide (based on your friend's QuizMaster report)

Your friend's report is a 13-page document with this structure. Copy the structure, replace names/roll numbers, and use your own screenshots.

## 1. Report structure to follow

| Page | Section | What to put |
|------|---------|-------------|
| 1 | Cover page | Project title, "A Mini Project Submitted in Partial fulfilment for the internal assessment for the subject 'DevOps'", MCA, college name and logo, your names + USNs, guide name, department, year |
| 2 | Table of Contents | Sections with page numbers |
| 3 | 1. Introduction (1.1) and 1.2 Objectives | Short intro, 10 numbered objectives |
| 4 | 1.3 Tools and Technologies, 1.4 Expected Outcome, 2. Docker-Based CI/CD Implementation | Tool list, outcome, short intro of the CI/CD flow |
| 5-12 | 3. Screenshots (3.1 to 3.11) | Each: heading, 3-6 line explanation, screenshot, **Result:** line |
| 13 | 4. Conclusion | One page summary |

Format used: Times New Roman, headers "QuizMaster | subject code", footer "Dept. of MCA BIT | page no.".

## 2. Screenshots you must take (checklist)

| # | Screenshot | How to get it |
|---|-----------|---------------|
| 3.1 | Docker commands | Command Prompt: `docker ps -a` and `docker images` |
| 3.2 | Docker Desktop | Containers tab showing `quizmaster-frontend` and `quizmaster-backend` running |
| 3.3 | Dockerfile | Open `frontend/Dockerfile` (and `backend/Dockerfile`) in VS Code |
| 3.4 | .dockerignore | VS Code |
| 3.5 | Shell script | `build-image.sh` in VS Code |
| 3.6 | Docker Compose | `compose.yaml` in VS Code |
| 3.7 | Jenkinsfile | `Jenkinsfile` in VS Code |
| 3.8 | GitHub repository | Repo main page showing all files |
| 3.9 | Jenkins pipeline configuration | Job > Configure > Pipeline section (Pipeline script from SCM, Git, repo URL, Script Path) |
| 3.10 | Jenkins console output | Build > Console Output, bottom part showing `Finished: SUCCESS` |
| 3.11 | Pipeline overview | Build > Pipeline Overview / Stages with all green |
| Extra (recommended) | Running app | Browser at http://localhost:8081 |
| Extra (recommended) | Auto-trigger proof | Jenkins build history showing a build started by "SCM change" / "GitHub push" after you pushed a commit |
| Extra (recommended) | GitHub commit history | Shows your second commit that triggered the pipeline |

## 3. Ready-to-paste text

### 1.1 Introduction
The project QuizMaster is a full-stack web-based quiz application deployed using Docker containerization and Jenkins Continuous Integration and Continuous Deployment (CI/CD). The frontend is built with HTML, CSS and JavaScript using Vite and served by Nginx, while the backend is a Node.js and Express REST API. The source code is maintained in GitHub. Docker containerizes both services, Docker Compose manages them together, and a shell script automates image creation. Jenkins is integrated with GitHub using Pipeline script from SCM, so every push to the repository automatically triggers a pipeline that installs dependencies, runs tests, builds the application, builds Docker images, verifies them and deploys the containers.

### 1.2 Objectives
1. To develop a full-stack QuizMaster application with a frontend and a REST API backend.
2. To understand Docker containerization and its importance in deployment.
3. To create Dockerfiles for the frontend (multi-stage) and backend.
4. To use Docker commands to create, manage and monitor images and containers.
5. To configure Docker Compose for multi-container management.
6. To develop a shell script that automates image building and container execution.
7. To maintain source code and configuration in GitHub.
8. To integrate Jenkins with GitHub using Pipeline script from SCM.
9. To automatically trigger the CI/CD pipeline on every push to GitHub.
10. To verify successful pipeline execution, image creation and deployment.

### 1.3 Tools and Technologies Used
- Frontend: HTML, CSS, JavaScript, Vite
- Backend: Node.js, Express
- Web server / reverse proxy: Nginx
- Containerization: Docker and Docker Desktop
- Container management: Docker Compose
- Automation: Shell script
- CI/CD: Jenkins
- Version control: Git and GitHub
- Code editor: Visual Studio Code

### 1.4 Expected Outcome
A containerized full-stack QuizMaster application with an automated CI/CD pipeline that, on every push to GitHub, checks out the code, installs dependencies, runs tests, builds the application, builds Docker images, verifies them and deploys the containers.

### Section 3 explanations (replace the friend's with these)

**3.3 Dockerfile** - The frontend Dockerfile uses a multi-stage build: (1) Node.js 20 Alpine is the build environment; (2) dependencies are installed with `npm install`; (3) the app is compiled with `npm run build`; (4) an Nginx Alpine image is the production environment; (5) the build output is copied to the Nginx directory; (6) port 80 is exposed. The backend Dockerfile uses Node.js 20 Alpine, installs production dependencies, copies the source and starts the Express server on port 5000.

**3.4 .dockerignore** - Excludes `node_modules`, `dist`, `.git` (and `test` for the backend) to keep the build context small.

**3.5 Shell script** - `build-image.sh` uses `#!/bin/bash`, enables `set -e`, builds `quizmaster-backend:latest` and `quizmaster-frontend:latest`, lists the images, removes old containers, starts the stack with Docker Compose and prints the URL http://localhost:8081.

**3.6 Docker Compose** - Defines two services, `backend` and `frontend`; sets image and container names; maps host port 8081 to container port 80; `depends_on` makes the frontend start after the backend; `restart: unless-stopped` restarts containers unless manually stopped.

**3.7 Jenkinsfile** - Declarative pipeline with stages: Checkout Source Code, Install Dependencies (backend and frontend in parallel), Run Tests, Build Application, Build Docker Images, Verify Docker Images, Deploy Containers. Triggers `githubPush()` and `pollSCM` start it automatically. It works on Windows (`bat`) and Linux (`sh`).

**3.8 GitHub repository** - Lists `backend`, `frontend`, `Jenkinsfile`, `compose.yaml`, `build-image.sh`, `.gitignore`, `README.md`.

**3.9 Jenkins pipeline configuration** - Pipeline > Pipeline script from SCM > Git > repository URL > branch `*/main` > Script Path `Jenkinsfile`; build trigger: Poll SCM / GitHub hook.

**3.10 Console output** - Shows all stages executed and the final line `Finished: SUCCESS`.

**3.11 Pipeline overview** - Green indicators for every stage.

### 4. Conclusion
The QuizMaster project successfully demonstrated a full-stack application packaged with Docker and delivered through a Jenkins CI/CD pipeline integrated with GitHub using Pipeline script from SCM. A push to the repository automatically triggers the pipeline, which installs dependencies, runs unit tests, builds the application, creates and verifies Docker images and deploys the containers with Docker Compose. The project gave practical knowledge of containerization, version control and automated build and deployment.

## 4. What your friend's report is missing (add these to score higher)

- Backend and API (theirs is frontend only): add an API table and a screenshot of http://localhost:8081/api/health or the running app.
- Proof of **automatic trigger on push** (your professor asked for this): screenshot a build triggered by a push.
- Running application screenshot.
- Unit tests stage: show the test output in the console.
- Architecture diagram (browser > Nginx > Express).
- A "Problems faced and solutions" paragraph (e.g. PATH issue for Docker in Jenkins, port 8080 clash).
- Future scope (e.g. push images to Docker Hub, add MongoDB, deploy to Kubernetes).
- Their report has small inconsistencies you should avoid: host port 8080 in the script vs 8081 in screenshots, and `compose.yml` vs `compose.yaml`. This project uses **8081** and **compose.yaml** everywhere.

## 5. Final submission checklist

- [ ] Names and USNs updated on the cover page
- [ ] All screenshots clear and in order
- [ ] Repository public and link written in the report
- [ ] Jenkins build shows `Finished: SUCCESS`
- [ ] App opens at http://localhost:8081
- [ ] At least two commits in GitHub, the second one triggering a build
- [ ] Table of contents page numbers match
