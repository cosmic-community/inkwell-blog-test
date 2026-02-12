# Inkwell Blog

![Inkwell Blog](https://imgix.cosmicjs.com/1cbdb3f0-07dc-11f1-af92-5195b16e2c37-photo-1677442136019-21780ecad995-1770877737558.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, editorial-style blog platform built with Next.js 16, Tailwind CSS, and Cosmic. Inkwell delivers a polished reading experience with dynamic content management for posts, authors, and categories.

## Features

- 📝 **Blog Posts** — Rich markdown content with featured images and metadata
- 🏷️ **Category Browsing** — Filter articles by topic with dedicated category pages
- ✍️ **Author Pages** — Writer profiles with bios, photos, and article archives
- 📱 **Fully Responsive** — Optimized for every screen size
- ⚡ **Server-Side Rendering** — Fast page loads with Next.js 16 App Router
- 🔍 **SEO Ready** — Dynamic metadata and Open Graph tags on every page
- 🎨 **Modern Design** — Clean editorial aesthetic with Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=698d72d060fb4457137067e2&clone_repository=698d741c60fb445713706808)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a blog with posts, authors, and categories"

### Code Generation Prompt

> "Based on the content model I created for 'Create a content model for a blog with posts, authors, and categories', now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [Cosmic](https://www.cosmicjs.com) — Headless CMS for content management ([docs](https://www.cosmicjs.com/docs))
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) — Type-safe JavaScript
- [react-markdown](https://github.com/remarkjs/react-markdown) — Markdown rendering

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) runtime installed
- A [Cosmic](https://www.cosmicjs.com) account with a bucket containing Posts, Authors, and Categories

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd inkwell-blog

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Cosmic credentials

# Run the development server
bun dev
```

### Environment Variables

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

### Fetching all posts with connected authors and categories

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a single post by slug

```typescript
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post-slug' })
  .props(['id', 'title', 'slug', 'metadata', 'created_at'])
  .depth(1)
```

### Fetching posts by category

```typescript
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts', 'metadata.category': categoryId })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with three Cosmic object types:

| Object Type | Fields | Description |
|-------------|--------|-------------|
| **Posts** | content (markdown), featured_image, author, category | Blog articles with rich content |
| **Authors** | name, bio, photo, social_link | Writer profiles |
| **Categories** | name, description | Content organization |

Posts use object metafields to connect to Authors and Categories. The `depth(1)` parameter fetches nested data in a single query.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Add your environment variables in the Vercel dashboard
4. Deploy

### Netlify

1. Push your code to GitHub
2. Connect the repository on [Netlify](https://netlify.com)
3. Set build command to `bun run build`
4. Add environment variables in the Netlify dashboard
5. Deploy

<!-- README_END -->