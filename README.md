# Portfolio Platform — Microservices

A production-grade portfolio platform built with Java 21, Spring Boot 3.2, Spring Cloud 2023, React 18.

## Architecture

```
Client → API Gateway (8080) → Eureka (8761)
                            → Auth Service (8081)       → MySQL auth_db
                            → Portfolio Service (8082)   → MySQL portfolio_db
                            → Contact Service (8083)     → MySQL contact_db
                              └─ Feign → Portfolio Service
```

## Quick Start

```bash
# 1. Copy env and fill in values
cp .env.example .env

# 2. Build all images
docker compose build

# 3. Start the platform
docker compose up -d

# 4. Watch logs
docker compose logs -f

# 5. Open frontend
open http://localhost:3000

# 6. Eureka dashboard
open http://localhost:8761
```

## Services

| Service            | Port | Description                         |
|--------------------|------|-------------------------------------|
| API Gateway        | 8080 | Single entry point, JWT validation  |
| Eureka Server      | 8761 | Service registry                    |
| Auth Service       | 8081 | JWT issuance, RBAC                  |
| Portfolio Service  | 8082 | Projects, Skills, Experience, DSA   |
| Contact Service    | 8083 | Messages + dashboard summary (Feign)|
| React Frontend     | 3000 | React 18 + Vite + TanStack Query    |

## Promote yourself to ADMIN

```bash
docker compose exec mysql-auth \
  mysql -u root -pStrongR00tPass! auth_db \
  -e "UPDATE users SET role='ADMIN' WHERE email='your@email.com';"
```

## Tech Stack

- Java 21 · Spring Boot 3.2.5 · Spring Cloud 2023.0.1
- Hibernate 6 · MySQL 8 · JWT (JJWT 0.12.5)
- OpenFeign · Resilience4j Circuit Breaker
- React 18 · Vite · TanStack Query · Framer Motion
- Docker · GitHub Actions CI/CD
