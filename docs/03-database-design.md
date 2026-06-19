# Database Design Document

## CMS Quản Lý Nội Dung

### React + Next.js + Prisma + MySQL

---

# 1. Database Overview

## Database Name

```sql
cms_db
```

## Database Engine

```text
MySQL 8.x
```

## Character Set

```sql
utf8mb4
```

## Collation

```sql
utf8mb4_unicode_ci
```

---

# 2. Database Architecture

Hệ thống được chia thành các nhóm bảng:

## Authentication

* roles
* permissions
* role_permissions
* users
* password_resets
* user_sessions

## Content Management

* categories
* tags
* posts
* post_tags

## Media Management

* media

## Website Management

* menus
* banners
* settings

## Community

* comments

## Enterprise Features

* notifications
* audit_logs

---

# 3. Entity Relationship Diagram (ERD)

```text
roles
 └── users

permissions
 └── role_permissions
      └── roles

users
 ├── posts
 ├── comments
 ├── notifications
 ├── media
 ├── audit_logs
 └── user_sessions

categories
 └── posts

posts
 ├── comments
 └── post_tags
      └── tags

menus
 └── menus (self relation)

comments
 └── comments (self relation)
```

---

# 4. Table: roles

## Purpose

Lưu danh sách vai trò trong hệ thống.

## Columns

| Field       | Type         | Null | Key    | Description   |
| ----------- | ------------ | ---- | ------ | ------------- |
| id          | BIGINT       | NO   | PK     | ID            |
| name        | VARCHAR(100) | NO   | UNIQUE | Tên role      |
| description | TEXT         | YES  |        | Mô tả         |
| created_at  | TIMESTAMP    | NO   |        | Ngày tạo      |
| updated_at  | TIMESTAMP    | NO   |        | Ngày cập nhật |

## Sample Data

```text
Admin
Editor
Author
```

---

# 5. Table: permissions

## Purpose

Danh sách quyền.

## Columns

| Field       | Type         |
| ----------- | ------------ |
| id          | BIGINT       |
| name        | VARCHAR(150) |
| description | TEXT         |
| created_at  | TIMESTAMP    |

## Sample Permissions

```text
user.create
user.update
user.delete

post.create
post.update
post.delete

category.create
category.update
category.delete
```

---

# 6. Table: role_permissions

## Purpose

Liên kết Role và Permission.

## Composite Key

```text
(role_id, permission_id)
```

## Relationships

```text
roles 1:N role_permissions
permissions 1:N role_permissions
```

---

# 7. Table: users

## Purpose

Quản lý người dùng.

## Columns

| Field             | Type         |
| ----------------- | ------------ |
| id                | BIGINT       |
| role_id           | BIGINT       |
| name              | VARCHAR(255) |
| email             | VARCHAR(255) |
| password          | VARCHAR(255) |
| avatar            | VARCHAR(500) |
| phone             | VARCHAR(50)  |
| status            | ENUM         |
| email_verified_at | DATETIME     |
| created_at        | TIMESTAMP    |
| updated_at        | TIMESTAMP    |

## Status

```text
active
inactive
blocked
```

## Relationships

```text
users belongsTo roles
users hasMany posts
users hasMany comments
users hasMany notifications
```

---

# 8. Table: categories

## Purpose

Danh mục bài viết.

## Columns

| Field       | Type         |
| ----------- | ------------ |
| id          | BIGINT       |
| parent_id   | BIGINT       |
| name        | VARCHAR(255) |
| slug        | VARCHAR(255) |
| description | TEXT         |
| status      | ENUM         |
| created_at  | TIMESTAMP    |
| updated_at  | TIMESTAMP    |

## Self Relation

```text
Parent Category
└── Child Category
```

## Example

```text
Technology
├── Web Development
├── Mobile Development

Business
├── Marketing
├── Sales
```

---

# 9. Table: tags

## Purpose

Tag bài viết.

## Columns

| Field      | Type         |
| ---------- | ------------ |
| id         | BIGINT       |
| name       | VARCHAR(255) |
| slug       | VARCHAR(255) |
| created_at | TIMESTAMP    |
| updated_at | TIMESTAMP    |

---

# 10. Table: posts

## Purpose

Nội dung bài viết.

## Columns

| Field           | Type          |
| --------------- | ------------- |
| id              | BIGINT        |
| category_id     | BIGINT        |
| author_id       | BIGINT        |
| title           | VARCHAR(500)  |
| slug            | VARCHAR(500)  |
| summary         | TEXT          |
| content         | LONGTEXT      |
| thumbnail       | VARCHAR(1000) |
| seo_title       | VARCHAR(255)  |
| seo_description | TEXT          |
| seo_keywords    | TEXT          |
| status          | ENUM          |
| view_count      | BIGINT        |
| published_at    | DATETIME      |
| created_at      | TIMESTAMP     |
| updated_at      | TIMESTAMP     |

## Status

```text
draft
pending
published
archived
```

## Relationships

```text
posts belongsTo category
posts belongsTo user
posts hasMany comments
posts belongsToMany tags
```

---

# 11. Table: post_tags

## Purpose

Many-to-many giữa Posts và Tags.

## Columns

| Field   | Type   |
| ------- | ------ |
| post_id | BIGINT |
| tag_id  | BIGINT |

## Composite Key

```text
(post_id, tag_id)
```

---

# 12. Table: media

## Purpose

Thư viện media.

## Columns

| Field      | Type          |
| ---------- | ------------- |
| id         | BIGINT        |
| user_id    | BIGINT        |
| file_name  | VARCHAR(500)  |
| file_url   | VARCHAR(1000) |
| file_type  | VARCHAR(100)  |
| mime_type  | VARCHAR(255)  |
| file_size  | BIGINT        |
| created_at | TIMESTAMP     |

## Supported Files

```text
jpg
jpeg
png
gif
webp
pdf
docx
xlsx
mp4
```

---

# 13. Table: menus

## Purpose

Menu động.

## Columns

| Field      | Type         |
| ---------- | ------------ |
| id         | BIGINT       |
| parent_id  | BIGINT       |
| title      | VARCHAR(255) |
| url        | VARCHAR(500) |
| sort_order | INT          |
| status     | ENUM         |
| created_at | TIMESTAMP    |
| updated_at | TIMESTAMP    |

## Example

```text
Home

Blog
├── Technology
├── Business

Contact
```

---

# 14. Table: banners

## Purpose

Banner website.

## Columns

| Field      | Type          |
| ---------- | ------------- |
| id         | BIGINT        |
| title      | VARCHAR(255)  |
| image_url  | VARCHAR(1000) |
| link_url   | VARCHAR(1000) |
| sort_order | INT           |
| status     | ENUM          |
| created_at | TIMESTAMP     |
| updated_at | TIMESTAMP     |

---

# 15. Table: settings

## Purpose

Lưu cấu hình hệ thống.

## Columns

| Field         | Type         |
| ------------- | ------------ |
| id            | BIGINT       |
| setting_key   | VARCHAR(255) |
| setting_value | LONGTEXT     |
| created_at    | TIMESTAMP    |
| updated_at    | TIMESTAMP    |

## Example

```text
site_name
site_logo
site_favicon

smtp_host
smtp_port

facebook_url
youtube_url
```

---

# 16. Table: comments

## Purpose

Bình luận bài viết.

## Columns

| Field      | Type      |
| ---------- | --------- |
| id         | BIGINT    |
| post_id    | BIGINT    |
| user_id    | BIGINT    |
| parent_id  | BIGINT    |
| content    | TEXT      |
| status     | ENUM      |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

## Status

```text
pending
approved
rejected
```

## Nested Comments

```text
Comment
└── Reply
     └── Reply
```

---

# 17. Table: notifications

## Purpose

Thông báo hệ thống.

## Columns

| Field      | Type         |
| ---------- | ------------ |
| id         | BIGINT       |
| user_id    | BIGINT       |
| title      | VARCHAR(255) |
| message    | TEXT         |
| is_read    | BOOLEAN      |
| created_at | TIMESTAMP    |

---

# 18. Table: audit_logs

## Purpose

Lưu lịch sử thao tác.

## Columns

| Field       | Type         |
| ----------- | ------------ |
| id          | BIGINT       |
| user_id     | BIGINT       |
| action      | VARCHAR(255) |
| module_name | VARCHAR(255) |
| old_data    | JSON         |
| new_data    | JSON         |
| ip_address  | VARCHAR(100) |
| user_agent  | TEXT         |
| created_at  | TIMESTAMP    |

## Example

```json
{
  "action": "UPDATE_POST",
  "module_name": "posts"
}
```

---

# 19. Table: password_resets

## Purpose

Khôi phục mật khẩu.

## Columns

| Field      | Type         |
| ---------- | ------------ |
| id         | BIGINT       |
| email      | VARCHAR(255) |
| token      | VARCHAR(255) |
| expires_at | DATETIME     |
| created_at | TIMESTAMP    |

---

# 20. Table: user_sessions

## Purpose

Quản lý phiên đăng nhập.

## Columns

| Field         | Type         |
| ------------- | ------------ |
| id            | BIGINT       |
| user_id       | BIGINT       |
| session_token | VARCHAR(500) |
| ip_address    | VARCHAR(100) |
| user_agent    | TEXT         |
| expires_at    | DATETIME     |
| created_at    | TIMESTAMP    |

---

# 21. Index Strategy

## Posts

```sql
INDEX slug
INDEX status
INDEX category_id
INDEX author_id
```

## Categories

```sql
INDEX slug
```

## Tags

```sql
INDEX slug
```

## Comments

```sql
INDEX post_id
```

## Notifications

```sql
INDEX user_id
```

---

# 22. Database Naming Convention

## Table Names

```text
snake_case
plural
```

Ví dụ:

```text
users
posts
categories
```

## Column Names

```text
snake_case
```

Ví dụ:

```text
created_at
updated_at
published_at
```

---

# 23. Future Database Expansion

## Multi Tenant

```text
tenants
tenant_users
tenant_settings
```

## E-commerce

```text
products
orders
order_items
```

## LMS

```text
courses
lessons
enrollments
```

## CRM

```text
customers
leads
pipelines
```

---

# 24. Summary

Tổng số bảng hiện tại:

```text
roles
permissions
role_permissions
users
categories
tags
posts
post_tags
media
menus
banners
settings
comments
notifications
audit_logs
password_resets
user_sessions
```

Tổng cộng:

```text
17 bảng
```

Database được thiết kế để hỗ trợ:

* Authentication
* Authorization (RBAC)
* Content Management
* Media Management
* SEO
* Audit Logs
* Notifications
* Enterprise CMS
* Headless CMS
* Multi-language mở rộng
* Redis Cache
* Elasticsearch
* Cloud Storage
* Production Deployment

```
```
