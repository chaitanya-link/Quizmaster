// Works on both Windows (bat) and Linux/macOS (sh) Jenkins agents.
def run(String cmd) {
    if (isUnix()) {
        sh cmd
    } else {
        bat cmd
    }
}

pipeline {
    agent any

    // Auto-trigger: GitHub webhook (githubPush) with polling as a fallback
    triggers {
        githubPush()
        pollSCM('H/2 * * * *')
    }

    options {
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    stages {
        stage('Checkout Source Code') {
            steps {
                checkout scm
                echo 'Source code checked out from GitHub'
            }
        }

        stage('Install Dependencies') {
            parallel {
                stage('Backend') {
                    steps {
                        dir('backend') { script { run('npm install') } }
                    }
                }
                stage('Frontend') {
                    steps {
                        dir('frontend') { script { run('npm install') } }
                    }
                }
            }
        }

        stage('Run Tests') {
            steps {
                dir('backend')  { script { run('npm test') } }
                dir('frontend') { script { run('npm test') } }
            }
        }

        stage('Build Application') {
            steps {
                dir('frontend') { script { run('npm run build') } }
            }
        }

        stage('Build Docker Images') {
            steps {
                script {
                    run('docker build -t quizmaster-backend:latest ./backend')
                    run('docker build -t quizmaster-frontend:latest ./frontend')
                }
            }
        }

        stage('Verify Docker Images') {
            steps {
                script {
                    run('docker images quizmaster-backend')
                    run('docker images quizmaster-frontend')
                }
            }
        }

        stage('Deploy Containers') {
            steps {
                script {
                    run('docker compose up -d')
                    echo 'QuizMaster is running at http://localhost:8081'
                }
            }
        }
    }

    post {
        success { echo 'Pipeline completed successfully' }
        failure { echo 'Pipeline failed - check the console output' }
    }
}
