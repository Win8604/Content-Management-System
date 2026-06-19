# Backend Architecture Document

## CMS Quản Lý Nội Dung

### React + Next.js + Prisma + MySQL

---

# 1. Overview

Backend được thiết kế theo kiến trúc nhiều tầng (Layered Architecture) nhằm:

* Dễ bảo trì
* Dễ mở rộng
* Dễ test
* Tách biệt business logic
* Hỗ trợ Enterprise Scale

---

# 2. Backend Architecture

```text
Client
   │
   ▼
API Route
   │
   ▼
Controller
   │
   ▼
Validation
   │
   ▼
Service
   │
   ▼
Repository
   │
   ▼
Prisma ORM
   │
   ▼
MySQL
```

---

# 3. Layer Responsibilities

## API Route Layer

Tiếp nhận HTTP Request.

Ví dụ:

```typescript
POST /api/posts
GET /api/posts
PUT /api/posts/[id]
DELETE /api/posts/[id]
```

Nhiệm vụ:

* Routing
* Authentication Check
* Gọi Controller

---

## Controller Layer

Nhận request từ API.

Nhiệm vụ:

* Nhận dữ liệu
* Gọi Validation
* Gọi Service
* Trả Response

Ví dụ:

```typescript
PostController.create()
PostController.update()
PostController.delete()
```

---

## Validation Layer

Kiểm tra dữ liệu đầu vào.

Sử dụng:

```text
Zod
```

Ví dụ:

```typescript
CreatePostSchema
UpdatePostSchema
CreateUserSchema
```

---

## Service Layer

Chứa Business Logic.

Ví dụ:

```typescript
createPost()
publishPost()
archivePost()
```

Không được truy cập Prisma trực tiếp từ Controller.

---

## Repository Layer

Làm việc với Database.

Ví dụ:

```typescript
PostRepository
UserRepository
CategoryRepository
```

Nhiệm vụ:

* CRUD
* Query
* Pagination
* Filter

---

## Database Layer

Prisma ORM kết nối MySQL.

```text
Prisma Client
↓
MySQL
```

---

# 4. Folder Structure

```text
src/

├── app/
│
├── modules/
│
│   ├── auth/
│   │
│   ├── users/
│   │
│   ├── categories/
│   │
│   ├── tags/
│   │
│   ├── posts/
│   │
│   ├── comments/
│   │
│   ├── media/
│   │
│   ├── banners/
│   │
│   ├── menus/
│   │
│   ├── settings/
│   │
│   ├── notifications/
│   │
│   └── audit-logs/
│
├── repositories/
│
├── services/
│
├── validations/
│
├── lib/
│
├── middleware/
│
└── prisma/
```

---

# 5. Module Architecture

Ví dụ module Post.

```text
posts/

├── controllers/
│   └── post.controller.ts
│
├── services/
│   └── post.service.ts
│
├── repositories/
│   └── post.repository.ts
│
├── validations/
│   └── post.validation.ts
│
├── dto/
│   └── create-post.dto.ts
│
├── types/
│   └── post.type.ts
│
└── routes/
    └── route.ts
```

---

# 6. Request Lifecycle

Ví dụ tạo bài viết.

```text
POST /api/posts

Request
   │
   ▼
Controller
   │
   ▼
Validation
   │
   ▼
Service
   │
   ▼
Repository
   │
   ▼
Prisma
   │
   ▼
MySQL
   │
   ▼
Response
```

---

# 7. Authentication Architecture

## Login Flow

```text
Login Request
     │
     ▼
Validate Credentials
     │
     ▼
Generate JWT
     │
     ▼
Store Session
     │
     ▼
Return Access Token
```

---

## Authentication Components

```text
AuthController

AuthService

AuthRepository

AuthMiddleware
```

---

# 8. Authorization Architecture

## RBAC

Role-Based Access Control

```text
Admin
Editor
Author
```

---

## Permission Structure

```text
post.create

post.update

post.delete

post.publish

user.create

user.update

user.delete
```

---

# 9. Middleware Architecture

## Global Middleware

```text
Auth Middleware

Rate Limit Middleware

Logger Middleware

Error Middleware
```

---

## Request Flow

```text
Request
   │
   ▼
Middleware
   │
   ▼
Controller
   │
   ▼
Response
```

---

# 10. DTO Architecture

## CreatePostDto

```typescript
{
  title: string;
  content: string;
  categoryId: bigint;
}
```

---

## UpdatePostDto

```typescript
{
  title?: string;
  content?: string;
}
```

---

# 11. Validation Architecture

## Create Post

```typescript
title
required

content
required

categoryId
required
```

---

## Create User

```typescript
name
required

email
required

password
required
```

---

# 12. Repository Pattern

## PostRepository

```typescript
findAll()

findById()

findBySlug()

create()

update()

delete()
```

---

## UserRepository

```typescript
findAll()

findById()

create()

update()

delete()
```

---

# 13. Service Layer

## PostService

```typescript
createPost()

updatePost()

deletePost()

publishPost()

archivePost()
```

---

## UserService

```typescript
createUser()

updateUser()

deleteUser()

changePassword()
```

---

# 14. Error Handling

## Standard Error Response

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": []
}
```

---

## Error Types

```text
ValidationError

AuthenticationError

AuthorizationError

NotFoundError

ConflictError

DatabaseError

InternalServerError
```

---

# 15. Response Format

## Success

```json
{
  "success": true,
  "message": "Success",
  "data": {}
}
```

---

## Pagination

```json
{
  "success": true,
  "data": [],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

---

# 16. Logging Architecture

## Application Logs

```text
INFO

WARNING

ERROR

DEBUG
```

---

## Log Storage

```text
Database

File System

Cloud Logging
```

---

# 17. Audit Log Architecture

Ghi lại toàn bộ thao tác hệ thống.

Ví dụ:

```text
CREATE_POST

UPDATE_POST

DELETE_POST

LOGIN

LOGOUT
```

---

# 18. Notification Architecture

## Notification Types

```text
System Notification

User Notification

Security Notification
```

---

## Delivery

```text
Database

WebSocket

Email
```

---

# 19. Caching Architecture

## Redis Cache

```text
Posts Cache

Categories Cache

Settings Cache
```

---

## Cache Flow

```text
Request
   │
   ▼
Redis
   │
   ├─ Hit
   │     ▼
   │  Response
   │
   └─ Miss
         ▼
      MySQL
         ▼
      Redis
         ▼
      Response
```

---

# 20. Search Architecture

## Elasticsearch

```text
Posts

Categories

Tags
```

---

## Search Flow

```text
User Search
     │
     ▼
Elasticsearch
     │
     ▼
Search Results
```

---

# 21. Security Architecture

## Authentication

* JWT
* NextAuth

## Authorization

* RBAC

## Protection

* CSRF
* XSS
* SQL Injection
* Rate Limiting

---

# 22. File Upload Architecture

## Upload Flow

```text
Browser
   │
   ▼
API Upload
   │
   ▼
Cloudinary
   │
   ▼
Database
```

---

# 23. Testing Architecture

## Unit Tests

```text
Controller

Service

Repository
```

---

## Integration Tests

```text
API Testing

Database Testing
```

---

## E2E Tests

```text
Playwright
```

---

# 24. Scalability Strategy

## Horizontal Scaling

```text
Load Balancer
      │
 ┌────┴────┐
 ▼         ▼
App1     App2
      │
      ▼
Redis
      │
      ▼
MySQL
```

---

# 25. Production Architecture

```text
Internet
    │
    ▼
Nginx
    │
    ▼
Next.js App
    │
    ▼
Redis
    │
    ▼
Prisma
    │
    ▼
MySQL
```

---

# 26. Backend Coding Standards

## Naming Convention

### Files

```text
post.service.ts

post.repository.ts

post.controller.ts
```

### Classes

```typescript
PostService

PostRepository

PostController
```

### Methods

```typescript
createPost()

updatePost()

deletePost()

findPostBySlug()
```

---

# 27. Backend Deliverables

## Core

✅ Authentication

✅ Authorization

✅ RBAC

✅ CRUD APIs

✅ Validation

✅ Error Handling

---

## Content Management

✅ Posts

✅ Categories

✅ Tags

✅ Comments

---

## Media

✅ Upload

✅ Cloudinary

---

## Enterprise

✅ Audit Logs

✅ Notifications

✅ Redis Cache

✅ Elasticsearch

---

## Production

✅ Docker Ready

✅ CI/CD Ready

✅ Monitoring Ready

✅ Scalable Architecture

```
```
