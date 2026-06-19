# Frontend Architecture Document

## CMS Quản Lý Nội Dung

### React + Next.js + TypeScript + TailwindCSS

---

# 1. Overview

Frontend được xây dựng bằng:

* React 19
* Next.js 15 App Router
* TypeScript
* TailwindCSS
* Shadcn UI
* Zustand
* TanStack Query

Mục tiêu:

* Hiệu năng cao
* SEO tốt
* Responsive
* Dễ mở rộng
* Hỗ trợ Enterprise Scale

---

# 2. Frontend Architecture

```text
Browser
   │
   ▼
Next.js App Router
   │
   ▼
Pages
   │
   ▼
Layouts
   │
   ▼
Components
   │
   ▼
Hooks
   │
   ▼
Services
   │
   ▼
REST API
```

---

# 3. Application Structure

Frontend được chia thành 2 hệ thống:

```text
Frontend Website

CMS Admin Panel
```

---

# 4. Folder Structure

```text
src/

├── app/
│
├── components/
│
├── features/
│
├── hooks/
│
├── layouts/
│
├── services/
│
├── stores/
│
├── providers/
│
├── types/
│
├── constants/
│
├── lib/
│
├── utils/
│
├── styles/
│
└── middleware.ts
```

---

# 5. App Router Structure

```text
app/

├── (public)/
│
├── page.tsx
├── blog/
├── category/
├── search/
├── contact/
├── about/
│
├── (admin)/
│
├── admin/
│
├── login/
│
└── not-found.tsx
```

---

# 6. Public Website Architecture

## Main Pages

```text
/

/blog

/blog/[slug]

/category/[slug]

/search

/contact

/about
```

---

# 7. CMS Architecture

## CMS Routes

```text
/admin

/admin/posts

/admin/posts/create

/admin/posts/edit/[id]

/admin/categories

/admin/tags

/admin/comments

/admin/media

/admin/users

/admin/banners

/admin/menus

/admin/settings

/admin/notifications

/admin/audit-logs
```

---

# 8. Layout Architecture

## Public Layout

```text
PublicLayout

├── Header
├── Navigation
├── Main
├── Footer
```

---

## Admin Layout

```text
AdminLayout

├── Sidebar
├── Header
├── Content
├── Footer
```

---

# 9. Component Architecture

## Atomic Design

```text
Atoms
 ↓
Molecules
 ↓
Organisms
 ↓
Templates
 ↓
Pages
```

---

# 10. UI Components

## Atoms

```text
Button

Input

Textarea

Checkbox

Switch

Badge

Avatar

Spinner
```

---

## Molecules

```text
SearchBox

FormField

Pagination

Breadcrumb

DropdownMenu
```

---

## Organisms

```text
Header

Sidebar

DataTable

Editor

MediaPicker

BannerSlider

CommentSection
```

---

# 11. CMS Components

```text
AdminLayout

Sidebar

Header

RoleGuard

PermissionGuard

DataTable

PostEditor

MediaLibrary

NotificationCenter
```

---

# 12. Public Components

```text
Navbar

Footer

HeroSection

PostCard

CategoryCard

SearchBar

RelatedPosts

CommentBox
```

---

# 13. State Management

## Zustand

Client State

```typescript
authStore

userStore

postStore

categoryStore

notificationStore

settingStore
```

---

# 14. Server State

## TanStack Query

```typescript
usePosts()

useCategories()

useTags()

useUsers()
```

---

Benefits:

* Caching
* Refetching
* Pagination
* Optimistic Update

---

# 15. Data Fetching Strategy

## Server Components

Sử dụng cho:

```text
Homepage

Blog Listing

Post Detail

Category Page
```

---

## Client Components

Sử dụng cho:

```text
Forms

Dashboard

DataTable

Modal

Interactive UI
```

---

# 16. API Layer

```text
services/

├── auth.service.ts

├── user.service.ts

├── category.service.ts

├── tag.service.ts

├── post.service.ts

├── comment.service.ts

├── media.service.ts

└── setting.service.ts
```

---

# 17. Authentication Flow

```text
Login Page
      │
      ▼
Auth API
      │
      ▼
JWT / Session
      │
      ▼
Store User
      │
      ▼
Protected Route
```

---

# 18. Authorization Flow

```text
User
   │
   ▼
Role
   │
   ▼
Permission
   │
   ▼
Access Control
```

---

# 19. Protected Route Architecture

```text
Middleware

↓

Check Session

↓

Check Permission

↓

Allow / Deny
```

---

# 20. Form Architecture

## React Hook Form

```typescript
CreatePostForm

UpdatePostForm

CreateUserForm
```

---

## Validation

```text
Zod
```

---

# 21. CMS Dashboard Architecture

## Widgets

```text
Total Posts

Total Categories

Total Users

Total Comments

Latest Posts

Latest Activities
```

---

# 22. Post Management UI

## Features

```text
Create Post

Edit Post

Delete Post

Publish Post

Draft Post

Preview Post
```

---

# 23. Rich Text Editor

## Features

```text
Bold

Italic

Underline

Heading

Table

Image

Video

Code Block

Quote
```

---

## Recommended

```text
Tiptap
```

---

# 24. Media Library

## Features

```text
Upload

Preview

Search

Delete

Folder Management
```

---

# 25. Search Architecture

## Search Input

```text
Keyword
```

↓

API

↓

Elasticsearch

↓

Results

---

# 26. SEO Architecture

## Metadata

```typescript
title

description

keywords
```

---

## OpenGraph

```typescript
og:title

og:description

og:image
```

---

## Sitemap

```text
/sitemap.xml
```

---

## Robots

```text
/robots.txt
```

---

# 27. Internationalization

## Languages

```text
Vietnamese

English

Japanese

Korean

Chinese
```

---

## Structure

```text
/locales

├── vi

├── en

├── ja

├── ko

└── zh
```

---

# 28. Theme Architecture

## Modes

```text
Light

Dark
```

---

## Provider

```typescript
ThemeProvider
```

---

# 29. Notification Architecture

## Notification Center

```text
Unread Count

Read Notification

Real-time Update
```

---

# 30. Realtime Features

## WebSocket

```text
Notifications

Comments

Dashboard Activity
```

---

# 31. Error Handling

## Global Error Page

```text
/error
```

---

## Not Found

```text
/404
```

---

# 32. Loading Architecture

## Skeleton UI

```text
Post Skeleton

Card Skeleton

Table Skeleton
```

---

# 33. Performance Optimization

## Techniques

```text
Lazy Loading

Code Splitting

Image Optimization

Caching

SSR

SSG

ISR
```

---

# 34. Accessibility

## WCAG

```text
Keyboard Navigation

ARIA Labels

Screen Reader Support
```

---

# 35. Responsive Design

## Breakpoints

```text
Mobile

Tablet

Desktop

Wide Screen
```

---

# 36. Frontend Testing

## Unit Test

```text
Jest
```

---

## Component Test

```text
React Testing Library
```

---

## E2E

```text
Playwright
```

---

# 37. Frontend Security

## Protection

```text
XSS Prevention

Input Sanitization

CSRF Protection

Secure Cookies
```

---

# 38. Build Architecture

```text
Source Code
     │
     ▼
Next Build
     │
     ▼
Production Bundle
```

---

# 39. Deployment Architecture

```text
Vercel
   │
   ▼
CDN
   │
   ▼
Users
```

---

# 40. Frontend Deliverables

## Public Website

✅ Homepage

✅ Blog

✅ Post Detail

✅ Search

✅ SEO

✅ Responsive

---

## CMS

✅ Dashboard

✅ Posts

✅ Categories

✅ Tags

✅ Users

✅ Media

✅ Notifications

---

## Enterprise

✅ Multi-language

✅ Theme System

✅ Realtime Notifications

✅ Elasticsearch Search

---

## Production

✅ SSR

✅ SSG

✅ ISR

✅ Performance Optimized

✅ Accessibility Ready

✅ SEO Optimized

✅ Enterprise Ready

```
```
