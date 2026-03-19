# Minimal Panel with Redis Caching (Full Stack Deployment)

## Overview

This project is a **full-stack panel** deployed on AWS EC2 with:

* React frontend (served via Nginx)
* Node.js + Express backend (Dockerized)
* Redis caching (Dockerized)
* Nginx reverse proxy

It demonstrates a **production-like architecture** with caching and containerization.

---

## Architecture

```
Browser
   ↓
Nginx (Port 80)
   ↓
React Frontend (Static Files)
   ↓
/api requests
   ↓
Node.js Backend (Docker - Port 3000)
   ↓
Redis Cache (Docker - Port 6379)
```

---

## Features

* Redis-based caching (fast responses)
* Dockerized backend & Redis
* Nginx reverse proxy setup
* Production frontend build (Vite)
* Deployed on AWS EC2

---

## Tech Stack

### Frontend

* React (Vite)

### Backend

* Node.js
* Express.js

### Caching

* Redis

### DevOps

* Docker
* Nginx
* AWS EC2

---

## Setup Instructions

### Clone Repository

```
git clone <your-repo-link>
cd admin-panel
```

---

### Backend Setup

```
npm install
```

Create `.env`:

```
REDIS_URL=redis://localhost:6379
```

Run:

```
node index.js
```

---

### Docker Setup (Redis + Backend)

Create network:

```
docker network create redis-net
```

Run Redis:

```
docker run -d \
--name redis \
--network redis-net \
-p 6379:6379 \
redis/redis-stack-server
```

Run Backend:

```
docker build -t admin-panel .

docker run -d \
--name admin-panel \
--network redis-net \
-p 3000:3000 \
-e REDIS_URL=redis://redis:6379 \
admin-panel
```

---

### Frontend Setup

```
cd admin-ui
npm install
npm run build
```

---

### Nginx Setup

Install Nginx:

```
sudo apt install nginx -y
```

Copy build files:

```
sudo rm -rf /var/www/html/*
sudo cp -r dist/* /var/www/html/
```

---

### Nginx Configuration

Edit:

```
sudo nano /etc/nginx/sites-available/default
```

Add:

```
server {
    listen 80;
    server_name _;

    root /var/www/html;
    index index.html;

    location / {
        try_files $uri /index.html;
    }

    location /api/ {
        proxy_pass http://localhost:3000/;
    }
}
```

Restart:

```
sudo systemctl restart nginx
```

---

## API Example

### Endpoint:

```
GET /api/data
```

### Response:

First request:

```
{
  "source": "server",
  "data": "Fresh data..."
}
```

Subsequent request:

```
{
  "source": "cache",
  "data": "Fresh data..."
}
```
---

## Future Improvements

* Authentication (JWT login)
* Full admin dashboard (CRUD)
* Docker Compose setup
* Domain + HTTPS (SSL)
* Rate limiting with Redis

---

## Learnings

* Docker networking (`redis-net`)
* Reverse proxy with Nginx
* Redis caching strategies
* Full-stack deployment on AWS

---

## Author

Sairaj Mitulkumar Raithatha
