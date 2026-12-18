
# Himanshu Rathod | Backend Engineer

**Building reliable, concurrency-safe backend systems, distributed applications, asynchronous pipelines, and AI-powered services.**

🌐 [Portfolio](https://himanshu-backend.vercel.app)  
💻 [GitHub](https://github.com/codingbetas)  
💼 [LinkedIn](https://linkedin.com/in/himanshu-rathod-5815991bb)  
📧 [Email](mailto:codewithhr@gmail.com)

---

## 👋 About Me

I'm **Himanshu Rathod**, a Backend Engineer focused on building reliable backend systems using Python, FastAPI, PostgreSQL, and Redis.

My interests include:

- Concurrency control and distributed locking
- Idempotent APIs and database transactions
- Asynchronous processing and background workers
- Event-driven architecture and message queues
- Authentication and authorization
- Distributed caching and system reliability
- AI-powered backend applications

**Location:** Mumbai, India  
**Education:** B.Tech Computer Science Engineering | 2024 | 8.13 CGPA

---

## ⚡ Engineering Highlights

| Metric | Details |
|:---|:---|
| Featured Projects | 6 |
| Automated Tests | 41 pytest tests |
| Live Deployments | 2 |
| Additional Repositories | 8 |
| Primary Language | Python |
| Backend Framework | FastAPI |

---

## 🛠️ Tech Stack

| Category | Technologies |
|:---|:---|
| Languages | Python, JavaScript, TypeScript, SQL |
| Backend | FastAPI, REST APIs, SQLAlchemy, JWT |
| Databases | PostgreSQL, SQLite |
| Caching | Redis, Upstash |
| Distributed Systems | Kafka, RabbitMQ, Distributed Locking |
| Async Processing | Celery, AsyncIO |
| AI / ML | scikit-learn, RAG, pgvector, Gemini, Groq |
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| DevOps | Docker, GitHub Actions, CI/CD |
| Deployment | Vercel, Render, Supabase |

---

# 🚀 Featured Projects

## 1. SaaS Subscription System

**Payments | Distributed Systems | Backend Architecture**

A production-style SaaS billing platform with a decoupled Next.js frontend and FastAPI backend.

### Key Features

- Razorpay integration with HMAC-SHA256 webhook verification.
- Idempotency middleware with PostgreSQL row-level locking.
- Transactional outbox pattern for asynchronous processing.
- Redis-backed distributed rate limiting.
- Argon2 password hashing and JWT authentication.
- AI-powered System Architect Studio.
- Mermaid architecture diagrams and API contracts.
- Multi-provider AI support: Groq, OpenAI, Gemini, OpenRouter.

**Technologies:** Python, FastAPI, PostgreSQL, Redis, SQLAlchemy, Razorpay, Next.js.

**Links:**
- [Live Frontend](https://saas-subscription-system.vercel.app/)
- [API Documentation](https://saas-subscription-system.onrender.com/docs)
- [Source Code](https://github.com/codingbetas/saas-subscription-system)

---

## 2. Atoma — Beautician Booking Backend

**Concurrency | Distributed Locking | State Machines**

A booking backend designed to prevent double-booking under concurrent requests.

### Key Features

- JWT authentication with three-role RBAC.
- Five-state booking lifecycle.
- Redis distributed locking.
- PostgreSQL transactions.
- Alembic database migrations.
- 23 pytest tests.
- Concurrent booking verification.

**Technologies:** Python, FastAPI, PostgreSQL, Redis, SQLAlchemy, Alembic, Pytest.

**Links:**
- [Live API Documentation](https://beautician-booking.onrender.com/docs)
- [Source Code](https://github.com/codingbetas/beautician-booking)

---

## 3. SnapURL — URL Shortener & Analytics

**Race Conditions | Atomic SQL | Redis Caching**

A URL shortening platform with custom aliases, expiration handling, click analytics, and high-speed redirects.

### Key Features

- Custom short URL aliases.
- TTL-based expiration.
- Redis redirect caching.
- API rate limiting.
- Database unique constraints to prevent short-code collisions.
- Atomic SQL UPDATE operations to prevent lost click-counter updates.
- 20-thread concurrency test.
- Seven pytest tests.

**Technologies:** Python, FastAPI, PostgreSQL, Redis, SQLAlchemy, Alembic, Next.js, TypeScript.

**Links:**
- [Live Frontend](https://snapurl-url-shortener.vercel.app/)
- [Backend API Documentation](https://snapurl-url-shortener-1.onrender.com/docs)
- [Source Code](https://github.com/codingbetas/snapurl-url-shortener)

---

## 4. FraudShield AI

**Machine Learning | Async Processing | Fraud Detection**

An asynchronous fraud detection backend combining Random Forest classification and Isolation Forest anomaly detection.

### Key Features

- Kaggle dataset containing 284,807 transactions.
- Random Forest and Isolation Forest.
- Eight selected PCA-transformed features.
- Celery background processing.
- Redis task broker and metrics.
- Asynchronous prediction workflow.
- Eleven pytest tests.

### Reported Model Results

| Model | Metric | Result |
|:---|:---|---:|
| Random Forest | AUC-ROC | 0.9531 |
| Isolation Forest | Recall | 0.8163 |

*Reported project evaluation results, not independently verified production performance.*

**Technologies:** Python, FastAPI, Celery, Redis, scikit-learn, SQLite.

**Links:**
- [Source Code](https://github.com/codingbetas/fraudshield-ai)

---

## 5. Sentinella Enterprise

**AIOps | Real-Time Monitoring | AI Engineering**

A real-time infrastructure monitoring platform combining machine-learning anomaly detection with LLM-powered SRE diagnostics.

### Key Features

- CPU, memory, and process telemetry collection.
- Real-time WebSocket streaming.
- Isolation Forest anomaly detection.
- Gemini-powered root-cause analysis.
- Celery background processing.
- JWT authentication and role-based access.
- Administrative system controls.
- Audit report exports.
- Docker Compose deployment.

**Technologies:** Python, FastAPI, PostgreSQL, Redis, Celery, Gemini, Next.js, React, Docker, WebSockets.

**Links:**
- [Source Code](https://github.com/codingbetas/sentinella-enterprise)

---

## 6. Real-Time Chat Backend

**WebSockets | Stateful Connections | Authentication**

A real-time messaging backend supporting authenticated clients, persistent connections, and database-backed message history.

### Key Features

- Bidirectional WebSocket communication.
- Stateful connection management.
- JWT authentication.
- PostgreSQL message persistence.
- SQLAlchemy relational modeling.
- Alembic migrations.
- Message history retrieval.

**Technologies:** Python, FastAPI, WebSockets, PostgreSQL, SQLAlchemy, Alembic, JWT, Uvicorn.

**Links:**
- [Source Code](https://github.com/codingbetas/chat-backend)

---

# 🧠 Additional Distributed Systems Projects

| Project | Engineering Focus |
|:---|:---|
| [Cloud File Storage](https://github.com/codingbetas/cloud-file-storage) | MinIO, S3-style storage, presigned URLs, Kafka |
| [ML Pipeline MLOps](https://github.com/codingbetas/ml-pipeline-mlops) | MLflow, model registry, FastAPI inference |
| [Distributed Cache](https://github.com/codingbetas/distributed-cache) | TCP sockets, consistent hashing, LRU |
| [Distributed Task System](https://github.com/codingbetas/distributed-task-system) | Celery, RabbitMQ, Redis |
| [Microservices E-commerce](https://github.com/codingbetas/microservices-ecommerce) | Database-per-service, RabbitMQ |
| [Real-Time Analytics Pipeline](https://github.com/codingbetas/realtime-analytics-pipeline) | Kafka, PostgreSQL, Grafana |
| [RAG Knowledge Base](https://github.com/codingbetas/rag-knowledge-base) | pgvector, sentence-transformers, Groq |
| [Customs AI Extractor](https://github.com/codingbetas/customs-ai-extractor) | Gemini document extraction |

---

# 🏗️ Engineering Focus

### Backend Engineering
- REST API development
- Authentication and authorization
- JWT and RBAC
- Database transactions
- Idempotent API design
- Error handling and validation

### Distributed Systems
- Redis distributed locking
- Race condition prevention
- Atomic database operations
- Event-driven architecture
- Transactional outbox
- Message queues
- Distributed caching

### Database Engineering
- PostgreSQL
- SQLAlchemy ORM
- Alembic migrations
- Transaction management
- Relational database design

### AI Engineering
- Machine learning inference APIs
- Random Forest and Isolation Forest
- Retrieval-Augmented Generation
- Vector search with pgvector
- LLM integrations

### Reliability & Testing
- Pytest
- Concurrency testing
- API integration testing
- Webhook verification
- GitHub Actions
- Docker

---

# 🌐 Portfolio Architecture

The portfolio is built using a component-based Next.js architecture.

**Technology:**
- Next.js 16 App Router
- React
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Vercel

### Project Structure

```text
app/
├── page.tsx
├── About.tsx
├── Skills.tsx
├── Projects.tsx
├── Contact.tsx
├── layout.tsx
├── globals.css
└── api/
    └── quote/
        └── route.ts
```

### Highlights

- Responsive engineering-focused interface.
- Dark, light, and system theme support.
- Animated project sections.
- Interactive terminal-inspired elements.
- Automated engineering quote stream.
- Quote API with module-level caching.
- Project showcases with live and source-code links.

---

# 💻 Running the Portfolio Locally

### Prerequisites

- Node.js
- npm
- Git

### Installation

```bash
git clone https://github.com/codingbetas/himanshu-backend.git

cd himanshu-backend

npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:3000.

### Production Build

```bash
npm run build
npm start
```

---

# ☁️ Deployment

| Platform | Purpose |
|:---|:---|
| Vercel | Frontend applications |
| Render | FastAPI services and workers |
| Supabase | Managed PostgreSQL |
| Upstash | Managed Redis |

The portfolio is deployed on Vercel. Individual projects use their respective deployment configurations.

---

# 🎯 Career Focus

Currently exploring opportunities in:

- Backend Engineering
- Python Development
- FastAPI Development
- Platform Engineering
- Distributed Systems
- API Development
- AI Engineering

Interested in engineering teams building reliable services, distributed applications, asynchronous architectures, and scalable backend systems.

---

# 📫 Connect With Me

| Platform | Link |
|:---|:---|
| Portfolio | [himanshu-backend.vercel.app](https://himanshu-backend.vercel.app) |
| GitHub | [codingbetas](https://github.com/codingbetas) |
| LinkedIn | [Himanshu Rathod](https://linkedin.com/in/himanshu-rathod-5815991bb) |
| Email | [codewithhr@gmail.com](mailto:codewithhr@gmail.com) |

---

## 📄 License

This repository contains the source code for my personal portfolio.

Unless otherwise stated, original portfolio materials are provided for personal viewing and educational reference. Individual project repositories retain their respective licenses.

---

**Engineered with curiosity. Built with purpose.**

*Turning complex engineering problems into reliable software.*
