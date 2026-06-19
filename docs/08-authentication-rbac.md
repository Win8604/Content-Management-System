# Authentication & RBAC Document

## CMS Quản Lý Nội Dung

### React + Next.js + Prisma + MySQL

---

# 1. Overview

Hệ thống bảo mật CMS được xây dựng theo mô hình:

```text
Authentication
        ↓
Authorization
        ↓
Role-Based Access Control (RBAC)
        ↓
Permission Check
```

Mục tiêu:

* Xác thực người dùng
* Phân quyền chi tiết
* Bảo vệ API
* Bảo vệ CMS Dashboard
* Hỗ trợ mở rộng Enterprise

---

# 2. Security Architecture

```text
Browser
   │
   ▼
Login
   │
   ▼
Authentication
   │
   ▼
JWT / Session
   │
   ▼
Role
   │
   ▼
Permissions
   │
   ▼
Access Resources
```

---

# 3. Authentication Strategy

## Authentication Methods

```text
Email + Password

JWT Access Token

Refresh Token

Session Management
```

---

## Supported Login

```text
Local Login

Google OAuth (Future)

GitHub OAuth (Future)

Microsoft OAuth (Future)
```

---

# 4. Authentication Flow

```text
User Login
    │
    ▼
Validate Email
    │
    ▼
Validate Password
    │
    ▼
Generate JWT
    │
    ▼
Store Session
    │
    ▼
Return Token
```

---

# 5. JWT Structure

## Payload

```json
{
  "id": 1,
  "email": "admin@example.com",
  "role": "Admin"
}
```

---

## JWT Lifetime

```text
Access Token

15 Minutes

Refresh Token

7 Days
```

---

# 6. Session Management

## Database Table

```text
user_sessions
```

---

## Session Data

```json
{
  "userId": 1,
  "sessionToken": "xxxxx",
  "ipAddress": "127.0.0.1",
  "userAgent": "Chrome"
}
```

---

# 7. Password Security

## Hash Algorithm

```text
bcrypt
```

---

## Salt Rounds

```text
12
```

---

## Password Rules

```text
Minimum 8 Characters

Uppercase

Lowercase

Number

Special Character
```

---

# 8. User Status Control

## Status

```text
active

inactive

blocked
```

---

## Login Rules

```text
active
   ✓ Login Allowed

inactive
   ✗ Login Denied

blocked
   ✗ Login Denied
```

---

# 9. Authorization Overview

Authorization xác định người dùng được phép làm gì.

---

## Example

```text
User Logged In

↓

Check Role

↓

Check Permission

↓

Allow / Deny
```

---

# 10. RBAC Architecture

Role-Based Access Control

```text
User
  │
  ▼
Role
  │
  ▼
Permissions
```

---

# 11. Database Structure

```text
users

roles

permissions

role_permissions
```

---

# 12. Default Roles

## Admin

Toàn quyền hệ thống.

---

## Editor

Quản lý nội dung.

---

## Author

Tạo và quản lý nội dung cá nhân.

---

# 13. Role Matrix

| Feature       | Admin | Editor | Author |
| ------------- | ----- | ------ | ------ |
| Dashboard     | ✓     | ✓      | ✓      |
| Users         | ✓     | ✗      | ✗      |
| Roles         | ✓     | ✗      | ✗      |
| Permissions   | ✓     | ✗      | ✗      |
| Categories    | ✓     | ✓      | ✗      |
| Tags          | ✓     | ✓      | ✗      |
| Posts         | ✓     | ✓      | ✓      |
| Comments      | ✓     | ✓      | ✗      |
| Media         | ✓     | ✓      | ✓      |
| Menus         | ✓     | ✓      | ✗      |
| Banners       | ✓     | ✓      | ✗      |
| Settings      | ✓     | ✗      | ✗      |
| Audit Logs    | ✓     | ✗      | ✗      |
| Notifications | ✓     | ✓      | ✓      |

---

# 14. Permission Naming Convention

Format:

```text
module.action
```

---

## Examples

```text
user.create
user.update
user.delete

role.create
role.update
role.delete

post.create
post.update
post.delete
post.publish

comment.approve
comment.reject

setting.update
```

---

# 15. Permission Groups

## User Management

```text
user.view
user.create
user.update
user.delete
```

---

## Role Management

```text
role.view
role.create
role.update
role.delete
```

---

## Category Management

```text
category.view
category.create
category.update
category.delete
```

---

## Tag Management

```text
tag.view
tag.create
tag.update
tag.delete
```

---

## Post Management

```text
post.view
post.create
post.update
post.delete
post.publish
post.archive
```

---

## Comment Management

```text
comment.view
comment.approve
comment.reject
comment.delete
```

---

## Media Management

```text
media.view
media.upload
media.delete
```

---

## Settings Management

```text
setting.view
setting.update
```

---

# 16. Permission Assignment

## Admin

```text
All Permissions
```

---

## Editor

```text
Categories

Tags

Posts

Comments

Media

Notifications
```

---

## Author

```text
Posts

Media

Notifications
```

---

# 17. Middleware Architecture

```text
Request
   │
   ▼
Auth Middleware
   │
   ▼
Permission Middleware
   │
   ▼
Controller
```

---

# 18. Auth Middleware

## Responsibilities

```text
Read JWT

Validate JWT

Load User

Attach User To Request
```

---

## Example

```typescript
authMiddleware()
```

---

# 19. Permission Middleware

## Responsibilities

```text
Check Permission

Allow

Deny
```

---

## Example

```typescript
permissionMiddleware("post.create")
```

---

# 20. Route Protection

## Public Routes

```text
/

/blog

/blog/[slug]

/about

/contact

/login

/forgot-password
```

---

## Protected Routes

```text
/admin
```

---

# 21. CMS Route Protection

```text
/admin/users

Required:
user.view
```

---

```text
/admin/posts

Required:
post.view
```

---

```text
/admin/settings

Required:
setting.view
```

---

# 22. API Protection

## Example

```http
POST /api/posts
```

Required Permission:

```text
post.create
```

---

```http
DELETE /api/posts/{id}
```

Required Permission:

```text
post.delete
```

---

# 23. Next.js Middleware Flow

```text
Request
   │
   ▼
middleware.ts
   │
   ▼
Check Session
   │
   ▼
Check Role
   │
   ▼
Check Permission
```

---

# 24. Permission Guard Component

## Purpose

Ẩn hoặc hiện UI dựa trên quyền.

---

## Example

```tsx
<PermissionGuard permission="post.create">
  <CreateButton />
</PermissionGuard>
```

---

# 25. Role Guard Component

## Example

```tsx
<RoleGuard role="Admin">
  <AdminPanel />
</RoleGuard>
```

---

# 26. Forgot Password Flow

```text
User

↓

Forgot Password

↓

Email Verification

↓

Reset Link

↓

New Password
```

---

# 27. Password Reset Security

## Rules

```text
Single Use Token

Expiration 30 Minutes

Encrypted Token
```

---

# 28. Audit Logging

Mọi hành động đều ghi vào:

```text
audit_logs
```

---

## Logged Actions

```text
LOGIN

LOGOUT

CREATE_USER

UPDATE_USER

DELETE_USER

CREATE_POST

UPDATE_POST

DELETE_POST

UPDATE_SETTING
```

---

# 29. Security Events

## Notify Admin

```text
Failed Login

Blocked User Login

Permission Violation

Password Reset
```

---

# 30. Rate Limiting

## Login API

```text
10 Requests / Minute
```

---

## Password Reset

```text
5 Requests / Hour
```

---

## Admin APIs

```text
1000 Requests / Minute
```

---

# 31. Security Headers

```text
Content-Security-Policy

X-Frame-Options

X-Content-Type-Options

Strict-Transport-Security
```

---

# 32. CSRF Protection

Enabled for:

```text
POST

PUT

PATCH

DELETE
```

---

# 33. XSS Protection

```text
Input Sanitization

Output Escaping

Rich Text Sanitizer
```

---

# 34. SQL Injection Protection

```text
Prisma ORM

Parameterized Queries
```

---

# 35. Multi Session Support

## Policy

```text
Allow Multiple Devices
```

---

## Session Management

```text
View Active Sessions

Logout Specific Session

Logout All Sessions
```

---

# 36. Authentication Testing

## Test Cases

```text
Valid Login

Invalid Login

Expired Token

Blocked User

Inactive User

Permission Check
```

---

# 37. Authorization Testing

## Test Cases

```text
Admin Access

Editor Access

Author Access

Permission Denied
```

---

# 38. Enterprise Extensions

Future Features

```text
2FA

MFA

SSO

LDAP

Active Directory
```

---

# 39. Production Security Checklist

Authentication

✅ JWT

✅ Refresh Token

✅ Session Tracking

✅ Password Hashing

---

Authorization

✅ RBAC

✅ Permissions

✅ Route Guards

---

Protection

✅ CSRF

✅ XSS

✅ SQL Injection

✅ Rate Limiting

---

Monitoring

✅ Audit Logs

✅ Security Alerts

✅ Session Tracking

---

# 40. Final Deliverables

Authentication

✅ Login

✅ Logout

✅ Forgot Password

✅ Reset Password

✅ Session Management

---

Authorization

✅ Roles

✅ Permissions

✅ RBAC

---

Security

✅ Middleware

✅ Route Protection

✅ API Protection

✅ Audit Logging

---

Enterprise Ready

✅ Multi Session

✅ Security Events

✅ Permission Matrix

✅ Future SSO / MFA Support

```
```
