# DevOps & Deployment Document

## CMS Quản Lý Nội Dung

### React + Next.js + Prisma + MySQL

---

# 1. Overview

Tài liệu này mô tả toàn bộ kiến trúc DevOps, triển khai Production, CI/CD, Monitoring, Backup và Scaling cho hệ thống CMS.

Mục tiêu:

* Triển khai Production ổn định
* Tự động hóa CI/CD
* Giám sát hệ thống
* Sao lưu dữ liệu
* Khả năng mở rộng cao
* Đảm bảo bảo mật

---

# 2. Production Architecture

```text
Internet
    │
    ▼
Cloudflare
    │
    ▼
Nginx Reverse Proxy
    │
    ▼
Next.js Application
    │
 ┌──┼───────────────┐
 ▼  ▼               ▼
MySQL Redis   Elasticsearch
    │
    ▼
Cloud Storage
```

---

# 3. Infrastructure Components

## Application Layer

```text
Next.js 15

React 19

Node.js 22
```

---

## Database Layer

```text
MySQL 8
```

---

## Cache Layer

```text
Redis 7
```

---

## Search Layer

```text
Elasticsearch 8
```

---

## Reverse Proxy

```text
Nginx
```

---

## CDN

```text
Cloudflare
```

---

# 4. Server Requirements

## Development

```text
CPU: 2 Core

RAM: 4 GB

SSD: 50 GB
```

---

## Staging

```text
CPU: 4 Core

RAM: 8 GB

SSD: 100 GB
```

---

## Production

```text
CPU: 8 Core+

RAM: 16 GB+

SSD: 200 GB+
```

---

# 5. Environment Strategy

```text
Development

Testing

Staging

Production
```

---

# 6. Environment Files

## Development

```text
.env.development
```

---

## Staging

```text
.env.staging
```

---

## Production

```text
.env.production
```

---

# 7. Environment Variables

```env
DATABASE_URL=

JWT_SECRET=

NEXTAUTH_SECRET=

NEXTAUTH_URL=

REDIS_URL=

ELASTICSEARCH_URL=

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=

SMTP_HOST=

SMTP_PORT=

SMTP_USER=

SMTP_PASS=

SENTRY_DSN=
```

---

# 8. Docker Architecture

```text
Docker Network

├── app
├── mysql
├── redis
├── elasticsearch
└── nginx
```

---

# 9. Docker Compose Structure

```text
docker-compose.yml

services:

app

mysql

redis

elasticsearch

nginx
```

---

# 10. Application Container

## Responsibilities

```text
Next.js Application

API Routes

Background Jobs
```

---

## Port

```text
3000
```

---

# 11. MySQL Container

## Responsibilities

```text
Database Storage
```

---

## Port

```text
3306
```

---

## Volume

```text
mysql_data
```

---

# 12. Redis Container

## Responsibilities

```text
Cache

Queue

Session Storage
```

---

## Port

```text
6379
```

---

# 13. Elasticsearch Container

## Responsibilities

```text
Full Text Search

Analytics Search
```

---

## Port

```text
9200
```

---

# 14. Nginx Container

## Responsibilities

```text
Reverse Proxy

SSL Termination

Load Balancing
```

---

## Ports

```text
80

443
```

---

# 15. Docker Volumes

```text
mysql_data

redis_data

elasticsearch_data

nginx_logs

app_logs
```

---

# 16. Docker Networks

```text
frontend_network

backend_network
```

---

# 17. Deployment Workflow

```text
Developer

    │

    ▼

GitHub

    │

    ▼

CI Pipeline

    │

    ▼

Build Docker Image

    │

    ▼

Push Registry

    │

    ▼

Deploy Server

    │

    ▼

Production
```

---

# 18. Git Workflow

## Branches

```text
main

develop

staging

feature/*
```

---

# 19. CI Pipeline

## Trigger

```text
Push

Pull Request

Tag Release
```

---

## Steps

```text
Install Dependencies

Lint

Unit Tests

Integration Tests

Build

Docker Build

Push Image
```

---

# 20. CD Pipeline

## Steps

```text
Pull Latest Image

Run Migration

Restart Services

Health Check

Deployment Complete
```

---

# 21. GitHub Actions Structure

```text
.github/workflows/

ci.yml

test.yml

build.yml

deploy.yml
```

---

# 22. Build Process

```text
npm install

npm run lint

npm run test

npm run build

docker build
```

---

# 23. Database Migration Process

## Development

```bash
npx prisma migrate dev
```

---

## Production

```bash
npx prisma migrate deploy
```

---

# 24. Database Seeding

```bash
npm run seed
```

---

# 25. Backup Strategy

## Frequency

```text
Daily

Weekly

Monthly
```

---

# 26. Backup Targets

```text
MySQL

Uploads

Configuration Files

Environment Files
```

---

# 27. MySQL Backup

## Command

```bash
mysqldump
```

---

## Example

```bash
mysqldump -u root -p cms_db > backup.sql
```

---

# 28. Restore Process

```bash
mysql -u root -p cms_db < backup.sql
```

---

# 29. Disaster Recovery Plan

## Recovery Objectives

```text
RTO: 1 Hour

RPO: 15 Minutes
```

---

# 30. Monitoring Architecture

```text
Application

Database

Cache

Infrastructure

Logs
```

---

# 31. Monitoring Tools

```text
Prometheus

Grafana

Node Exporter

MySQL Exporter
```

---

# 32. Metrics Collection

## Application

```text
CPU

RAM

Request Count

Response Time

Error Rate
```

---

## Database

```text
Connections

Slow Queries

Replication Status
```

---

# 33. Alerting

## Channels

```text
Email

Slack

Telegram
```

---

## Conditions

```text
CPU > 80%

RAM > 85%

Disk > 90%

Error Rate > 5%
```

---

# 34. Logging Architecture

```text
Application Logs

Audit Logs

Nginx Logs

Database Logs
```

---

# 35. Logging Stack

```text
Winston

Elastic Stack

Grafana Loki
```

---

# 36. Security Strategy

## Network Security

```text
Firewall

Private Network

Port Restriction
```

---

## Application Security

```text
JWT

RBAC

Rate Limiting

Input Validation
```

---

# 37. SSL Configuration

## Provider

```text
Let's Encrypt
```

---

## Renewal

```text
Automatic Renewal
```

---

# 38. Nginx Reverse Proxy Flow

```text
Client

↓

Cloudflare

↓

Nginx

↓

Next.js

↓

API

↓

Database
```

---

# 39. Rate Limiting

## Public APIs

```text
100 Requests / Minute
```

---

## Login APIs

```text
10 Requests / Minute
```

---

## Admin APIs

```text
1000 Requests / Minute
```

---

# 40. Redis Usage

## Cache

```text
Posts

Categories

Settings
```

---

## Session

```text
User Sessions
```

---

## Queue

```text
Emails

Notifications
```

---

# 41. Elasticsearch Usage

## Searchable Resources

```text
Posts

Categories

Tags

Users
```

---

# 42. CDN Strategy

## Cloudflare

```text
Static Assets

Images

CSS

JavaScript
```

---

# 43. Horizontal Scaling

```text
                Load Balancer
                       │
         ┌─────────────┼─────────────┐
         ▼             ▼             ▼
      App-1         App-2         App-3
         │             │             │
         └─────── Redis Cluster ─────┘
                       │
                       ▼
                    MySQL
```

---

# 44. High Availability

## Components

```text
Multiple App Instances

Redis Replication

MySQL Replication

Load Balancer
```

---

# 45. Production Deployment Checklist

Infrastructure

✅ VPS / Cloud Server

✅ Docker

✅ Docker Compose

✅ Nginx

✅ SSL

---

Application

✅ Next.js

✅ Prisma

✅ MySQL

✅ Redis

✅ Elasticsearch

---

Security

✅ Firewall

✅ JWT

✅ RBAC

✅ Rate Limiting

---

Monitoring

✅ Prometheus

✅ Grafana

✅ Alerts

---

Backup

✅ Daily Backup

✅ Weekly Backup

✅ Monthly Backup

---

CI/CD

✅ GitHub Actions

✅ Automated Deployments

---

# 46. Release Process

```text
Feature Branch

↓

Pull Request

↓

Code Review

↓

Merge Develop

↓

Staging Deploy

↓

QA Testing

↓

Merge Main

↓

Production Deploy
```

---

# 47. Production Directory Layout

```text
/opt/cms/

├── app/
├── backups/
├── logs/
├── nginx/
├── mysql/
├── redis/
├── elasticsearch/
└── docker-compose.yml
```

---

# 48. Deployment Targets

## VPS

```text
Ubuntu 24.04 LTS
```

---

## Cloud Providers

```text
AWS

Google Cloud

Azure

DigitalOcean

Vultr

Hetzner
```

---

# 49. Enterprise Extensions

Future Roadmap

```text
Kubernetes

ArgoCD

Istio

Microservices

Kafka

RabbitMQ
```

---

# 50. Final Deliverables

Infrastructure

✅ Docker

✅ Docker Compose

✅ Nginx

✅ SSL

---

Deployment

✅ CI/CD

✅ GitHub Actions

✅ Automated Deploy

---

Database

✅ MySQL

✅ Backup

✅ Restore

---

Performance

✅ Redis Cache

✅ Elasticsearch

✅ CDN

---

Monitoring

✅ Grafana

✅ Prometheus

✅ Alerting

---

Security

✅ Firewall

✅ JWT

✅ RBAC

✅ Rate Limiting

---

Enterprise Ready

✅ Horizontal Scaling

✅ High Availability

✅ Disaster Recovery

✅ Monitoring

✅ Logging

✅ Cloud Deployment

```
```
