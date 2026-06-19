# Coding Standards

## CMS Quản Lý Nội Dung

### React + Next.js + TypeScript + Prisma + MySQL

---

# 1. Overview

Tài liệu này định nghĩa các tiêu chuẩn coding bắt buộc áp dụng cho toàn bộ dự án CMS.

Mục tiêu:

* Code nhất quán
* Dễ đọc
* Dễ bảo trì
* Dễ mở rộng
* Hỗ trợ nhiều lập trình viên cùng phát triển

---

# 2. General Principles

## SOLID

Bắt buộc áp dụng:

```text
S - Single Responsibility Principle

O - Open Closed Principle

L - Liskov Substitution Principle

I - Interface Segregation Principle

D - Dependency Inversion Principle
```

---

## DRY

```text
Don't Repeat Yourself
```

Không lặp lại logic.

---

## KISS

```text
Keep It Simple Stupid
```

Ưu tiên giải pháp đơn giản.

---

## YAGNI

```text
You Aren't Gonna Need It
```

Không code tính năng chưa sử dụng.

---

# 3. Naming Convention

## Variables

### Good

```typescript
const userName = "";
const totalPosts = 0;
const isPublished = true;
```

### Bad

```typescript
const x = "";
const data = {};
const temp = 0;
```

---

## Constants

```typescript
const MAX_UPLOAD_SIZE = 5242880;
const DEFAULT_PAGE_SIZE = 20;
```

---

## Boolean Variables

```typescript
isActive

isPublished

hasPermission

canDelete

shouldUpdate
```

---

# 4. Function Naming

## Format

```typescript
verb + noun
```

### Examples

```typescript
createUser()

updateUser()

deleteUser()

findUserByEmail()

getPostBySlug()

validateToken()
```

---

# 5. File Naming

## Format

```text
kebab-case
```

### Examples

```text
post.service.ts

post.repository.ts

post.validation.ts

user.controller.ts
```

---

# 6. Folder Naming

```text
lowercase
```

### Examples

```text
components

services

repositories

validations
```

---

# 7. Class Naming

## Format

```typescript
PascalCase
```

### Examples

```typescript
UserService

PostRepository

CategoryController
```

---

# 8. Interface Naming

## Format

```typescript
PascalCase
```

### Examples

```typescript
User

Post

ApiResponse
```

---

## Avoid

```typescript
IUser

IPost
```

---

# 9. Type Naming

```typescript
UserType

PostType

RoleType
```

---

# 10. Enum Naming

```typescript
UserStatus

PostStatus

RoleType
```

---

# 11. Database Naming Standards

## Tables

```sql
users

posts

categories

tags

comments
```

---

## Columns

```sql
user_id

category_id

created_at

updated_at
```

---

## Foreign Keys

```sql
user_id

role_id

category_id
```

---

# 12. API Naming Standards

## Resources

```http
/users

/posts

/categories
```

---

## Avoid

```http
/getUsers

/createPost
```

---

# 13. HTTP Methods

```http
GET

POST

PUT

PATCH

DELETE
```

---

## Examples

```http
GET /posts

GET /posts/1

POST /posts

PUT /posts/1

DELETE /posts/1
```

---

# 14. Response Structure

## Success

```json
{
  "success": true,
  "message": "Success",
  "data": {}
}
```

---

## Error

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": []
}
```

---

# 15. TypeScript Standards

## Always Use Types

### Good

```typescript
const userName: string = "";
```

---

### Bad

```typescript
const userName: any = "";
```

---

# 16. Avoid Any

## Bad

```typescript
const data: any = {};
```

---

## Good

```typescript
const data: User = {};
```

---

# 17. Function Return Types

Always declare return types.

### Good

```typescript
function getUser(): User {
}
```

---

### Bad

```typescript
function getUser() {
}
```

---

# 18. Async Function Standards

### Good

```typescript
async function createUser(): Promise<User> {
}
```

---

# 19. Error Handling

## Use Try Catch

```typescript
try {

} catch (error) {

}
```

---

## Never Ignore Errors

### Bad

```typescript
catch (e) {}
```

---

# 20. Service Layer Rules

## Allowed

```typescript
Business Logic
```

---

## Not Allowed

```typescript
HTTP Logic

UI Logic
```

---

# 21. Controller Rules

Controller chỉ:

```text
Receive Request

Validate

Call Service

Return Response
```

---

# 22. Repository Rules

Repository chỉ:

```text
Database Queries
```

---

Không chứa:

```text
Business Logic
```

---

# 23. Validation Rules

Sử dụng:

```text
Zod
```

---

Ví dụ:

```typescript
CreateUserSchema

CreatePostSchema
```

---

# 24. React Component Standards

## Component Name

```typescript
UserCard

PostTable

CategoryForm
```

---

# 25. Component Structure

```typescript
imports

types

hooks

functions

return
```

---

# 26. React Hooks Rules

### Good

```typescript
useAuth()

usePosts()

useCategories()
```

---

### Bad

```typescript
getPostsHook()
```

---

# 27. State Management Rules

## Zustand

Store chỉ chứa:

```text
Client State
```

---

Không chứa:

```text
API Calls
```

---

# 28. API Service Rules

### Good

```typescript
post.service.ts
```

Chứa:

```typescript
fetchPosts()

createPost()
```

---

# 29. CSS Standards

## Tailwind First

Ưu tiên:

```text
TailwindCSS
```

---

Tránh:

```text
Inline Styles
```

---

# 30. Import Standards

## Order

```typescript
Libraries

Components

Hooks

Services

Types

Styles
```

---

# 31. Environment Variables

## Naming

```env
DATABASE_URL

JWT_SECRET

REDIS_URL
```

---

## Never

```text
Hardcode Secrets
```

---

# 32. Logging Standards

## Use Logger

```typescript
logger.info()

logger.warn()

logger.error()
```

---

## Avoid

```typescript
console.log()
```

---

# 33. Comment Standards

## Good

```typescript
/**
 * Create new user
 */
```

---

## Avoid

```typescript
// random comment
```

---

# 34. Git Commit Standards

## Format

```text
type(scope): message
```

---

## Examples

```text
feat(auth): add login api

fix(post): resolve slug issue

refactor(user): optimize query

docs(api): update swagger
```

---

# 35. Commit Types

```text
feat

fix

refactor

test

docs

style

chore
```

---

# 36. Branch Naming

## Feature

```text
feature/post-management
```

---

## Bugfix

```text
bugfix/login-error
```

---

## Hotfix

```text
hotfix/security-patch
```

---

# 37. Pull Request Standards

PR phải:

```text
Pass Tests

Pass Build

Reviewed

Approved
```

---

# 38. Code Review Checklist

```text
Code Readability

Naming

Performance

Security

Tests

Documentation
```

---

# 39. Security Coding Rules

Không được:

```text
Hardcode Passwords

Hardcode API Keys

Trust User Input
```

---

Luôn:

```text
Validate Input

Sanitize Data

Use Parameterized Queries
```

---

# 40. Prisma Standards

## Good

```typescript
await prisma.user.findMany()
```

---

## Avoid

```typescript
Raw SQL
```

---

# 41. Pagination Standards

```typescript
?page=1&limit=20
```

---

Default:

```typescript
20
```

---

Maximum:

```typescript
100
```

---

# 42. Date Standards

Sử dụng:

```text
UTC
```

---

Format:

```typescript
ISO8601
```

---

# 43. Testing Standards

Coverage tối thiểu:

```text
Unit Test

80%
```

---

```text
Integration Test

70%
```

---

```text
E2E

Critical Flows
```

---

# 44. Documentation Standards

Mọi module phải có:

```text
README

API Docs

Examples
```

---

# 45. Performance Rules

Tránh:

```text
N+1 Query

Duplicate Requests

Unnecessary Re-render
```

---

Áp dụng:

```text
Caching

Pagination

Lazy Loading
```

---

# 46. Accessibility Standards

Bắt buộc:

```text
ARIA Labels

Keyboard Navigation

Color Contrast
```

---

# 47. Production Rules

Build phải:

```text
Pass Lint

Pass Tests

Pass Security Scan
```

---

# 48. Enterprise Standards

Bắt buộc:

```text
Audit Logs

Monitoring

RBAC

Backup
```

---

# 49. Quality Gates

Không merge nếu:

```text
Lint Failed

Build Failed

Test Failed

Security Failed
```

---

# 50. Final Coding Standards Checklist

Code Quality

✅ SOLID

✅ DRY

✅ KISS

---

Naming

✅ Variables

✅ Functions

✅ Classes

✅ Files

---

Architecture

✅ Controller

✅ Service

✅ Repository

---

Frontend

✅ React

✅ TypeScript

✅ Zustand

---

Backend

✅ Prisma

✅ MySQL

✅ Validation

---

DevOps

✅ Docker

✅ CI/CD

✅ Monitoring

---

Security

✅ JWT

✅ RBAC

✅ Input Validation

---

Production Ready

✅ Test Coverage

✅ Documentation

✅ Performance

✅ Maintainability

```
```
