# Monitoring & Logging

## CMS Quản Lý Nội Dung

### React + Next.js + Prisma + MySQL

---

# 1. Overview

Tài liệu này mô tả kiến trúc giám sát (Monitoring), ghi log (Logging), cảnh báo (Alerting) và quan sát hệ thống (Observability) cho môi trường Production.

Mục tiêu:

* Phát hiện lỗi sớm
* Theo dõi hiệu năng
* Giám sát hạ tầng
* Hỗ trợ điều tra sự cố
* Đảm bảo SLA hệ thống

---

# 2. Observability Architecture

```text
Users
   │
   ▼
Application
   │
   ├── Metrics
   ├── Logs
   └── Traces
   │
   ▼
Monitoring Stack
   │
   ├── Prometheus
   ├── Grafana
   ├── Loki
   ├── Tempo
   └── AlertManager
```

---

# 3. Monitoring Components

## Application Monitoring

```text
Next.js

API Routes

Prisma

Background Jobs
```

---

## Infrastructure Monitoring

```text
CPU

RAM

Disk

Network
```

---

## Database Monitoring

```text
MySQL

Redis

Elasticsearch
```

---

# 4. Monitoring Stack

## Metrics

```text
Prometheus
```

---

## Dashboards

```text
Grafana
```

---

## Logs

```text
Grafana Loki
```

---

## Distributed Tracing

```text
Grafana Tempo
```

---

## Alerting

```text
AlertManager
```

---

# 5. Monitoring Directory Structure

```text
monitoring/

├── prometheus/
│
├── grafana/
│
├── loki/
│
├── tempo/
│
├── alertmanager/
│
└── dashboards/
```

---

# 6. Logging Architecture

```text
Application
     │
     ▼
Winston Logger
     │
     ▼
Log Files
     │
     ▼
Loki
     │
     ▼
Grafana
```

---

# 7. Log Categories

## Application Logs

```text
Application Events
```

---

## Audit Logs

```text
User Activities
```

---

## Security Logs

```text
Authentication

Authorization

Security Events
```

---

## Error Logs

```text
Unhandled Exceptions

Runtime Errors
```

---

# 8. Log Levels

```text
ERROR

WARN

INFO

DEBUG
```

---

# 9. Log Format

JSON Format

```json
{
  "timestamp": "2026-01-01T00:00:00Z",
  "level": "info",
  "service": "cms-app",
  "message": "User login success",
  "userId": 1
}
```

---

# 10. Logger Standard

## Use

```typescript
logger.info()

logger.warn()

logger.error()

logger.debug()
```

---

## Avoid

```typescript
console.log()
```

---

# 11. Log Storage Structure

```text
logs/

├── app.log

├── error.log

├── audit.log

├── access.log

└── security.log
```

---

# 12. Application Logging

Ghi nhận:

```text
API Requests

API Responses

Business Events

System Events
```

---

# 13. Authentication Logging

Ghi nhận:

```text
Login Success

Login Failure

Logout

Password Reset
```

---

# 14. Authorization Logging

Ghi nhận:

```text
Permission Denied

Role Changes

Permission Updates
```

---

# 15. Security Logging

Ghi nhận:

```text
Rate Limit Violations

Suspicious Activity

Blocked Requests

Invalid Tokens
```

---

# 16. Audit Logging

Audit Log lưu:

```text
Who

What

When

Where
```

---

# 17. Audit Log Example

```json
{
  "userId": 1,
  "action": "UPDATE_POST",
  "resource": "post",
  "resourceId": 10,
  "ipAddress": "127.0.0.1"
}
```

---

# 18. Metrics Categories

```text
Application Metrics

Database Metrics

Infrastructure Metrics

Business Metrics
```

---

# 19. Application Metrics

Theo dõi:

```text
Request Count

Response Time

Error Rate

Throughput
```

---

# 20. HTTP Metrics

```text
GET Requests

POST Requests

PUT Requests

DELETE Requests
```

---

# 21. API Performance Metrics

```text
P50

P95

P99
```

---

# 22. Error Metrics

```text
4xx Errors

5xx Errors

Unhandled Errors
```

---

# 23. Infrastructure Metrics

## CPU

```text
Usage %

Load Average
```

---

## Memory

```text
RAM Usage

Swap Usage
```

---

## Disk

```text
Disk Usage

Disk IOPS
```

---

## Network

```text
Bandwidth

Latency

Packet Loss
```

---

# 24. MySQL Monitoring

Theo dõi:

```text
Connections

Slow Queries

Query Time

Transactions
```

---

# 25. Redis Monitoring

Theo dõi:

```text
Memory Usage

Connections

Cache Hits

Cache Misses
```

---

# 26. Elasticsearch Monitoring

Theo dõi:

```text
Cluster Health

Index Size

Query Performance
```

---

# 27. Business Metrics

Theo dõi:

```text
Total Users

Active Users

Posts Published

Comments Created
```

---

# 28. Dashboard Structure

```text
Grafana

├── Infrastructure Dashboard

├── Application Dashboard

├── Database Dashboard

├── Security Dashboard

└── Business Dashboard
```

---

# 29. Infrastructure Dashboard

Widgets:

```text
CPU

RAM

Disk

Network
```

---

# 30. Application Dashboard

Widgets:

```text
Requests

Response Time

Error Rate

Active Users
```

---

# 31. Database Dashboard

Widgets:

```text
MySQL Connections

Slow Queries

Redis Cache Hit Ratio
```

---

# 32. Security Dashboard

Widgets:

```text
Failed Login

Blocked Requests

Permission Violations
```

---

# 33. Alerting Strategy

```text
Warning

Critical

Emergency
```

---

# 34. Alert Channels

```text
Email

Slack

Telegram

SMS
```

---

# 35. CPU Alerts

Warning

```text
CPU > 70%
```

Critical

```text
CPU > 90%
```

---

# 36. Memory Alerts

Warning

```text
RAM > 75%
```

Critical

```text
RAM > 90%
```

---

# 37. Disk Alerts

Warning

```text
Disk > 80%
```

Critical

```text
Disk > 95%
```

---

# 38. Database Alerts

```text
Slow Queries

Connection Limit

Replication Failure
```

---

# 39. Application Alerts

```text
High Error Rate

API Timeout

Service Down
```

---

# 40. Security Alerts

```text
Brute Force

Unauthorized Access

Permission Abuse
```

---

# 41. Health Check Endpoints

```http
GET /api/health
```

---

```http
GET /api/health/database
```

---

```http
GET /api/health/redis
```

---

# 42. Health Check Response

```json
{
  "status": "healthy",
  "database": "healthy",
  "redis": "healthy"
}
```

---

# 43. Synthetic Monitoring

Kiểm tra định kỳ:

```text
Homepage

Login

Dashboard

Post Creation
```

---

# 44. Tracing Strategy

Trace:

```text
Request Lifecycle

Database Queries

External APIs
```

---

# 45. Incident Management

Quy trình:

```text
Detect

Analyze

Resolve

Review
```

---

# 46. SLA Targets

Availability

```text
99.9%
```

---

Response Time

```text
< 500ms
```

---

Error Rate

```text
< 1%
```

---

# 47. Retention Policy

Application Logs

```text
30 Days
```

---

Audit Logs

```text
365 Days
```

---

Metrics

```text
180 Days
```

---

# 48. Backup Monitoring Data

Backup:

```text
Grafana Dashboards

Prometheus Data

Loki Data
```

---

# 49. Production Monitoring Checklist

Application

✅ Request Metrics

✅ Error Metrics

✅ Logs

---

Database

✅ MySQL

✅ Redis

✅ Elasticsearch

---

Infrastructure

✅ CPU

✅ RAM

✅ Disk

---

Security

✅ Failed Login

✅ RBAC Violations

✅ Audit Logs

---

Alerting

✅ Email

✅ Slack

✅ Telegram

---

# 50. Final Deliverables

Monitoring

✅ Prometheus

✅ Grafana

✅ Tempo

---

Logging

✅ Winston

✅ Loki

✅ Audit Logs

---

Alerting

✅ AlertManager

✅ Email Alerts

✅ Telegram Alerts

---

Observability

✅ Metrics

✅ Logs

✅ Traces

---

Production Ready

✅ Dashboards

✅ Alerts

✅ Health Checks

✅ SLA Monitoring

✅ Incident Response

```
```
