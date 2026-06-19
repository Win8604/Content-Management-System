# System Architecture

## CMS Management System

Version: 1.0.0

---

# 1. Overview

Tài liệu này mô tả kiến trúc tổng thể của hệ thống CMS Management System được xây dựng bằng:

* React
* Next.js
* TypeScript
* Prisma ORM
* MySQL
* Redis
* Docker
* Nginx

Mục tiêu:

* High Performance
* Scalability
* Security
* Maintainability
* Enterprise Ready

---

# 2. High-Level Architecture

```text
┌─────────────────────────┐
│        Browser          │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│         Nginx           │
│ Reverse Proxy + SSL     │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│      Next.js App        │
│ Frontend + API Routes   │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│    Service Layer        │
│ Business Logic          │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│      Prisma ORM         │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│        MySQL            │
└─────────────────────────┘
```

---

# 3. Logical Architecture

```text
Presentation Layer
        │
        ▼
Application Layer
        │
        ▼
Business Layer
        │
        ▼
Data Access Layer
        │
        ▼
Database Layer
```

---

# 4. Architecture Principles

## Separation of Concerns

Mỗi layer chỉ xử lý một nhiệm vụ riêng biệt.

---

## Single Responsibility

Mỗi module chỉ có một trách nhiệm.

---

## Dependency Injection

Giảm phụ thuộc trực tiếp giữa các thành phần.

---

## Modular Design

Dễ mở rộng và bảo trì.

---

# 5. Frontend Architecture

## Technologies

* React
* Next.js App Router
* TypeScript
* TailwindCSS
* TanStack Query
* React Hook Form
* Zod

---

## Frontend Layers

```text
Pages
   │
Components
   │
Hooks
   │
Services
   │
API
```

---

# 6. Backend Architecture

## Technologies

* Next.js API Routes
* Prisma ORM
* JWT
* RBAC

---

## Backend Layers

```text
API Route
    │
Controller
    │
Service
    │
Repository
    │
Prisma
```

---

# 7. Request Flow

```text
Client Request
      │
      ▼
Nginx
      │
      ▼
Next.js Route
      │
      ▼
Middleware
      │
      ▼
Controller
      │
      ▼
Service
      │
      ▼
Repository
      │
      ▼
Database
```

---

# 8. Authentication Architecture

## Login Flow

```text
User Login
      │
      ▼
Validate Credentials
      │
      ▼
Generate JWT
      │
      ▼
Return Token
```

---

## Protected Route Flow

```text
Request
   │
   ▼
JWT Validation
   │
   ▼
RBAC Check
   │
   ▼
Allow / Deny
```

---

# 9. Authorization Architecture

RBAC (Role Based Access Control)

```text
User
  │
Role
  │
Permission
```

Ví dụ:

```text
Admin
 ├── User.Create
 ├── User.Update
 ├── User.Delete
 └── Post.Manage
```

---

# 10. Database Architecture

## Database Engine

MySQL 8+

---

## ORM

Prisma ORM

---

## Main Entities

```text
Users

Roles

Permissions

Posts

Categories

Tags

Media

Comments

Settings

Audit Logs
```

---

# 11. Database Relationships

```text
User
 ├── Posts
 ├── Comments
 └── Roles

Role
 └── Permissions

Post
 ├── Category
 ├── Tags
 └── Comments
```

---

# 12. Caching Architecture

Redis được sử dụng cho:

```text
Sessions

Cache API

Rate Limiting

Authentication Cache
```

---

## Cache Flow

```text
Request
   │
   ▼
Redis Check
   │
 ┌─┴─┐
 │Hit│
 └─┬─┘
   ▼
Return Cache

Miss
   │
   ▼
Database
   │
   ▼
Store Cache
```

---

# 13. Search Architecture

Version 1:

```text
MySQL Full Text Search
```

Version 2:

```text
Elasticsearch
```

---

# 14. File Upload Architecture

```text
Browser
   │
   ▼
API Upload
   │
   ▼
Storage
```

---

## Storage Options

### Local

```text
/uploads
```

### AWS S3

```text
s3://bucket-name
```

### Cloudinary

```text
Cloud Storage
```

---

# 15. Logging Architecture

## Logging Levels

```text
INFO

WARN

ERROR

DEBUG
```

---

## Logging Flow

```text
Application
      │
      ▼
Winston
      │
      ▼
File / Loki
```

---

# 16. Monitoring Architecture

## Metrics

Prometheus

---

## Dashboard

Grafana

---

## Flow

```text
Application
      │
      ▼
Prometheus
      │
      ▼
Grafana
```

---

# 17. Security Architecture

## Authentication

JWT

---

## Authorization

RBAC

---

## Password Security

bcrypt

---

## API Security

Rate Limiting

---

## Transport Security

HTTPS

---

## Security Headers

```text
CSP

HSTS

X-Frame-Options

X-Content-Type-Options
```

---

# 18. API Architecture

REST API

```text
/api/auth

/api/users

/api/posts

/api/categories

/api/tags

/api/media

/api/comments

/api/settings
```

---

# 19. Deployment Architecture

## Docker Deployment

```text
Nginx Container
        │
        ▼
App Container
        │
        ▼
MySQL Container
        │
        ▼
Redis Container
```

---

# 20. CI/CD Architecture

```text
Developer
    │
    ▼
GitHub
    │
    ▼
GitHub Actions
    │
    ▼
Build
    │
    ▼
Test
    │
    ▼
Docker Image
    │
    ▼
Deploy
```

---

# 21. Backup Architecture

```text
MySQL
   │
   ▼
Backup Script
   │
   ▼
Backup Storage
```

---

## Backup Types

* Full Backup
* Incremental Backup
* Binlog Backup

---

# 22. Disaster Recovery Architecture

```text
Production
     │
     ▼
Backup
     │
     ▼
Recovery Server
```

---

# 23. Scalability Strategy

## Horizontal Scaling

```text
Load Balancer
     │
 ┌───┴───┐
 │       │
App 1  App 2
```

---

## Vertical Scaling

```text
CPU ↑

RAM ↑

Storage ↑
```

---

# 24. Availability Architecture

Target:

```text
99.9% Uptime
```

---

Components:

```text
Nginx

Application

Database

Redis
```

---

# 25. Performance Targets

## API

```text
< 300 ms
```

---

## Page Load

```text
< 2 seconds
```

---

## Database Query

```text
< 100 ms
```

---

# 26. Enterprise Architecture Features

## Security

* JWT
* RBAC
* Audit Logs
* Rate Limiting

---

## Reliability

* Backup
* Monitoring
* Recovery

---

## Scalability

* Docker
* Horizontal Scaling

---

## Maintainability

* Modular Architecture
* TypeScript
* Documentation

---

# 27. Future Architecture Roadmap

Version 2.0:

* Microservices
* GraphQL
* Headless CMS
* Event Driven Architecture
* Kafka Integration
* Elasticsearch Cluster
* Multi-Tenant CMS

---

# 28. Architecture Summary

Hệ thống CMS được xây dựng theo kiến trúc nhiều lớp (Layered Architecture), đảm bảo:

* Dễ phát triển
* Dễ bảo trì
* Dễ mở rộng
* Hiệu năng cao
* Bảo mật tốt
* Chuẩn Enterprise Production

Kiến trúc này hỗ trợ triển khai trên:

* Local Development
* VPS
* Docker
* Kubernetes
* Cloud Platforms (AWS, Azure, GCP)
