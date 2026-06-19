# CMS Quản Lý Nội Dung (Headless CMS)

## React + Next.js + MySQL + Prisma

---

# PROJECT DOCUMENTATION

## Project Name

CMS Quản Lý Nội Dung (Headless CMS)

---

# 1. PROJECT OVERVIEW

## Giới thiệu

CMS (Content Management System) là hệ thống quản lý nội dung cho phép quản trị viên tạo, cập nhật, xóa và xuất bản nội dung thông qua giao diện quản trị hiện đại.

Hệ thống được xây dựng theo mô hình Headless CMS, trong đó:

* CMS quản lý dữ liệu
* API cung cấp dữ liệu
* Frontend hiển thị dữ liệu
* Database lưu trữ dữ liệu

Luồng hoạt động:

```text
CMS Admin
    ↓
Create / Update / Delete
    ↓
Next.js API Routes / Server Actions
    ↓
Validation Layer
    ↓
Service Layer
    ↓
Repository Layer
    ↓
Prisma ORM
    ↓
MySQL Database
    ↓
Frontend Website
    ↓
End Users
```

---

# 2. PROJECT GOALS

## CMS Features

### Authentication

* Login
* Logout
* Forgot Password
* Reset Password
* Change Password
* Refresh Token

### Authorization

* RBAC
* Admin
* Editor
* Author

### Dashboard

* Statistics
* Reports
* Recent Activities
* Quick Actions

### Content Management

* Categories
* Tags
* Posts
* Comments
* Draft
* Publish
* Scheduled Publish

### Media Management

* Upload Image
* Upload Video
* File Manager
* Media Library

### Website Management

* Banner Management
* Menu Management
* SEO Settings
* Website Settings

### User Management

* User CRUD
* Role Assignment
* Permission Management

### Enterprise Features

* Audit Logs
* Notifications
* Multi-language
* Redis Cache
* Elasticsearch
* Cloud Storage
* CI/CD
* Monitoring

---

# 3. TECHNOLOGY STACK

## Frontend

* React 19
* Next.js 15
* TypeScript
* Tailwind CSS
* Shadcn UI
* Zustand
* TanStack Query

## Backend

* Next.js API Routes
* Next.js Server Actions

## Database

* MySQL 8

## ORM

* Prisma ORM

## Authentication

* NextAuth

## Validation

* Zod
* React Hook Form

## Upload

* Cloudinary
* AWS S3

## Cache

* Redis

## Search

* Elasticsearch
* Meilisearch

## Testing

* Jest
* React Testing Library
* Playwright

## DevOps

* Docker
* Docker Compose
* GitHub Actions
* VPS
* Linux Server

---

# 4. SYSTEM ARCHITECTURE

```text
                    Users
                      │
                      ▼
               Frontend Website
                  Next.js
                      │
                      ▼
             API / Server Actions
                      │
         ┌────────────┼────────────┐
         ▼            ▼            ▼
      Redis      Search Engine    Auth
         │            │            │
         └────────────┼────────────┘
                      ▼
                  Service Layer
                      ▼
                Repository Layer
                      ▼
                  Prisma ORM
                      ▼
                    MySQL
                      │
      ┌───────────────┼───────────────┐
      ▼                               ▼
 Cloud Storage                  Enterprise
(S3/Cloudinary)              Audit/Notification
```

---

# 5. DEVELOPMENT ARCHITECTURE

## Backend Layers

```text
Controller
    ↓
Validation
    ↓
Service
    ↓
Repository
    ↓
Prisma ORM
    ↓
MySQL
```

---

## Controller Layer

Nhận Request từ Client

Ví dụ:

```http
GET /api/posts
POST /api/posts
PUT /api/posts/:id
DELETE /api/posts/:id
```

---

## Validation Layer

Sử dụng:

```text
Zod
```

Ví dụ:

```typescript
PostSchema
CategorySchema
TagSchema
UserSchema
```

---

## Service Layer

Chứa Business Logic

Ví dụ:

```typescript
createPost()
updatePost()
deletePost()
publishPost()
archivePost()
```

---

## Repository Layer

Làm việc trực tiếp với Prisma

Ví dụ:

```typescript
PostRepository
CategoryRepository
TagRepository
UserRepository
```

---

# 6. PROJECT STRUCTURE

```text
cms-project/

├── src/
│
├── app/
│   ├── admin/
│   ├── api/
│   ├── blog/
│   ├── category/
│   └── page.tsx
│
├── components/
│   ├── ui/
│   ├── admin/
│   └── frontend/
│
├── modules/
│   ├── auth/
│   ├── users/
│   ├── categories/
│   ├── tags/
│   ├── posts/
│   ├── comments/
│   ├── media/
│   ├── banners/
│   ├── menus/
│   ├── settings/
│   └── notifications/
│
├── repositories/
├── services/
├── validations/
├── hooks/
├── lib/
├── types/
├── prisma/
├── public/
├── middleware/
├── scripts/
├── docs/
└── package.json
```

---

# 7. CMS FEATURES

## Authentication

* Login
* Logout
* Forgot Password
* Reset Password
* Refresh Token
* Session Management

---

## Authorization

### Roles

* Admin
* Editor
* Author

### Permissions

* Create
* Read
* Update
* Delete
* Publish

---

## Dashboard

### Widgets

* Total Posts
* Total Categories
* Total Users
* Total Comments
* Page Views
* Latest Posts
* Recent Activities

---

## Category Management

* Create
* Read
* Update
* Delete
* Search
* Pagination

---

## Tag Management

* Create
* Read
* Update
* Delete
* Search
* Pagination

---

## Post Management

* Create Post
* Edit Post
* Delete Post
* Publish Post
* Draft Post
* Schedule Publish
* Search
* Filter
* Pagination

---

## Rich Text Editor

* Bold
* Italic
* Underline
* Heading
* Table
* Image
* Video
* Code Block
* Quote

---

## Media Manager

* Upload
* Preview
* Search
* Delete
* Folder Management

---

## Banner Management

* Create Banner
* Edit Banner
* Delete Banner
* Sort Banner

---

## Menu Management

* Dynamic Menu
* Nested Menu
* Drag & Drop
* Sort Menu

---

## User Management

* User CRUD
* Role Assignment
* Permission Assignment

---

## Comments Management

* Approve
* Reject
* Delete

---

## Settings Management

* Site Name
* SMTP
* SEO
* Social Media
* Analytics

---

## Audit Logs

* Login History
* CRUD Tracking
* Activity Tracking

---

## Notification Center

* Email Notification
* System Notification
* Real-time Notification

---

# 8. FRONTEND FEATURES

## Home Page

* Hero Banner
* Featured Posts
* Latest Posts
* Categories

---

## Blog

* Post Listing
* Pagination
* Filter
* Search

---

## Post Detail

* Dynamic Slug
* Related Posts
* Comments
* Social Share

---

## Category Page

* Category Filter
* Pagination

---

## Search Page

* Full Text Search
* Auto Suggest

---

## SEO

* Metadata
* Open Graph
* Twitter Card
* JSON-LD
* Sitemap
* Robots.txt
* Canonical URL

---

# 9. DATABASE DESIGN

## Database Overview

Hệ thống sử dụng MySQL 8 kết hợp Prisma ORM.

Các nhóm bảng chính:

### Authentication

```text
users
roles
permissions
role_permissions
user_sessions
password_resets
```

### Content Management

```text
categories
posts
tags
post_tags
comments
```

### Media Management

```text
media
```

### Website Management

```text
menus
banners
settings
```

### Enterprise

```text
audit_logs
notifications
```

---

## Entity Relationship

```text
Role
 │
 └───< User
          │
          ├───< Post
          │
          ├───< Comment
          │
          └───< AuditLog

Category
     │
     └───< Post >───< PostTag >─── Tag

Post
 │
 ├───< Comment
 │
 └───< Media
```

---

## users

| Field      | Type         |
| ---------- | ------------ |
| id         | bigint       |
| name       | varchar(255) |
| email      | varchar(255) |
| password   | varchar(255) |
| avatar     | varchar(500) |
| role_id    | bigint       |
| status     | varchar(50)  |
| created_at | datetime     |
| updated_at | datetime     |

---

## roles

| Field       | Type         |
| ----------- | ------------ |
| id          | bigint       |
| name        | varchar(100) |
| description | text         |

---

## permissions

| Field  | Type         |
| ------ | ------------ |
| id     | bigint       |
| name   | varchar(255) |
| module | varchar(255) |

---

## categories

| Field       | Type         |
| ----------- | ------------ |
| id          | bigint       |
| name        | varchar(255) |
| slug        | varchar(255) |
| description | text         |
| created_at  | datetime     |

---

## posts

| Field           | Type         |
| --------------- | ------------ |
| id              | bigint       |
| title           | varchar(255) |
| slug            | varchar(255) |
| summary         | text         |
| content         | longtext     |
| thumbnail       | varchar(500) |
| category_id     | bigint       |
| author_id       | bigint       |
| status          | varchar(50)  |
| seo_title       | varchar(255) |
| seo_description | text         |
| published_at    | datetime     |
| created_at      | datetime     |
| updated_at      | datetime     |

---

## tags

| Field | Type         |
| ----- | ------------ |
| id    | bigint       |
| name  | varchar(255) |
| slug  | varchar(255) |

---

## post_tags

| Field   | Type   |
| ------- | ------ |
| post_id | bigint |
| tag_id  | bigint |

---

## comments

| Field      | Type        |
| ---------- | ----------- |
| id         | bigint      |
| post_id    | bigint      |
| user_id    | bigint      |
| content    | text        |
| status     | varchar(50) |
| created_at | datetime    |

---

## media

| Field       | Type         |
| ----------- | ------------ |
| id          | bigint       |
| file_name   | varchar(255) |
| file_url    | varchar(500) |
| file_type   | varchar(100) |
| uploaded_by | bigint       |
| created_at  | datetime     |

---

## menus

| Field      | Type         |
| ---------- | ------------ |
| id         | bigint       |
| title      | varchar(255) |
| url        | varchar(500) |
| parent_id  | bigint       |
| sort_order | int          |

---

## banners

| Field      | Type         |
| ---------- | ------------ |
| id         | bigint       |
| title      | varchar(255) |
| image_url  | varchar(500) |
| link_url   | varchar(500) |
| sort_order | int          |

---

## settings

| Field         | Type         |
| ------------- | ------------ |
| id            | bigint       |
| setting_key   | varchar(255) |
| setting_value | text         |

---

## notifications

| Field      | Type         |
| ---------- | ------------ |
| id         | bigint       |
| user_id    | bigint       |
| title      | varchar(255) |
| content    | text         |
| is_read    | boolean      |
| created_at | datetime     |

---

## audit_logs

| Field      | Type         |
| ---------- | ------------ |
| id         | bigint       |
| user_id    | bigint       |
| action     | varchar(255) |
| module     | varchar(255) |
| old_data   | json         |
| new_data   | json         |
| ip_address | varchar(100) |
| created_at | datetime     |

---

# 10. API DESIGN

## API Standards

### Success Response

```json
{
  "success": true,
  "message": "Success",
  "data": {}
}
```

### Error Response

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": []
}
```

---

# Authentication APIs

```http
POST /api/auth/login

POST /api/auth/logout

POST /api/auth/refresh-token

POST /api/auth/forgot-password

POST /api/auth/reset-password
```

---

# User APIs

```http
GET /api/users

GET /api/users/:id

POST /api/users

PUT /api/users/:id

DELETE /api/users/:id
```

---

# Category APIs

```http
GET /api/categories

GET /api/categories/:id

POST /api/categories

PUT /api/categories/:id

DELETE /api/categories/:id
```

---

# Tag APIs

```http
GET /api/tags

GET /api/tags/:id

POST /api/tags

PUT /api/tags/:id

DELETE /api/tags/:id
```

---

# Post APIs

```http
GET /api/posts

GET /api/posts/:id

GET /api/posts/slug/:slug

POST /api/posts

PUT /api/posts/:id

DELETE /api/posts/:id
```

---

# Comment APIs

```http
GET /api/comments

POST /api/comments

PUT /api/comments/:id

DELETE /api/comments/:id
```

---

# Media APIs

```http
GET /api/media

POST /api/media/upload

DELETE /api/media/:id
```

---

# Menu APIs

```http
GET /api/menus

POST /api/menus

PUT /api/menus/:id

DELETE /api/menus/:id
```

---

# Banner APIs

```http
GET /api/banners

POST /api/banners

PUT /api/banners/:id

DELETE /api/banners/:id
```

---

# Settings APIs

```http
GET /api/settings

PUT /api/settings
```

---

# Notification APIs

```http
GET /api/notifications

PUT /api/notifications/:id/read
```

---

# Audit Log APIs

```http
GET /api/audit-logs
```

---

# Search APIs

```http
GET /api/search?q=keyword
```

---

# 11. STATE MANAGEMENT

## Client State

### Zustand

Stores

```typescript
authStore
userStore
categoryStore
tagStore
postStore
commentStore
notificationStore
```

---

## Server State

### TanStack Query

Features

```text
Query Cache
Mutation
Pagination
Refetch
Infinite Scroll
Optimistic Update
```

---

# 12. UI COMPONENTS

## Shared Components

```text
Button
Input
Textarea
Select
Checkbox
Switch
Modal
Drawer
Dropdown
Tooltip
Toast
Table
Pagination
Badge
Card
Avatar
```

---

## CMS Components

```text
AdminLayout
Sidebar
Header
Footer
Breadcrumb
DataTable
SearchBar
FilterPanel
Editor
MediaPicker
RoleGuard
```

---

## Frontend Components

```text
Navbar
Footer
HeroBanner
BannerSlider
PostCard
CategoryCard
TagList
CommentBox
RelatedPosts
SearchBox
NewsletterForm
```

---

# 13. CMS PAGES

```text
/admin
```

Dashboard

---

```text
/admin/posts
```

Post Listing

---

```text
/admin/posts/create
```

Create Post

---

```text
/admin/posts/edit/[id]
```

Edit Post

---

```text
/admin/categories
```

Category Management

---

```text
/admin/tags
```

Tag Management

---

```text
/admin/comments
```

Comment Management

---

```text
/admin/media
```

Media Library

---

```text
/admin/users
```

User Management

---

```text
/admin/banners
```

Banner Management

---

```text
/admin/menus
```

Menu Management

---

```text
/admin/settings
```

Website Settings

---

```text
/admin/notifications
```

Notification Center

---

```text
/admin/audit-logs
```

Audit Logs

---

# 14. FRONTEND PAGES

```text
/
```

Homepage

---

```text
/about
```

About Us

---

```text
/contact
```

Contact

---

```text
/blog
```

Blog Listing

---

```text
/blog/[slug]
```

Post Detail

---

```text
/category/[slug]
```

Category Page

---

```text
/tag/[slug]
```

Tag Page

---

```text
/search
```

Search Page

---

```text
/404
```

Not Found

---

```text
/500
```

Server Error

```
```

# 15. SECURITY

## Authentication

Hệ thống sử dụng NextAuth kết hợp JWT Authentication.

### Features

* Login
* Logout
* Refresh Token
* Session Management
* Password Reset
* Email Verification

---

## Authorization

### RBAC (Role-Based Access Control)

Roles:

```text
Admin
Editor
Author
```

---

### Permissions

```text
Create
Read
Update
Delete
Publish
Approve
Manage Users
Manage Settings
```

---

## Security Protection

### CSRF Protection

Ngăn chặn Cross Site Request Forgery.

---

### XSS Protection

Ngăn chặn Cross Site Scripting.

---

### SQL Injection Protection

Thông qua Prisma ORM.

---

### Rate Limiting

Giới hạn số request.

Ví dụ:

```text
100 Requests / Minute
```

---

### Password Security

```text
bcrypt
argon2
```

---

### Security Headers

```text
Content-Security-Policy
X-Frame-Options
X-XSS-Protection
Strict-Transport-Security
```

---

### Audit Logs

Theo dõi:

* Login
* Logout
* CRUD
* Permission Changes

---

# 16. TESTING STRATEGY

## Unit Testing

### Framework

```text
Jest
```

Kiểm thử:

* Service Layer
* Utility Functions
* Validation Schemas

---

## Component Testing

### Framework

```text
React Testing Library
```

Kiểm thử:

* Components
* Forms
* User Interactions

---

## Integration Testing

Kiểm thử:

```text
API Routes
Database Queries
Authentication
```

---

## End To End Testing

### Framework

```text
Playwright
```

Kiểm thử:

* Login Flow
* CRUD Flow
* Search Flow
* Publishing Flow

---

## Coverage Target

```text
>= 80%
```

---

# 17. STORAGE

## Cloudinary

Lưu trữ:

* Images
* Videos
* Documents

---

## AWS S3

Lưu trữ:

* Media
* Backups
* Static Assets

---

## Backup Storage

```text
Database Backup
Media Backup
Configuration Backup
```

---

# 18. CACHE

## Redis

Sử dụng Redis cho:

### API Cache

```text
GET /api/posts
GET /api/categories
```

---

### Page Cache

```text
Homepage
Blog Listing
Category Page
```

---

### Session Cache

```text
User Session
Authentication
```

---

### Search Cache

```text
Search Results
Trending Searches
```

---

# 19. SEARCH ENGINE

## Elasticsearch

Features:

* Full Text Search
* Search Ranking
* Highlight Results
* Aggregation

---

## Meilisearch

Features:

* Fast Search
* Auto Suggest
* Typo Tolerance
* Faceted Search

---

## Search Features

```text
Keyword Search
Auto Complete
Related Search
Popular Search
Search Analytics
```

---

# 20. MULTI LANGUAGE

Supported Languages:

```text
Vietnamese
English
Japanese
Korean
Chinese
```

---

## Translation Strategy

```text
i18n
next-intl
```

---

## Localized Content

```text
Posts
Categories
Menus
SEO Metadata
```

---

# 21. MONITORING

## Error Monitoring

### Sentry

Theo dõi:

```text
Frontend Errors
Backend Errors
API Errors
```

---

## Application Logging

```text
Winston
Pino
```

---

## Health Check

```http
GET /api/health
```

---

## Metrics

Theo dõi:

```text
CPU
RAM
Disk
Database
Response Time
```

---

## Performance Monitoring

```text
Core Web Vitals
TTFB
LCP
CLS
FID
```

---

# 22. BACKUP STRATEGY

## Database Backup

### Daily

```text
Every Day
```

---

### Weekly

```text
Every Sunday
```

---

### Monthly

```text
First Day Of Month
```

---

## Media Backup

```text
Cloud Backup
S3 Backup
```

---

## Disaster Recovery

### Recovery Objectives

```text
RPO: 15 Minutes
RTO: 1 Hour
```

---

# 23. DEVOPS

## Version Control

```text
Git
GitHub
```

---

## Branch Strategy

```text
main
develop
feature/*
hotfix/*
release/*
```

---

## Docker

### Services

```text
Next.js
MySQL
Redis
Elasticsearch
```

---

## Docker Compose

```text
Development
Staging
Production
```

---

# 24. CI/CD

## GitHub Actions

### Build

```text
Install Dependencies
Lint
Test
Build
```

---

### Deploy

```text
Build Docker Image
Push Registry
Deploy Server
Restart Services
```

---

## Pipeline

```text
Git Push
    ↓
GitHub Actions
    ↓
Testing
    ↓
Build
    ↓
Docker Image
    ↓
Deploy VPS
    ↓
Production
```

---

# 25. DEPLOYMENT

## Frontend

### Option 1

```text
Vercel
```

### Option 2

```text
VPS
```

---

## Backend

```text
Node.js
Docker
Nginx
```

---

## Database

```text
MySQL Server
```

---

## Cache

```text
Redis Server
```

---

## Search Engine

```text
Elasticsearch
Meilisearch
```

---

## Storage

```text
Cloudinary
AWS S3
```

---

## Monitoring

```text
Sentry
Grafana
Prometheus
```

---

# 26. DEVELOPMENT ROADMAP

## Phase 1 - Core Foundation

### Day 1

* Create Next.js Project
* Setup Git
* Setup Folder Structure

---

### Day 2

* Database Design
* ERD Diagram

---

### Day 3

* Prisma Setup
* MySQL Connection

---

### Day 4

* Authentication
* Login / Logout

---

### Day 5

* Authorization
* RBAC

---

### Day 6

* CMS Layout
* Sidebar
* Header

---

### Day 7

* Dashboard

---

### Day 8

* Category CRUD

---

### Day 9

* Tag CRUD

---

### Day 10

* Post Listing

---

## Phase 2 - Content Management

### Day 11

* Create Post

---

### Day 12

* Update Post
* Delete Post

---

### Day 13

* Rich Text Editor

---

### Day 14

* Media Manager

---

### Day 15

* Banner Management

---

### Day 16

* Menu Management

---

### Day 17

* Frontend Website

---

### Day 18

* API Integration

---

### Day 19

* SEO Optimization

---

### Day 20

* Testing
* Deployment

---

## Phase 3 - Enterprise Features

### Day 21

Audit Log System

* Login History
* CRUD Tracking

---

### Day 22

Notification Center

* Real-time Notification

---

### Day 23

Comment Management

* Approve
* Reject
* Delete

---

### Day 24

Multi-language

* Vietnamese
* English
* Japanese
* Korean
* Chinese

---

### Day 25

Settings Management

* Site Name
* SMTP
* SEO

---

### Day 26

Redis Cache

* Page Cache
* API Cache

---

### Day 27

Advanced Search

* Elasticsearch
* Meilisearch

---

### Day 28

Cloud Storage

* AWS S3
* Cloudinary

---

### Day 29

CI/CD

* GitHub Actions
* Auto Deploy

---

### Day 30

Production Hardening

* Security
* Monitoring
* Backup
* Disaster Recovery

---

# 27. CODING ROADMAP

## Phase 1

### Day 1 → Day 10

Core Foundation

```text
Project Setup
Folder Structure
Database Design
Prisma ORM
Authentication
Authorization
Dashboard
Category CRUD
Tag CRUD
Post Listing
```

Deliverables:

```text
Authentication System
RBAC
Dashboard
Category CRUD
Tag CRUD
```

---

## Phase 2

### Day 11 → Day 20

Content Management

```text
Post CRUD
Rich Text Editor
Media Manager
Banner Manager
Menu Manager
Frontend Website
API Integration
SEO
Testing
Deployment
```

Deliverables:

```text
CMS Content Management
Frontend Blog
SEO Ready
Production Deployment
```

---

## Phase 3

### Day 21 → Day 30

Enterprise Features

```text
Audit Logs
Notifications
Comments
Multi-language
Settings
Redis
Elasticsearch
Meilisearch
Cloud Storage
CI/CD
Monitoring
Security Hardening
Backup
Disaster Recovery
```

Deliverables:

```text
Enterprise CMS
Scalable Architecture
High Performance
Production Ready
```

---

# 28. DELIVERABLES

## Backend

✅ REST API

✅ Authentication

✅ Authorization

✅ RBAC

✅ Validation

✅ Service Layer

✅ Repository Pattern

✅ Prisma ORM

✅ MySQL

---

## CMS

✅ Dashboard

✅ User Management

✅ Category Management

✅ Tag Management

✅ Post Management

✅ Comment Management

✅ Media Manager

✅ Banner Manager

✅ Menu Manager

✅ Settings Manager

---

## Frontend

✅ Homepage

✅ Blog Listing

✅ Post Detail

✅ Search

✅ SEO

✅ Responsive Design

---

## Enterprise

✅ Audit Logs

✅ Notifications

✅ Multi-language

✅ Redis Cache

✅ Elasticsearch

✅ Meilisearch

✅ Cloud Storage

---

## DevOps

✅ Docker

✅ Docker Compose

✅ GitHub Actions

✅ CI/CD

---

## Monitoring

✅ Sentry

✅ Logging

✅ Health Check

---

## Production

✅ Backup

✅ Disaster Recovery

✅ Security Hardening

✅ Production Ready

---

# 29. FINAL GOAL

Xây dựng một CMS hiện đại bằng React + Next.js + MySQL với:

* Hiệu năng cao
* Bảo mật tốt
* Tối ưu SEO
* Khả năng mở rộng lớn
* Sẵn sàng Production

Hệ thống phải đáp ứng:

```text
Multi User
Multi Role
High Performance
SEO Friendly
Cloud Ready
Enterprise Ready
```

---

# 30. LONG-TERM VISION

Mục tiêu dài hạn là phát triển hệ thống thành nền tảng Headless CMS tương tự:

* WordPress
* Strapi
* Contentful
* Directus

Các định hướng tương lai:

### Multi Tenant

Một CMS phục vụ nhiều website.

---

### API First

REST API + GraphQL.

---

### Plugin Marketplace

Cho phép cài đặt plugin.

---

### Theme Marketplace

Cho phép cài đặt giao diện.

---

### AI Integration

* AI Content Generation
* AI SEO Optimization
* AI Translation
* AI Tag Suggestion

---

### Enterprise SaaS

Phát triển thành nền tảng SaaS:

```text
CMS as a Service
```

phục vụ doanh nghiệp, agency và hệ sinh thái website quy mô lớn.

```
```
#   C o n t e n t - M a n a g e m e n t - S y s t e m  
 