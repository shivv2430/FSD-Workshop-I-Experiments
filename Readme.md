**Name:** Shivani Pal  
**Course / Branch:** B.Tech - Electrical and Computer Engineering (ELCE_A)  
**Year:** 2nd Year  
**Semester:** 3rd Semester  

# FSD Workshop-I Experiments

This repository contains my Full Stack Development (FSD) Workshop-I lab experiments, starting from core Node.js concepts and moving up to Express, MongoDB, Git, Docker, and a full-stack MERN Student Management System.

## Experiments Index

| Exp. No. | Folder | Topic |
| :---: | :--- | :--- |
| 1 | `exp1-events/` | Event-driven programming in Node.js using `EventEmitter` and visualizing the event loop (`process.nextTick`, `setTimeout`, `setImmediate`) |
| 2 | `exp02-fs/` | Asynchronous file CRUD operations (create, read, append, delete) using the Node.js `fs/promises` module |
| 3 | `exp03-http/` | Creating a basic web server using Node.js's built-in `http` module |
| 4 | `exp04-graphql/` | Setting up and querying a GraphQL API in Node.js |
| 5 | `exp05-routing/` | Implementing custom routes and request handling |
| 6 | `exp06-express-pages/` | Serving HTML and static pages using Express.js |
| 7 | `exp07-mongoDB/` | Installing, configuring, and connecting to MongoDB |
| 8 | `exp08-MongoDB_CRUD/` | Performing database CRUD operations using `mongosh` |
| 9 | `exp09-student-api/` | Building a Student REST API with Express.js and MongoDB |
| 10 | `exp10-Version_Control/` | Managing code and history with Git and GitHub (`EXPERIMENT-10.md`) |
| 11 | `exp11-Dockerizing/` | Containerizing the Node.js/Express and MongoDB app with Docker |
| 12 | `sms-app/` | Full-stack MERN Student Management System (React frontend, Express + MongoDB backend, and Docker Compose setup) |

## Folder Structure

```text
FSD-Workshop-I-Experiments/
├── Readme.md
├── .gitignore
├── exp1-events/
├── exp02-fs/
├── exp03-http/
├── exp04-graphql/
├── exp05-routing/
├── exp06-express-pages/
├── exp07-mongoDB/
├── exp08-MongoDB_CRUD/
├── exp09-student-api/
├── exp10-Version_Control/
├── exp11-Dockerizing/
└── sms-app/
    ├── backend/
    ├── frontend/
    └── docker-compose.yml
```

## How to Run

### Node.js / Express Experiments (`exp1-events` to `exp09-student-api`)
Go into the experiment folder, install dependencies if a `package.json` is present, and run the entry file:

```bash
cd exp02-fs
node file-crud.js
```

For experiments with dependencies (like `exp04-graphql`, `exp06-express-pages`, `exp09-student-api`):

```bash
npm install
node server.js
```

### Experiment 12: Student Management System (`sms-app`)
You can run the full-stack app using Docker Compose:

```bash
cd sms-app
docker compose up --build
```

- **Frontend:** `http://localhost:5173`
- **Backend API:** `http://localhost:5001`
