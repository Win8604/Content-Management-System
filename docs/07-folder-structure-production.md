# Folder Structure Production

## CMS Quản Lý Nội Dung

### React + Next.js + Prisma + MySQL

---

# 1. Overview

Cấu trúc thư mục Production được thiết kế theo tiêu chuẩn Enterprise nhằm:

* Dễ mở rộng
* Dễ bảo trì
* Dễ test
* Tách biệt nghiệp vụ
* Hỗ trợ nhiều lập trình viên làm việc cùng lúc

---

# 2. Root Structure

```text
cms-project/

├── .github/
├── docs/
├── prisma/
├── public/
├── scripts/
├── src/
├── tests/
├── docker/
├── logs/

├── .env
├── .env.example

├── .gitignore
├── docker-compose.yml
├── Dockerfile

├── next.config.ts
├── tsconfig.json
├── package.json

└── README.md
```

---

# 3. Documentation Structure

```text
docs/

├── 01-project-overview.md
├── 02-system-architecture.md
├── 03-database-design.md
├── 04-backend-architecture.md
├── 05-frontend-architecture.md
├── 06-api-specification.md
├── 07-folder-structure-production.md
├── 08-authentication-rbac.md
├── 09-devops-deployment.md
├── 10-coding-standards.md
├── 11-testing-strategy.md
├── 12-monitoring-logging.md
├── 13-security-guidelines.md
└── 14-disaster-recovery.md
```

---

# 4. Prisma Structure

```text
prisma/

├── schema.prisma

├── migrations/
│
├── seed/
│   ├── role.seed.ts
│   ├── permission.seed.ts
│   ├── admin.seed.ts
│   └── category.seed.ts
│
└── generated/
```

---

# 5. Public Structure

```text
public/

├── images/
│
├── icons/
│
├── logos/
│
├── uploads/
│
├── sitemap.xml
│
├── robots.txt
│
└── favicon.ico
```

---

# 6. Source Structure

```text
src/

├── app/
├── components/
├── modules/
├── repositories/
├── services/
├── validations/
├── providers/
├── hooks/
├── stores/
├── middleware/
├── constants/
├── types/
├── lib/
├── utils/
├── configs/
└── styles/
```

---

# 7. App Router Structure

```text
src/app/

├── (public)/
│
├── page.tsx
├── about/
├── contact/
├── blog/
├── category/
├── search/
│
├── (auth)/
│
├── login/
├── forgot-password/
├── reset-password/
│
├── (admin)/
│
├── admin/
│
├── api/
│
├── not-found.tsx
├── error.tsx
└── loading.tsx
```

---

# 8. API Structure

```text
src/app/api/

├── auth/
├── users/
├── roles/
├── permissions/
├── categories/
├── tags/
├── posts/
├── comments/
├── media/
├── banners/
├── menus/
├── settings/
├── notifications/
├── audit-logs/
├── dashboard/
└── search/
```

---

# 9. Components Structure

```text
src/components/

├── ui/
├── common/
├── forms/
├── tables/
├── charts/
├── layouts/
├── editors/
├── media/
├── seo/
└── feedback/
```

---

# 10. UI Components

```text
src/components/ui/

├── button.tsx
├── input.tsx
├── textarea.tsx
├── select.tsx
├── dialog.tsx
├── drawer.tsx
├── badge.tsx
├── avatar.tsx
├── card.tsx
├── table.tsx
├── pagination.tsx
└── skeleton.tsx
```

---

# 11. Common Components

```text
src/components/common/

├── Header.tsx
├── Footer.tsx
├── Sidebar.tsx
├── Breadcrumb.tsx
├── SearchBox.tsx
├── Loading.tsx
└── EmptyState.tsx
```

---

# 12. Module Structure

```text
src/modules/

├── auth/
├── users/
├── roles/
├── permissions/
├── categories/
├── tags/
├── posts/
├── comments/
├── media/
├── banners/
├── menus/
├── settings/
├── notifications/
└── audit-logs/
```

---

# 13. Post Module Example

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
│   ├── create-post.dto.ts
│   └── update-post.dto.ts
│
├── types/
│   └── post.type.ts
│
├── components/
│   ├── PostForm.tsx
│   ├── PostTable.tsx
│   └── PostEditor.tsx
│
└── routes/
    └── route.ts
```

---

# 14. Repositories Structure

```text
src/repositories/

├── user.repository.ts
├── role.repository.ts
├── permission.repository.ts
├── category.repository.ts
├── tag.repository.ts
├── post.repository.ts
├── comment.repository.ts
├── media.repository.ts
├── banner.repository.ts
├── menu.repository.ts
├── setting.repository.ts
├── notification.repository.ts
└── audit-log.repository.ts
```

---

# 15. Services Structure

```text
src/services/

├── auth.service.ts
├── user.service.ts
├── role.service.ts
├── permission.service.ts
├── category.service.ts
├── tag.service.ts
├── post.service.ts
├── comment.service.ts
├── media.service.ts
├── banner.service.ts
├── menu.service.ts
├── setting.service.ts
├── notification.service.ts
└── audit-log.service.ts
```

---

# 16. Validation Structure

```text
src/validations/

├── auth.validation.ts
├── user.validation.ts
├── role.validation.ts
├── category.validation.ts
├── tag.validation.ts
├── post.validation.ts
├── comment.validation.ts
├── media.validation.ts
└── setting.validation.ts
```

---

# 17. Store Structure

```text
src/stores/

├── auth.store.ts
├── user.store.ts
├── category.store.ts
├── tag.store.ts
├── post.store.ts
├── notification.store.ts
└── setting.store.ts
```

---

# 18. Hooks Structure

```text
src/hooks/

├── useAuth.ts
├── useUser.ts
├── useCategory.ts
├── useTag.ts
├── usePost.ts
├── useComment.ts
├── useMedia.ts
└── useNotification.ts
```

---

# 19. Providers Structure

```text
src/providers/

├── QueryProvider.tsx
├── ThemeProvider.tsx
├── SessionProvider.tsx
├── AuthProvider.tsx
└── NotificationProvider.tsx
```

---

# 20. Middleware Structure

```text
src/middleware/

├── auth.middleware.ts
├── role.middleware.ts
├── permission.middleware.ts
├── logger.middleware.ts
├── rate-limit.middleware.ts
└── error.middleware.ts
```

---

# 21. Config Structure

```text
src/configs/

├── app.config.ts
├── database.config.ts
├── auth.config.ts
├── redis.config.ts
├── elasticsearch.config.ts
├── cloudinary.config.ts
└── sentry.config.ts
```

---

# 22. Utility Structure

```text
src/utils/

├── slug.util.ts
├── pagination.util.ts
├── response.util.ts
├── password.util.ts
├── token.util.ts
├── upload.util.ts
└── logger.util.ts
```

---

# 23. Library Structure

```text
src/lib/

├── prisma.ts
├── redis.ts
├── elasticsearch.ts
├── cloudinary.ts
├── sentry.ts
└── websocket.ts
```

---

# 24. Types Structure

```text
src/types/

├── api.type.ts
├── auth.type.ts
├── user.type.ts
├── role.type.ts
├── category.type.ts
├── post.type.ts
├── comment.type.ts
└── notification.type.ts
```

---

# 25. Constants Structure

```text
src/constants/

├── roles.ts
├── permissions.ts
├── status.ts
├── routes.ts
└── messages.ts
```

---

# 26. Styles Structure

```text
src/styles/

├── globals.css
├── admin.css
├── public.css
└── editor.css
```

---

# 27. Testing Structure

```text
tests/

├── unit/
│
├── integration/
│
├── e2e/
│
├── fixtures/
│
└── mocks/
```

---

# 28. Docker Structure

```text
docker/

├── nginx/
│
├── mysql/
│
├── redis/
│
└── app/
```

---

# 29. Scripts Structure

```text
scripts/

├── backup-db.ts
├── restore-db.ts
├── create-admin.ts
├── seed.ts
├── cleanup.ts
└── deploy.ts
```

---

# 30. GitHub Actions Structure

```text
.github/

└── workflows/

    ├── ci.yml
    ├── cd.yml
    ├── test.yml
    └── deploy.yml
```

---

# 31. Environment Variables

```text
.env

DATABASE_URL=

NEXTAUTH_SECRET=

NEXTAUTH_URL=

JWT_SECRET=

REDIS_URL=

ELASTICSEARCH_URL=

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=

SENTRY_DSN=
```

---

# 32. Logging Structure

```text
logs/

├── app.log
├── error.log
├── access.log
└── audit.log
```

---

# 33. Build Output

```text
.next/

node_modules/

coverage/
```

---

# 34. Production Architecture Mapping

```text
Frontend
    │
    ▼
Next.js

    │
    ▼
API Routes

    │
    ▼
Services

    │
    ▼
Repositories

    │
    ▼
Prisma

    │
    ▼
MySQL

    │
    ├── Redis
    │
    ├── Elasticsearch
    │
    └── Cloudinary
```

---

# 35. Enterprise Standards

## Naming Convention

Files

```text
post.service.ts
post.repository.ts
post.validation.ts
```

Classes

```typescript
PostService
PostRepository
PostController
```

Methods

```typescript
createPost()
updatePost()
deletePost()
findBySlug()
```

---

# 36. Production Deliverables

Backend

✅ Authentication

✅ Authorization

✅ RBAC

✅ REST API

✅ Prisma ORM

✅ MySQL

✅ Redis

✅ Elasticsearch

---

Frontend

✅ CMS Dashboard

✅ Blog Website

✅ SEO

✅ Multi-language

✅ Dark Mode

---

DevOps

✅ Docker

✅ CI/CD

✅ Nginx

✅ Monitoring

✅ Backup

---

Enterprise

✅ Audit Logs

✅ Notifications

✅ Realtime

✅ Cloud Storage

✅ Horizontal Scaling

---

# 37. Final Structure Summary

```text
cms-project/

docs/
prisma/
public/
src/
tests/
docker/
scripts/
logs/

.github/

README.md
Dockerfile
docker-compose.yml
package.json
tsconfig.json
next.config.ts
```

Cấu trúc này đủ để triển khai CMS từ giai đoạn phát triển đến môi trường Production với khả năng mở rộng lên hàng triệu bản ghi và nhiều nhóm phát triển cùng làm việc.
