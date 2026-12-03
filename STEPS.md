# Complete Steps: Run QuizMaster on Docker, GitHub and Jenkins

These steps assume **Windows** (like your friend's report). Linux/macOS notes are included where different.

---

## PART 1 - Install prerequisites (one time)

| Tool | Download | Check |
|------|----------|-------|
| Node.js 20+ | https://nodejs.org | `node -v` and `npm -v` |
| Git | https://git-scm.com | `git --version` |
| Docker Desktop | https://www.docker.com/products/docker-desktop | `docker --version` |
| Jenkins (LTS) | https://www.jenkins.io/download | opens at http://localhost:8080 |
| VS Code (editor) | https://code.visualstudio.com | |

Start Docker Desktop and wait until it says **Engine running**.

---

## PART 2 - Run locally without Docker (optional test)

```bash
# Terminal 1
cd quizmaster/backend
npm install
npm test
npm start            # API on http://localhost:5000

# Terminal 2
cd quizmaster/frontend
npm install
npm test
npm run dev          # App on http://localhost:5173
```

---

## PART 3 - Run with Docker

Open Command Prompt / PowerShell inside the `quizmaster` folder.

**Option A - Docker Compose (recommended):**
```bash
docker compose up -d --build
```

**Option B - Shell script (Git Bash on Windows, or Linux/macOS):**
```bash
bash build-image.sh
```

Open **http://localhost:8081**. 

Useful commands (take screenshots of these for the report):
```bash
docker ps -a
docker images
docker compose logs
docker compose down
```

> Port 8081 is used because Jenkins already uses 8080.

---

## PART 4 - Push the project to GitHub

1. Create an account at https://github.com and click **New repository**.
2. Name it `Quizmaster`, set it **Public**, do **not** add a README, click **Create**.
3. In the `quizmaster` folder:
```bash
git init
git add .
git commit -m "Initial commit - QuizMaster application"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/Quizmaster.git
git push -u origin main
```
4. Refresh the GitHub page. You must see: `backend`, `frontend`, `Jenkinsfile`, `compose.yaml`, `build-image.sh`, `.gitignore`.
   (Screenshot this for the report.)

If asked to sign in, use your GitHub username and a **Personal Access Token** (GitHub > Settings > Developer settings > Personal access tokens) as the password.

---

## PART 5 - Set up Jenkins

### 5.1 First-time setup
1. Open http://localhost:8080 and unlock with the initial admin password (shown in the Jenkins log, or `C:\ProgramData\Jenkins\.jenkins\secrets\initialAdminPassword` on Windows).
2. Choose **Install suggested plugins** and create an admin user.
3. Make sure these plugins are installed (Manage Jenkins > Plugins > Installed): **Git**, **Pipeline**, **GitHub**.

### 5.2 Let Jenkins use Docker and Node
Jenkins runs as a service and must find `docker`, `node` and `npm`.
- **Windows:** restart the Jenkins service after installing Docker Desktop and Node so PATH is refreshed (`services.msc` > Jenkins > Restart). Make sure Docker Desktop is running.
- If Jenkins still says `docker is not recognized`, add the Docker bin folder to PATH: Manage Jenkins > System > Global properties > Environment variables > Name `PATH`, Value `C:\Program Files\Docker\Docker\resources\bin;C:\Program Files\nodejs;%PATH%` (adjust the paths to your machine).
- **Linux:** `sudo usermod -aG docker jenkins` then `sudo systemctl restart jenkins`.

### 5.3 Create the pipeline job (Pipeline script from SCM)
1. Dashboard > **New Item** > name `Quizmaster-Pipeline` > select **Pipeline** > OK.
2. Scroll to **Pipeline** section:
   - **Definition:** `Pipeline script from SCM`
   - **SCM:** `Git`
   - **Repository URL:** `https://github.com/<YOUR-USERNAME>/Quizmaster.git`
   - **Branch Specifier:** `*/main`
   - **Script Path:** `Jenkinsfile`
3. Under **Build Triggers** tick **Poll SCM** with schedule `H/2 * * * *` (the Jenkinsfile also sets this) and optionally **GitHub hook trigger for GITScm polling**.
4. **Save**.

### 5.4 Build in Jenkins
1. Click **Build Now**.
2. Open build #1 > **Console Output**. The last line must be `Finished: SUCCESS`.
3. Open **Pipeline Overview** (or Stages view) and screenshot the green stages.
4. After deploy, open http://localhost:8081.

---

## PART 6 - Automatic trigger on every push

You have two ways. Polling needs no extra setup; the webhook is instant.

### Option 1: Poll SCM (works on localhost)
Already configured (`pollSCM('H/2 * * * *')`). Every ~2 minutes Jenkins checks GitHub and builds if there is a new commit.

**Demo it:**
```bash
# edit something, e.g. add a question in backend/src/questions.js
git add .
git commit -m "Add new quiz question"
git push
```
Wait ~2 minutes, then refresh Jenkins. A new build starts automatically. Screenshot it.

### Option 2: GitHub webhook (instant)
Jenkins on localhost is not reachable from GitHub. Expose it with a tunnel:
1. Install ngrok (https://ngrok.com) and run `ngrok http 8080`.
2. Copy the https URL it prints, e.g. `https://abcd.ngrok-free.app`.
3. In GitHub: repository > **Settings > Webhooks > Add webhook**.
   - Payload URL: `https://abcd.ngrok-free.app/github-webhook/`  (keep the trailing slash)
   - Content type: `application/json`
   - Event: **Just the push event** > Add webhook.
4. In the Jenkins job tick **GitHub hook trigger for GITScm polling** and save.
5. Push a commit; the build starts within seconds.

---

## PART 7 - Troubleshooting

| Problem | Fix |
|---------|-----|
| `docker is not recognized` in Jenkins | Fix PATH (5.2) and restart Jenkins |
| `npm is not recognized` | Install Node.js, restart Jenkins service |
| Docker error `cannot connect to the Docker daemon` | Start Docker Desktop |
| Port already in use | Change `8081:80` in `compose.yaml` |
| `Permission denied` on Linux Jenkins | Add `jenkins` user to `docker` group |
| Checkout fails on private repo | Add GitHub credentials in Jenkins (Manage Jenkins > Credentials) and select them in the job |
| Pipeline not triggered after push | Wait for the polling interval, or check that the webhook shows a green tick in GitHub |
| Deploy stage fails because container name exists | `docker rm -f quizmaster-frontend quizmaster-backend` and rebuild |
