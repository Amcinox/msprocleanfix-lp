export const mockArticles = [
    {
        id: "article_001",
        title: "Getting Started with Next.js 15: A Complete Guide",
        slug: "getting-started-nextjs-15",
        content: `# Getting Started with Next.js 15: A Complete Guide

Next.js 15 brings exciting new features and improvements that make building React applications even more powerful and developer-friendly. In this comprehensive guide, we'll explore everything you need to know to get started with Next.js 15.

## What's New in Next.js 15

Next.js 15 introduces several groundbreaking features:

### 1. React Server Components by Default
React Server Components are now the default for all components in the app directory, providing better performance and reduced bundle sizes.

### 2. Improved Static Site Generation
Enhanced SSG with better incremental static regeneration and more flexible caching strategies.

### 3. Enhanced Developer Experience
Better error messages, improved hot reloading, and faster build times.

## Installation and Setup

To get started with Next.js 15, you can use the following command:

\`\`\`bash
npx create-next-app@latest my-app --typescript --tailwind --eslint
\`\`\`

This will create a new Next.js project with TypeScript, Tailwind CSS, and ESLint configured out of the box.

## Project Structure

Next.js 15 uses the app directory structure:

\`\`\`
my-app/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
├── lib/
└── public/
\`\`\`

## Building Your First Component

Here's a simple example of a React Server Component:

\`\`\`tsx
export default function Welcome() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Welcome to Next.js 15!</h1>
      <p className="mt-4 text-lg">
        Start building amazing applications with the latest features.
      </p>
    </div>
  )
}
\`\`\`

## Conclusion

Next.js 15 represents a significant step forward in React development, offering improved performance, better developer experience, and powerful new features that make building modern web applications a joy.`,
        excerpt: "Learn how to build modern web applications with Next.js 15. This comprehensive guide covers everything from setup to deployment with practical examples.",
        coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop&crop=center",
        status: "published",
        publishedAt: "2024-01-15T10:00:00Z",
        scheduledAt: null,
        websiteId: "website_001",
        categoryId: "cat_001",
        authorId: "author_001",
        tags: JSON.stringify(["next.js", "react", "web development", "tutorial", "javascript"]),
        seoId: "seo_001",
        articleType: "tutorial",
        customData: null,
        createdAt: "2024-01-15T09:00:00Z",
        updatedAt: "2024-01-15T10:00:00Z"
    },
    {
        id: "article_002",
        title: "React Server Components: The Future of React Development",
        slug: "react-server-components-explained",
        content: `# React Server Components: The Future of React Development

React Server Components represent a paradigm shift in how we think about React applications. They blur the line between server and client, offering unprecedented performance benefits while maintaining the developer experience we love.

## Understanding Server Components

Server Components run on the server and render to a special format that can be streamed to the client. This means:

- **Zero JavaScript bundle impact** - Server Components don't add to your client bundle
- **Direct database access** - Fetch data directly without API routes
- **Automatic code splitting** - Only client components are bundled

## Server vs Client Components

### Server Components (Default)
- Run on the server
- Can access databases directly
- Cannot use browser APIs
- Cannot use state or effects

\`\`\`tsx
// This is a Server Component by default
export default async function BlogPost({ id }: { id: string }) {
  const post = await db.post.findUnique({ where: { id } })
  
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  )
}
\`\`\`

### Client Components
- Run in the browser
- Can use state, effects, and browser APIs
- Must be marked with 'use client'

\`\`\`tsx
'use client'

import { useState } from 'react'

export default function LikeButton() {
  const [likes, setLikes] = useState(0)
  
  return (
    <button onClick={() => setLikes(likes + 1)}>
      Likes: {likes}
    </button>
  )
}
\`\`\`

## Best Practices

1. **Start with Server Components** - Use Server Components by default and opt into Client Components when needed
2. **Compose thoughtfully** - Server Components can render Client Components, but not vice versa
3. **Move Client Components down** - Keep the client boundary as low as possible in your component tree

## Performance Benefits

Server Components offer significant performance improvements:

- **Faster initial page loads** - Less JavaScript to download and parse
- **Better SEO** - Content is server-rendered by default
- **Reduced hydration time** - Less work for the client

## Conclusion

React Server Components are not just a new feature - they're a new way of thinking about React applications that prioritizes performance without sacrificing developer experience.`,
        excerpt: "Dive deep into React Server Components and understand how they revolutionize web development with better performance and user experience.",
        coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop&crop=center",
        status: "published",
        publishedAt: "2024-01-20T14:30:00Z",
        scheduledAt: null,
        websiteId: "website_001",
        categoryId: "cat_003",
        authorId: "author_002",
        tags: JSON.stringify(["react", "server components", "performance", "next.js"]),
        seoId: "seo_002",
        articleType: "deep-dive",
        customData: null,
        createdAt: "2024-01-20T13:00:00Z",
        updatedAt: "2024-01-20T14:30:00Z"
    },
    {
        id: "article_003",
        title: "TypeScript Best Practices for Large-Scale Projects",
        slug: "typescript-best-practices-large-projects",
        content: `# TypeScript Best Practices for Large-Scale Projects

As TypeScript projects grow in size and complexity, maintaining code quality and developer productivity becomes increasingly challenging. This guide covers essential practices for scaling TypeScript applications.

## Project Structure

### Organizing Types and Interfaces

\`\`\`
src/
├── types/
│   ├── api/
│   ├── common/
│   └── domain/
├── utils/
├── components/
└── features/
\`\`\`

### Barrel Exports

Create index files to simplify imports:

\`\`\`typescript
// types/index.ts
export * from './api'
export * from './common'
export * from './domain'
\`\`\`

## Type Safety Patterns

### Strict Configuration

Always use strict TypeScript configuration:

\`\`\`json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
\`\`\`

### Utility Types

Leverage TypeScript's built-in utility types:

\`\`\`typescript
interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'user'
}

// Partial for updates
type UserUpdate = Partial<Pick<User, 'name' | 'email'>>

// Omit for creation
type CreateUser = Omit<User, 'id'>

// Record for mappings
type UserRoles = Record<User['role'], string[]>
\`\`\`

## Advanced Patterns

### Generic Constraints

\`\`\`typescript
interface Entity {
  id: string
  createdAt: Date
}

function createRepository<T extends Entity>() {
  return {
    findById: (id: string): Promise<T | null> => {
      // Implementation
    },
    create: (data: Omit<T, 'id' | 'createdAt'>): Promise<T> => {
      // Implementation
    }
  }
}
\`\`\`

### Conditional Types

\`\`\`typescript
type ApiResponse<T> = T extends string
  ? { message: T }
  : { data: T }

type StringResponse = ApiResponse<string> // { message: string }
type DataResponse = ApiResponse<User[]>   // { data: User[] }
\`\`\`

## Error Handling

### Result Type Pattern

\`\`\`typescript
type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E }

async function fetchUser(id: string): Promise<Result<User>> {
  try {
    const user = await api.getUser(id)
    return { success: true, data: user }
  } catch (error) {
    return { success: false, error: error as Error }
  }
}
\`\`\`

## Testing with TypeScript

### Type-Safe Mocks

\`\`\`typescript
const mockUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  role: 'user'
}

// Ensure mock implements interface
const createMockUser = (overrides: Partial<User> = {}): User => ({
  ...mockUser,
  ...overrides
})
\`\`\`

## Performance Considerations

### Tree Shaking

Structure your exports for optimal tree shaking:

\`\`\`typescript
// Good - specific exports
export { UserService } from './UserService'
export { PaymentService } from './PaymentService'

// Avoid - barrel exports for large modules
export * from './services'
\`\`\`

### Type-Only Imports

Use type-only imports when possible:

\`\`\`typescript
import type { User } from './types'
import { UserService } from './services'
\`\`\`

## Conclusion

Following these practices will help you build maintainable, scalable TypeScript applications that grow with your team and requirements.`,
        excerpt: "Discover essential TypeScript patterns and practices that will help you scale your projects and maintain code quality in large applications.",
        coverImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop&crop=center",
        status: "published",
        publishedAt: "2024-01-25T09:15:00Z",
        scheduledAt: null,
        websiteId: "website_001",
        categoryId: "cat_004",
        authorId: "author_003",
        tags: JSON.stringify(["typescript", "best practices", "architecture", "large scale"]),
        seoId: "seo_003",
        articleType: "guide",
        customData: null,
        createdAt: "2024-01-25T08:00:00Z",
        updatedAt: "2024-01-25T09:15:00Z"
    }
]