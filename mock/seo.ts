import type { Seo } from '@/features/seo/schemas'

export const mockSeoData: Seo[] = [
    {
        id: "seo_001",
        metaTitle: "Getting Started with Next.js 15 - Complete Guide",
        metaDescription: "Learn how to build modern web applications with Next.js 15. This comprehensive guide covers everything from setup to deployment.",
        ogImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=630&fit=crop&crop=center",
        ogTitle: "Getting Started with Next.js 15 - Complete Guide",
        ogDescription: "Learn how to build modern web applications with Next.js 15. This comprehensive guide covers everything from setup to deployment.",
        twitterCard: "summary_large_image",
        twitterSite: "@modernblog",
        twitterCreator: "@johndoe",
        twitterImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=630&fit=crop&crop=center",
        canonicalUrl: "https://modernblog.com/articles/getting-started-nextjs-15",
        noIndex: false,
        noFollow: false,
        schema: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Getting Started with Next.js 15 - Complete Guide",
            "description": "Learn how to build modern web applications with Next.js 15.",
            "author": {
                "@type": "Person",
                "name": "John Doe"
            },
            "datePublished": "2024-01-15T10:00:00Z"
        }),
        customMeta: null,
        createdAt: "2024-01-15T10:00:00Z",
        updatedAt: "2024-01-15T10:00:00Z"
    },
    {
        id: "seo_002",
        metaTitle: "React Server Components Explained",
        metaDescription: "Dive deep into React Server Components and understand how they revolutionize web development with better performance and user experience.",
        ogImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=630&fit=crop&crop=center",
        ogTitle: "React Server Components Explained",
        ogDescription: "Dive deep into React Server Components and understand how they revolutionize web development.",
        twitterCard: "summary_large_image",
        twitterSite: "@modernblog",
        twitterCreator: "@janesmith",
        twitterImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=630&fit=crop&crop=center",
        canonicalUrl: "https://modernblog.com/articles/react-server-components-explained",
        noIndex: false,
        noFollow: false,
        schema: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "React Server Components Explained",
            "description": "Dive deep into React Server Components and understand how they revolutionize web development.",
            "author": {
                "@type": "Person",
                "name": "Jane Smith"
            },
            "datePublished": "2024-01-20T14:30:00Z"
        }),
        customMeta: null,
        createdAt: "2024-01-20T14:30:00Z",
        updatedAt: "2024-01-20T14:30:00Z"
    },
    {
        id: "seo_003",
        metaTitle: "TypeScript Best Practices for Large Projects",
        metaDescription: "Discover essential TypeScript patterns and practices that will help you scale your projects and maintain code quality in large applications.",
        ogImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=630&fit=crop&crop=center",
        ogTitle: "TypeScript Best Practices for Large Projects",
        ogDescription: "Discover essential TypeScript patterns and practices for scaling large applications.",
        twitterCard: "summary_large_image",
        twitterSite: "@modernblog",
        twitterCreator: "@mikejohnson",
        twitterImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=630&fit=crop&crop=center",
        canonicalUrl: "https://modernblog.com/articles/typescript-best-practices-large-projects",
        noIndex: false,
        noFollow: false,
        schema: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "TypeScript Best Practices for Large Projects",
            "description": "Discover essential TypeScript patterns and practices for scaling large applications.",
            "author": {
                "@type": "Person",
                "name": "Mike Johnson"
            },
            "datePublished": "2024-01-25T09:15:00Z"
        }),
        customMeta: null,
        createdAt: "2024-01-25T09:15:00Z",
        updatedAt: "2024-01-25T09:15:00Z"
    }
]