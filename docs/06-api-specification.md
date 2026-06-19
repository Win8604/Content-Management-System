# API Specification Document

## CMS Quản Lý Nội Dung

### React + Next.js + Prisma + MySQL

---

# 1. API Overview

## Base URL

### Development

```text
http://localhost:3000/api
```

### Production

```text
https://api.your-domain.com/api
```

---

# 2. API Standards

## Request Format

```json
{
  "data": {}
}
```

---

## Success Response

```json
{
  "success": true,
  "message": "Success",
  "data": {}
}
```

---

## Error Response

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": []
}
```

---

# 3. Authentication

## JWT Header

```http
Authorization: Bearer <token>
```

---

# 4. Pagination Standard

## Query

```http
?page=1&limit=10
```

---

## Response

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

# 5. Authentication APIs

## Login

### Endpoint

```http
POST /auth/login
```

### Request

```json
{
  "email": "admin@example.com",
  "password": "123456"
}
```

### Response

```json
{
  "success": true,
  "token": "jwt-token",
  "user": {}
}
```

---

## Logout

### Endpoint

```http
POST /auth/logout
```

---

## Forgot Password

### Endpoint

```http
POST /auth/forgot-password
```

### Request

```json
{
  "email": "admin@example.com"
}
```

---

## Reset Password

### Endpoint

```http
POST /auth/reset-password
```

### Request

```json
{
  "token": "reset-token",
  "password": "new-password"
}
```

---

## Refresh Token

### Endpoint

```http
POST /auth/refresh-token
```

---

# 6. User APIs

## Get Users

### Endpoint

```http
GET /users
```

### Query

```http
?page=1
&limit=10
&keyword=
&role=
```

---

## Get User Detail

```http
GET /users/{id}
```

---

## Create User

```http
POST /users
```

### Request

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456",
  "roleId": 1
}
```

---

## Update User

```http
PUT /users/{id}
```

---

## Delete User

```http
DELETE /users/{id}
```

---

## Change Password

```http
PUT /users/{id}/change-password
```

---

# 7. Role APIs

## Get Roles

```http
GET /roles
```

---

## Create Role

```http
POST /roles
```

### Request

```json
{
  "name": "Editor",
  "description": "Content Editor"
}
```

---

## Update Role

```http
PUT /roles/{id}
```

---

## Delete Role

```http
DELETE /roles/{id}
```

---

# 8. Permission APIs

## Get Permissions

```http
GET /permissions
```

---

## Assign Permission

```http
POST /roles/{id}/permissions
```

### Request

```json
{
  "permissionIds": [1,2,3]
}
```

---

# 9. Category APIs

## Get Categories

```http
GET /categories
```

### Query

```http
?page=1
&limit=20
&keyword=
```

---

## Get Category Detail

```http
GET /categories/{id}
```

---

## Create Category

```http
POST /categories
```

### Request

```json
{
  "parentId": null,
  "name": "Technology",
  "slug": "technology",
  "description": "Technology News"
}
```

---

## Update Category

```http
PUT /categories/{id}
```

---

## Delete Category

```http
DELETE /categories/{id}
```

---

# 10. Tag APIs

## Get Tags

```http
GET /tags
```

---

## Create Tag

```http
POST /tags
```

### Request

```json
{
  "name": "React",
  "slug": "react"
}
```

---

## Update Tag

```http
PUT /tags/{id}
```

---

## Delete Tag

```http
DELETE /tags/{id}
```

---

# 11. Post APIs

## Get Posts

```http
GET /posts
```

### Query

```http
?page=1
&limit=10
&keyword=
&status=
&categoryId=
```

---

## Get Post Detail

```http
GET /posts/{id}
```

---

## Get Post By Slug

```http
GET /posts/slug/{slug}
```

---

## Create Post

```http
POST /posts
```

### Request

```json
{
  "title": "NextJS Tutorial",
  "slug": "nextjs-tutorial",
  "summary": "Introduction",
  "content": "<p>Content</p>",
  "categoryId": 1,
  "tagIds": [1,2],
  "thumbnail": "image.jpg"
}
```

---

## Update Post

```http
PUT /posts/{id}
```

---

## Delete Post

```http
DELETE /posts/{id}
```

---

## Publish Post

```http
PUT /posts/{id}/publish
```

---

## Archive Post

```http
PUT /posts/{id}/archive
```

---

## Draft Post

```http
PUT /posts/{id}/draft
```

---

# 12. Comment APIs

## Get Comments

```http
GET /comments
```

---

## Create Comment

```http
POST /comments
```

### Request

```json
{
  "postId": 1,
  "parentId": null,
  "content": "Great article"
}
```

---

## Approve Comment

```http
PUT /comments/{id}/approve
```

---

## Reject Comment

```http
PUT /comments/{id}/reject
```

---

## Delete Comment

```http
DELETE /comments/{id}
```

---

# 13. Media APIs

## Upload File

```http
POST /media/upload
```

### Form Data

```text
file
```

---

## Get Media

```http
GET /media
```

---

## Delete Media

```http
DELETE /media/{id}
```

---

# 14. Banner APIs

## Get Banners

```http
GET /banners
```

---

## Create Banner

```http
POST /banners
```

### Request

```json
{
  "title": "Homepage Banner",
  "imageUrl": "",
  "linkUrl": ""
}
```

---

## Update Banner

```http
PUT /banners/{id}
```

---

## Delete Banner

```http
DELETE /banners/{id}
```

---

# 15. Menu APIs

## Get Menus

```http
GET /menus
```

---

## Create Menu

```http
POST /menus
```

### Request

```json
{
  "parentId": null,
  "title": "Blog",
  "url": "/blog"
}
```

---

## Update Menu

```http
PUT /menus/{id}
```

---

## Delete Menu

```http
DELETE /menus/{id}
```

---

# 16. Setting APIs

## Get Settings

```http
GET /settings
```

---

## Update Settings

```http
PUT /settings
```

### Request

```json
{
  "siteName": "CMS Website",
  "siteDescription": "CMS Description"
}
```

---

# 17. Notification APIs

## Get Notifications

```http
GET /notifications
```

---

## Mark As Read

```http
PUT /notifications/{id}/read
```

---

## Mark All Read

```http
PUT /notifications/read-all
```

---

# 18. Audit Log APIs

## Get Audit Logs

```http
GET /audit-logs
```

### Query

```http
?page=1
&limit=20
&userId=
&action=
&module=
```

---

## Audit Detail

```http
GET /audit-logs/{id}
```

---

# 19. Search APIs

## Global Search

```http
GET /search
```

### Query

```http
?keyword=react
```

### Response

```json
{
  "posts": [],
  "categories": [],
  "tags": []
}
```

---

# 20. Dashboard APIs

## Dashboard Statistics

```http
GET /dashboard/stats
```

### Response

```json
{
  "totalPosts": 100,
  "totalUsers": 20,
  "totalComments": 50,
  "totalCategories": 10
}
```

---

## Recent Activities

```http
GET /dashboard/recent-activities
```

---

# 21. Public APIs

## Homepage

```http
GET /public/homepage
```

### Response

```json
{
  "banners": [],
  "latestPosts": [],
  "categories": []
}
```

---

## Blog Listing

```http
GET /public/posts
```

---

## Post Detail

```http
GET /public/posts/{slug}
```

---

## Category Detail

```http
GET /public/categories/{slug}
```

---

# 22. HTTP Status Codes

## Success

```text
200 OK
201 Created
204 No Content
```

---

## Client Errors

```text
400 Bad Request

401 Unauthorized

403 Forbidden

404 Not Found

409 Conflict

422 Validation Error
```

---

## Server Errors

```text
500 Internal Server Error

503 Service Unavailable
```

---

# 23. Rate Limiting

## Auth APIs

```text
10 requests / minute
```

---

## Public APIs

```text
100 requests / minute
```

---

## Admin APIs

```text
1000 requests / minute
```

---

# 24. API Versioning

## Current Version

```text
v1
```

### Example

```http
/api/v1/posts
/api/v1/users
/api/v1/categories
```

---

# 25. API Security

## Authentication

* JWT
* Refresh Token
* Session Validation

## Authorization

* RBAC
* Permission Check

## Protection

* CSRF
* XSS
* SQL Injection
* Rate Limit

---

# 26. OpenAPI Structure

```text
swagger/

├── auth.yaml

├── users.yaml

├── roles.yaml

├── permissions.yaml

├── categories.yaml

├── tags.yaml

├── posts.yaml

├── comments.yaml

├── media.yaml

├── banners.yaml

├── menus.yaml

├── settings.yaml

├── notifications.yaml

└── audit-logs.yaml
```

---

# 27. API Deliverables

Core APIs

✅ Authentication

✅ Users

✅ Roles

✅ Permissions

---

Content APIs

✅ Categories

✅ Tags

✅ Posts

✅ Comments

---

CMS APIs

✅ Media

✅ Menus

✅ Banners

✅ Settings

---

Enterprise APIs

✅ Notifications

✅ Audit Logs

✅ Dashboard

✅ Search

---

Production Ready

✅ Pagination

✅ Validation

✅ RBAC

✅ Security

✅ Versioning

✅ Rate Limiting

✅ OpenAPI Documentation

```
```
