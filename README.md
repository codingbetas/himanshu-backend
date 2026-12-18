Himanshu Rathod — Backend Engineer

Building reliable, concurrency-safe backend systems, distributed applications, asynchronous pipelines, and AI-powered services.

🌐 Portfolio: himanshu-backend.vercel.app
💻 GitHub: codingbetas
💼 LinkedIn: Himanshu Rathod
📧 Email: codewithhr@gmail.com

👋 About Me

I'm Himanshu Rathod, a Backend Engineer focused on designing and building reliable backend systems using Python, FastAPI, PostgreSQL, and Redis.

My engineering interests include:

Concurrency control and distributed locking
Idempotent APIs and database transactions
Asynchronous processing and background workers
Event-driven architecture and message queues
Authentication, authorization, and API security
Distributed caching and system reliability
AI-powered backend applications and LLM integration

I enjoy solving problems beyond basic CRUD operations — understanding race conditions, ensuring data consistency, designing reliable workflows, and building systems that behave predictably under concurrent workloads.

Location: Mumbai, India
Education: B.Tech in Computer Science Engineering · 2024 · 8.13 CGPA

⚡ Engineering Highlights
Metric	Highlights
Featured Projects	6 backend and full-stack engineering projects
Automated Tests	41 pytest tests across the three most-tested projects
Live Deployments	2 featured live project deployments
Additional Repositories	8 distributed-systems and AI engineering projects
Engineering Focus	Concurrency, idempotency, distributed locking, async processing
🛠️ Technical Stack
Category	Technologies
Languages	Python, JavaScript, TypeScript, SQL
Backend	FastAPI, REST APIs, SQLAlchemy, JWT
Databases	PostgreSQL, SQLite
Caching	Redis, Upstash
Distributed Systems	Apache Kafka, RabbitMQ, Distributed Locking
Async Processing	Celery, AsyncIO, Background Workers
AI / ML	scikit-learn, RAG, pgvector, Gemini, Groq
Frontend	Next.js, React, TypeScript, Tailwind CSS
DevOps	Docker, Git, GitHub Actions, CI/CD
Deployment	Vercel, Render, Supabase
🚀 Featured Projects

Six projects focused on backend architecture, concurrency, distributed systems, asynchronous processing, and applied AI.

1. SaaS Subscription System

Payments · Distributed Systems · Backend Architecture

A production-style SaaS billing platform with a decoupled Next.js frontend and FastAPI backend.

Key Engineering Features
Razorpay payment integration with HMAC-SHA256 webhook signature verification.
Idempotency-key middleware with PostgreSQL row-level locking.
Transactional outbox pattern for reliable asynchronous side effects.
Redis-backed distributed rate limiting.
Argon2 password hashing and JWT authentication.
AI-powered System Architect Studio with Mermaid diagrams and API contracts.
Multi-provider AI integration supporting Groq, OpenAI, Gemini, and OpenRouter.

Tech Stack: Python, FastAPI, SQLAlchemy 2.0, PostgreSQL, Redis, Razorpay, Next.js 16.

Links:

Live Frontend
Backend API Documentation
GitHub Repository
2. Atoma — Beautician Booking Backend

Concurrency · Distributed Locking · State Machines

A booking backend designed to prevent double-booking under concurrent requests.

Key Engineering Features
JWT authentication with three-role RBAC.
Five-state booking lifecycle with strict transition validation.
Redis distributed locking to serialize competing booking requests.
PostgreSQL transactions and Alembic migrations.
23 pytest tests covering authentication, authorization, state transitions, and concurrency.
Concurrent booking tests verifying that competing requests cannot successfully reserve the same beautician.

Tech Stack: Python, FastAPI, PostgreSQL, Redis, SQLAlchemy, Alembic, Pytest.

Links:

Live API Documentation
GitHub Repository
3. SnapURL — URL Shortener & Analytics

Race Conditions · Atomic Database Operations · Redis Caching

A full-stack URL shortening and analytics platform with custom aliases, expiration handling, and high-speed redirects.

Key Engineering Features
Custom short URL aliases and TTL-based expiration.
Redis caching for frequently accessed redirects.
Rate limiting for URL creation endpoints.
Fixed short-code collision race conditions using database unique constraints.
Fixed lost click-counter updates using atomic SQL UPDATE operations.
Verified concurrent click updates using a 20-thread concurrency test.
Seven pytest tests covering core functionality and concurrency.

Tech Stack: Python, FastAPI, PostgreSQL, Redis, SQLAlchemy, Alembic, Next.js, TypeScript.

Links:

Live Frontend
Backend API Documentation
GitHub Repository
4. FraudShield AI — Asynchronous Fraud Detection

Applied Machine Learning · Asynchronous Processing

An asynchronous fraud detection backend combining supervised classification and unsupervised anomaly detection.

Key Engineering Features
Random Forest and Isolation Forest models.
Trained using the Kaggle credit-card transaction dataset containing 284,807 transactions.
Eight selected PCA-transformed input features.
Celery and Redis background processing.
Task-based prediction workflow with asynchronous result retrieval.
Redis-backed prediction metrics.
Eleven pytest tests.
Reported Model Results
Model	Metric	Reported Result
Random Forest	AUC-ROC	0.9531
Isolation Forest	Recall	0.8163

These are reported project evaluation results, not independently verified production performance.

Tech Stack: Python, FastAPI, Celery, Redis, scikit-learn, SQLite, Pytest.

Links:

GitHub Repository
5. Sentinella Enterprise — AIOps Platform

Real-Time Systems · AI Engineering · Infrastructure Monitoring

A real-time infrastructure monitoring platform combining machine-learning anomaly detection with LLM-powered SRE diagnostics.

Key Engineering Features
System telemetry collection for CPU, memory, and processes.
Real-time telemetry streaming through WebSockets.
Isolation Forest-based anomaly detection.
Gemini-powered root-cause analysis and remediation recommendations.
Celery background processing.
JWT authentication with admin/operator roles.
Administrative system controls and audit report exports.
Docker Compose deployment.

Tech Stack: Python, FastAPI, PostgreSQL, Redis, Celery, Isolation Forest, Gemini API, Next.js 16, React, Docker, WebSockets.

Links:

GitHub Repository
6. Real-Time Chat Backend

WebSockets · Stateful Connections · Authentication

A real-time messaging backend supporting authenticated clients, persistent connections, and database-backed message history.

Key Engineering Features
Bidirectional communication using WebSockets.
Stateful connection management.
JWT authentication for protected endpoints and WebSocket connections.
PostgreSQL persistence for users and messages.
SQLAlchemy relational data modeling.
Alembic database migrations.
Message history retrieval.

Tech Stack: Python, FastAPI, WebSockets, PostgreSQL, SQLAlchemy, Alembic, JWT, Uvicorn.

Links:

GitHub Repository
🧠 Additional Distributed Systems Projects

Beyond the featured projects, I also work on smaller systems and engineering experiments.

Project	Engineering Focus
Cloud File Storage	S3-style storage, MinIO, presigned URLs, Kafka
ML Pipeline MLOps	MLflow tracking, model registry, FastAPI inference
Distributed Cache	Redis-inspired cache, TCP sockets, consistent hashing, LRU
Distributed Task System	Celery, RabbitMQ, Redis, Docker orchestration
Microservices E-commerce	Database-per-service, RabbitMQ, REST APIs
Real-Time Analytics Pipeline	Kafka, PostgreSQL, Grafana
RAG Knowledge Base	pgvector, sentence-transformers, Groq
Customs AI Extractor	Gemini document extraction, confidence scoring
🏗️ Engineering Focus
Backend Engineering
REST API design and development.
Authentication and authorization.
JWT and role-based access control.
Database transactions and consistency.
Idempotent API design.
Error handling and validation.
Distributed Systems
Distributed locking with Redis.
Race condition prevention.
Atomic database operations.
Event-driven architecture.
Transactional outbox patterns.
Message queues and asynchronous workers.
Distributed caching.
Database Engineering
PostgreSQL and relational database design.
SQLAlchemy ORM.
Alembic migrations.
Transaction management.
Query optimization fundamentals.
Redis caching strategies.
AI Engineering
Machine learning inference APIs.
Random Forest and Isolation Forest.
Retrieval-Augmented Generation (RAG).
Vector search with pgvector.
LLM integrations.
AI-powered engineering tools.
Reliability & Testing
Pytest-based testing.
Concurrency testing.
API integration testing.
Webhook verification.
CI/CD workflows.
Docker-based development and deployment.
🌐 Portfolio Architecture

My portfolio is built using a component-based Next.js architecture.

Technology
Next.js 16 App Router
React
TypeScript
Tailwind CSS v4
Framer Motion
Lucide React
Vercel
Project Structure
text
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

Highlights
Responsive engineering-focused interface.
Dark, light, and system theme support.
Animated project sections.
Interactive terminal-inspired elements.
Automated engineering quote stream.
Quote API with module-level caching.
Project showcases with live application and repository links.
💻 Running the Portfolio Locally
Prerequisites
Node.js
npm
Git
Installation
bash
git clone https://github.com/codingbetas/himanshu-backend.git

cd himanshu-backend

npm install

Development
bash
npm run dev


Open http://localhost:3000.

Production Build
bash
npm run build
npm start

☁️ Deployment

The portfolio is deployed using Vercel.

Individual projects use deployment platforms and infrastructure such as:

Platform	Purpose
Vercel	Frontend applications
Render	FastAPI services and workers
Supabase	Managed PostgreSQL
Upstash	Managed Redis

Deployment configurations and environment variables vary between individual projects.

🎯 Career Focus

I'm currently exploring opportunities in:

Backend Engineering
Python Development
FastAPI Development
Platform Engineering
Distributed Systems
API Development
AI Engineering

I'm particularly interested in engineering teams working on reliable services, distributed applications, asynchronous architectures, and real-world backend challenges.

📫 Connect With Me

I'm always interested in discussing backend engineering, system design, distributed systems, and interesting technical challenges.

Platform	Link
🌐 Portfolio	himanshu-backend.vercel.app
💻 GitHub	codingbetas
💼 LinkedIn	Himanshu Rathod
📧 Email	codewithhr@gmail.com
📄 License

This repository contains the source code for my personal portfolio.

Unless otherwise stated, original portfolio materials are provided for personal viewing and educational reference. Individual project repositories retain their respective licenses.

Engineered with curiosity. Built with purpose.

Turning complex engineering problems into reliable software.
