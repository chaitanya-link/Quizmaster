// Question bank. `answer` is the index of the correct option.
const questions = [
  {
    id: 1,
    category: "DevOps",
    question: "Which tool is used to containerize applications?",
    options: ["Jenkins", "Docker", "Git", "Nginx"],
    answer: 1,
  },
  {
    id: 2,
    category: "DevOps",
    question: "What does CI/CD stand for?",
    options: [
      "Code Install / Code Deploy",
      "Continuous Integration / Continuous Delivery",
      "Container Image / Container Deploy",
      "Central Integration / Central Delivery",
    ],
    answer: 1,
  },
  {
    id: 3,
    category: "DevOps",
    question: "Which file defines a Jenkins declarative pipeline?",
    options: ["Dockerfile", "compose.yaml", "Jenkinsfile", "package.json"],
    answer: 2,
  },
  {
    id: 4,
    category: "Docker",
    question: "Which command lists all containers, including stopped ones?",
    options: ["docker images", "docker ps -a", "docker run", "docker build"],
    answer: 1,
  },
  {
    id: 5,
    category: "Docker",
    question: "Which file excludes files from the Docker build context?",
    options: [".gitignore", ".dockerignore", "nginx.conf", "Jenkinsfile"],
    answer: 1,
  },
  {
    id: 6,
    category: "Git",
    question: "Which command uploads local commits to GitHub?",
    options: ["git clone", "git pull", "git push", "git init"],
    answer: 2,
  },
  {
    id: 7,
    category: "Docker",
    question: "What does Docker Compose use to define multi-container apps?",
    options: ["A YAML file", "A shell script", "A Jenkinsfile", "An HTML file"],
    answer: 0,
  },
  {
    id: 8,
    category: "Jenkins",
    question: "Which Jenkins option reads the Jenkinsfile from GitHub?",
    options: [
      "Freestyle project",
      "Pipeline script",
      "Pipeline script from SCM",
      "Multi-configuration project",
    ],
    answer: 2,
  },
];

module.exports = questions;
