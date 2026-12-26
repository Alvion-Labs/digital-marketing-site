Spiderman# Alvion Digital Marketing - Full-Stack CMS Platform

## Project Overview

A production-grade **digital marketing agency website** built with Next.js 16, featuring a full headless CMS backend, block-based content editor, centralized media management system, and comprehensive security hardening. The platform serves as the company's primary online presence, lead generation engine, and content management hub.

---

## 🏗️ Architecture & Tech Stack

| Layer | Technology | Details |
|-------|-----------|---------|
| **Framework** | Next.js 16 (App Router) | Latest version with breaking changes, leveraging server components, API routes, and static generation |
| **Language** | TypeScript | Full type safety across entire codebase |
| **Styling** | Tailwind CSS v4 | Custom `@theme` directive with brand colors, custom utility classes (gradient-text, glass, gradient-bg) |
| **Database** | MongoDB + Mongoose | Collections: blogs, media, leads, blog-suggestions, privacy-policy |
| **Authentication** | Custom HMAC SHA-256 | Signed admin session tokens replacing plain cookie trust |
| **Email** | Nodemailer | Transactional emails for lead notifications |
| **Security** | Multiple Layers | CSP headers, rate limiting, reCAPTCHA v2, CORS, input sanitization, file validation |
| **Analytics** | Google Analytics, Vercel Analytics, AdSense | Multi-platform tracking |
| **SEO** | Full Implementation | Open Graph, Twitter Cards, JSON-LD structured data, sitemap generation, robots.txt |

---

## 🎯 Key Features & Components

### 1. Public-Facing Website
- **Landing Page**: Hero section with animated typing headline, gradient blobs, stats grid; Services section (Social Media, Paid Advertising, SEO, Web Development); About section; Blog preview; Contact form with reCAPTCHA
- **Blog System**: Dynamic blog listing and single-post pages with category filtering, gradient accents, reading time estimation
- **Services Page**: Detailed service offerings
- **Pricing Page**: Pricing tiers and plans
- **SEO Preview Tool**: `/tools/seo-preview` - Utility for previewing SEO metadata
- **Floating Action Stack**: WhatsApp integration, scroll-to-top controls, dynamic action buttons

### 2. Admin CMS Dashboard (`/admin/*`)
- **Dashboard**: Overview metrics and quick actions
- **Analytics**: Data visualization with Recharts
- **Leads Management**: CRUD operations on captured leads with table UI
- **Blog Management**: Full CRUD with block editor
- **Blog Suggestions**: User-submitted content ideas with moderation
- **Media Library**: Centralized media management with grid/list views, search, pagination
- **Privacy Policy**: Editable privacy policy content
- **Admin Authentication**: Login page with signed session tokens

### 3. Block-Based Content Editor
Custom-built structured content editor replacing free-form HTML/TipTap editors:
- **7 Block Types**: Paragraph, Heading (H1-H3), Image, Quote (3 styles), CTA (3 button styles), List (bullet/numbered), Divider (3 styles)
- **Drag-and-Drop Reordering**: Intuitive content arrangement
- **Live Preview Panel**: Real-time rendering while editing
- **Quick-Add Toolbar**: One-click block insertion
- **Block Controls**: Move up/down, delete, add below
- **Auto-Generated HTML**: Blocks convert to semantic HTML on save
- **Backward Compatible**: Legacy HTML-based blogs still render
- **Files**: `lib/blocks.ts` (~100 lines), `components/admin/BlockEditors.tsx` (~400 lines), `components/admin/BlockContentEditor.tsx` (~300 lines), `lib/blockRenderer.ts` (~150 lines)

### 4. Centralized Media Management System
Full-featured media library accessible across the entire platform:
- **MongoDB Schema**: Filename, originalName, mimeType, size, dimensions, publicUrl, usage tracking (embedded), uploadedBy, uploadedAt, tags, soft-delete
- **REST API**: GET (list/search/paginate), POST (upload with metadata), DELETE (hard/soft)
- **Storage**: Files on disk at `public/blogs/Media/` with unique timestamp-hex filenames
- **Media Page** (`/admin/media`): Grid/list views, search, pagination (24/page), metadata display, usage badges, copy URL, delete with confirmation
- **Blog Editor Integration**: Two-tab modal (Upload New + From Gallery) for thumbnail selection
- **Service Layer** (`lib/media.ts`): 7 core functions (uploadMedia, getAllMedia, getMediaByFilename, deleteMedia, trackMediaUsage, removeMediaUsage, searchMedia)

### 5. Security Hardening
Comprehensive security implementation across all layers:
- **Edge Security**: Migrated to Next.js 16 proxy convention (`proxy.ts`) with CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, HSTS
- **Admin Authentication**: HMAC SHA-256 signed session tokens with verification helpers (`createAdminSessionToken`, `verifyAdminSessionToken`)
- **Rate Limiting**: IP-based rate limiting for lead submissions (5 req/hr) and blog suggestions
- **reCAPTCHA v2**: Google reCAPTCHA checkbox on contact forms and blog suggestion forms with server-side verification
- **CORS Policy**: Explicit allowlist for public endpoints with OPTIONS preflight handling
- **File Upload Security**: MIME type allowlist, size limits, filename sanitization (path traversal prevention)
- **Input Validation**: Search query sanitization, pagination parameter validation
- **HTML Sanitization**: Strict CSS property/value allowlist, URL scheme restrictions via `sanitize-html`
- **Dependencies**: Updated to latest safe versions (Next.js 16.2.6, sanitize-html, @vercel/blob)

### 6. Data Models (MongoDB Collections)
- **Blogs** (`lib/models/Blog.ts`): slug, title, excerpt, category, publishedAt, readTime, author, accent colors, summary, tldr, thumbnail, contentHTML, contentBlocks (JSON), sections, takeaways, conclusion, faqs, suggestionIds, tableOfContents, metaTitle, metaDescription, canonical, isDraft, timestamps
- **Media** (`lib/models/Media.ts`): filename (unique), originalName, mimeType, size, dimensions, publicUrl, storagePath, usedBy (embedded array), uploadedBy, uploadedAt, description, tags, isDeleted (indexed)
- **Leads** (`lib/models/Lead.ts`): Contact form submissions
- **BlogSuggestion** (`lib/models/BlogSuggestion.ts`): User content suggestions
- **PrivacyPolicy** (`lib/models/PrivacyPolicy.ts`): Editable policy content

---

## 🧰 Key Technical Achievements

### Architecture & Design
- **App Router**: Fully leveraged Next.js 16 App Router with server/client component separation, API route handlers, and layout nesting
- **Type Safety**: 100% TypeScript coverage with inferred schema types, strict interfaces, and clean build
- **Modular Service Layer**: Centralized business logic in `lib/` directory (media.ts, admin.ts, blog.ts, blocks.ts, html.ts, etc.)
- **Component Architecture**: Organized into `components/global/` (shared), `components/pages/[section]/` (page-specific), `components/admin/` (CMS)

### Performance & Optimization
- **Static Generation**: Blog pages and sitemap generated at build time
- **CSS Animations**: Moved from JS to CSS `@keyframes` to reduce main-thread work
- **Pagination**: 24 items/page for media library, configurable limits
- **Database Indexes**: Optimized queries with indexes on uploadedAt, isDeleted, filename

### Developer Experience
- **Documentation**: 6 comprehensive guides (BLOCK_EDITOR_GUIDE.md, BLOG_GUIDE.md, MEDIA_SYSTEM.md, MEDIA_QUICK_REFERENCE.md, README_MEDIA_SYSTEM.md, SECURITY_README.md)
- **TypeScript Interfaces**: Well-defined types for BlogPost, BlogSection, MediaFile, MediaItem, Block types, UploadOptions, UsageRecord
- **Environment Configuration**: MONGODB_URI, RECAPTCHA keys, email SMTP settings, admin credentials

---

## 📊 Project Stats

| Metric | Value |
|--------|-------|
| **Framework** | Next.js 16.2.6 |
| **Pages/Routes** | 20+ (public + admin + API) |
| **Components** | 30+ React components |
| **Database Collections** | 5 (blogs, media, leads, blog-suggestions, privacy-policy) |
| **Block Editor Types** | 7 (Paragraph, Heading, Image, Quote, CTA, List, Divider) |
| **Media System Functions** | 7 core service functions |
| **Security Layers** | 10+ (CSP, rate limiting, reCAPTCHA, CORS, HMAC auth, input validation, file validation, HTML sanitization, etc.) |
| **Dependencies** | ~25 production packages |
| **Build Status** | ✅ Clean TypeScript, ✅ Production build passing |
| **Vulnerabilities** | 0 critical, 0 high, 2 moderate (transitive) |

---

## 🚀 Key Deliverables

1. **Production-ready digital marketing website** with modern Next.js architecture
2. **Full headless CMS** with blog management, media library, and lead tracking
3. **Custom block-based content editor** replacing traditional rich-text editors
4. **Centralized media management system** with search, pagination, and usage tracking
5. **Enterprise-grade security** with multiple hardening layers
6. **SEO-optimized** with complete metadata, structured data, and sitemap generation
7. **Lead generation engine** with rate limiting and bot protection (reCAPTCHA)
8. **Comprehensive documentation** covering architecture, setup, and usage

---

## 🛠️ Skills Demonstrated

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Responsive Design, CSS Animations
- **Backend**: Next.js API Routes, MongoDB, Mongoose, REST API Design, Server Components
- **Security**: CSP, HMAC Authentication, Rate Limiting, reCAPTCHA, CORS, Input Validation, XSS Prevention
- **CMS Architecture**: Block-based editors, media management, CRUD operations
- **DevOps**: Environment configuration, build optimization, production deployment readiness
- **Documentation**: Technical writing, architecture diagrams, user guides, API documentation
- **Tools**: Git, npm, ESLint, Vercel, Google Analytics, Google AdSense