#!/usr/bin/env node

const fs = require('fs')
const path = require('path')

// ESLint disable for this seeding script
/* eslint-disable no-console */

// Simple environment variable loader
function loadEnv() {
    const envPaths = ['.env.local', '.env']
    const env = {}

    for (const envPath of envPaths) {
        try {
            const envFile = path.resolve(process.cwd(), envPath)
            const content = fs.readFileSync(envFile, 'utf-8')
            const lines = content.split('\n')

            for (const line of lines) {
                const trimmed = line.trim()
                if (trimmed && !trimmed.startsWith('#')) {
                    const [key, ...valueParts] = trimmed.split('=')
                    if (key && valueParts.length > 0) {
                        const value = valueParts.join('=').replace(/^["']|["']$/g, '')
                        env[key.trim()] = value
                        process.env[key.trim()] = value
                    }
                }
            }
        } catch (error) {
            // File doesn't exist, continue
        }
    }

    return env
}

// Load environment variables
loadEnv()

// Get WEBSITE_ID from environment
const WEBSITE_ID = process.env.WEBSITE_ID || 'demo-website-001'
if (!process.env.WEBSITE_ID) {
    console.log('⚠️  WEBSITE_ID not found in environment variables, using default: demo-website-001')
    console.log('💡 Add WEBSITE_ID=your-website-id to your .env file for production')
}

console.log(`🌱 Starting seed process for website: ${WEBSITE_ID}`)

// Mock data - converted from TypeScript files to JavaScript
const mockData = {
    config: {
        seo: {
            title: "Modern Blog & CMS - Built with Next.js",
            description: "A modern blog and content management system built with Next.js, featuring articles, categories, authors, and powerful SEO capabilities.",
            keywords: ["blog", "cms", "next.js", "react", "typescript", "content management", "articles", "seo", "modern design"],
            ogType: "website",
            ogImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=630&fit=crop&crop=center",
            twitterCard: "summary_large_image"
        },
        general: {
            name: "Modern Blog",
            description: "A cutting-edge blog platform built with Next.js",
            logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&h=200&fit=crop&crop=center",
            favicon: "/favicon.ico",
            language: "en",
            timezone: "UTC"
        },
        theme: {
            primaryColor: "#3b82f6",
            secondaryColor: "#8b5cf6",
            accentColor: "#06b6d4",
            backgroundColor: "#ffffff",
            textColor: "#1f2937"
        },
        navigation: {
            header: [
                { label: "Home", href: "/" },
                { label: "Articles", href: "/articles" },
                { label: "Categories", href: "/categories" },
                { label: "Authors", href: "/authors" },
                { label: "About", href: "/about" }
            ],
            footer: [
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Contact", href: "/contact" }
            ]
        },
        social: {
            platforms: [
                { name: "Twitter", url: "https://twitter.com/modernblog", icon: "twitter" },
                { name: "GitHub", url: "https://github.com/modernblog", icon: "github" },
                { name: "LinkedIn", url: "https://linkedin.com/company/modernblog", icon: "linkedin" }
            ]
        }
    },
    categories: [
        {
            id: "cat_001",
            name: "Web Development",
            slug: "web-development",
            description: "Modern web development techniques, frameworks, and best practices",
            color: "#3b82f6",
            image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=200&fit=crop",
            categoryType: "default",
            websiteId: WEBSITE_ID,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: "cat_002",
            name: "Frontend Development",
            slug: "frontend",
            description: "Frontend technologies, React, Vue, Angular, and UI/UX design",
            color: "#06b6d4",
            image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop",
            categoryType: "default",
            websiteId: WEBSITE_ID,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: "cat_003",
            name: "Backend Development",
            slug: "backend",
            description: "Server-side development, APIs, databases, and cloud services",
            color: "#10b981",
            image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=400&h=200&fit=crop",
            categoryType: "default",
            websiteId: WEBSITE_ID,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }
    ],
    authors: [
        {
            id: "auth_001",
            name: "Alex Chen",
            email: "alex.chen@modernblog.com",
            username: "alex-chen",
            bio: "Senior Full-Stack Developer with 8+ years of experience in modern web technologies. Passionate about React, Node.js, and building scalable applications.",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
            social: JSON.stringify({
                twitter: "https://twitter.com/alexchen",
                github: "https://github.com/alexchen",
                linkedin: "https://linkedin.com/in/alexchen",
                website: "https://alexchen.dev"
            }),
            websiteId: WEBSITE_ID,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: "auth_002",
            name: "Sarah Johnson",
            email: "sarah.johnson@modernblog.com",
            username: "sarah-johnson",
            bio: "Frontend Developer and UI/UX Designer specializing in React, TypeScript, and creating beautiful user experiences. Advocate for accessible design.",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612c1d0?w=200&h=200&fit=crop&crop=face",
            social: JSON.stringify({
                twitter: "https://twitter.com/sarahjohnson",
                github: "https://github.com/sarahjohnson",
                dribbble: "https://dribbble.com/sarahjohnson",
                behance: "https://behance.net/sarahjohnson"
            }),
            websiteId: WEBSITE_ID,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }
    ],
    articles: [
        {
            id: "art_001",
            title: "Getting Started with Next.js 15: A Complete Guide",
            slug: "getting-started-nextjs-15-complete-guide",
            content: "<div class=\"prose prose-lg max-w-none\"><p class=\"lead\">Next.js 15 brings exciting new features and improvements that make building React applications faster and more efficient than ever before. In this comprehensive guide, we'll explore everything you need to know to get started.</p><h2>What's New in Next.js 15</h2><p>Next.js 15 introduces several groundbreaking features:</p><ul><li><strong>Improved App Router</strong>: Enhanced performance and better developer experience</li><li><strong>Turbopack Stable</strong>: Lightning-fast bundling for development</li><li><strong>React 19 Support</strong>: Full compatibility with the latest React features</li><li><strong>Enhanced Image Optimization</strong>: Better automatic optimization</li></ul><h2>Installation and Setup</h2><p>Getting started with Next.js 15 is straightforward. You can create a new project using the following command:</p><pre><code class=\"language-bash\">npx create-next-app@latest my-nextjs-app --typescript --tailwind --eslint</code></pre><p>This command creates a new Next.js application with TypeScript, Tailwind CSS, and ESLint preconfigured.</p><h2>Conclusion</h2><p>Next.js 15 represents a significant step forward in React development. With its improved performance, better developer experience, and powerful new features, it's an excellent choice for building modern web applications.</p></div>",
            excerpt: "Next.js 15 brings exciting new features and improvements. Learn everything you need to know to get started with this comprehensive guide covering installation, project structure, and key features.",
            coverImage: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&h=600&fit=crop",
            status: "published",
            publishedAt: new Date('2024-02-15T09:00:00Z').toISOString(),
            categoryId: "cat_001",
            authorId: "auth_001",
            tags: JSON.stringify(["nextjs", "react", "web-development", "tutorial", "javascript"]),
            articleType: "tutorial",
            websiteId: WEBSITE_ID,
            createdAt: new Date('2024-02-14T10:00:00Z').toISOString(),
            updatedAt: new Date('2024-02-15T09:00:00Z').toISOString()
        },
        {
            id: "art_002",
            title: "Mastering React Hooks: useEffect, useState, and Beyond",
            slug: "mastering-react-hooks-useeffect-usestate-beyond",
            content: "<div class=\"prose prose-lg max-w-none\"><p class=\"lead\">React Hooks revolutionized how we write React components. In this deep dive, we'll explore the most important hooks and learn how to use them effectively in your applications.</p><h2>Understanding useState</h2><p>The <code>useState</code> hook is the foundation of state management in functional components:</p><pre><code class=\"language-jsx\">import React, { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    &lt;div&gt;\n      &lt;p&gt;You clicked {count} times&lt;/p&gt;\n      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;\n        Click me\n      &lt;/button&gt;\n    &lt;/div&gt;\n  );\n}</code></pre><h2>The Power of useEffect</h2><p>The <code>useEffect</code> hook lets you perform side effects in function components, including data fetching, setting up subscriptions, and manually changing the DOM.</p><h2>Conclusion</h2><p>React Hooks provide a powerful and flexible way to manage state and side effects in functional components. Master these patterns, and you'll be well on your way to building efficient, maintainable React applications.</p></div>",
            excerpt: "Dive deep into React Hooks and learn how to effectively use useState, useEffect, and advanced hooks like useCallback and useMemo. Includes practical examples and best practices.",
            coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop",
            status: "published",
            publishedAt: new Date('2024-02-20T10:00:00Z').toISOString(),
            categoryId: "cat_002",
            authorId: "auth_002",
            tags: JSON.stringify(["react", "hooks", "javascript", "frontend", "state-management"]),
            articleType: "tutorial",
            websiteId: WEBSITE_ID,
            createdAt: new Date('2024-02-19T10:00:00Z').toISOString(),
            updatedAt: new Date('2024-02-20T10:00:00Z').toISOString()
        }
    ],
    pages: [
        {
            id: "page_001",
            title: "About Us",
            slug: "about",
            content: "<div class=\"prose prose-lg max-w-none\"><div class=\"text-center mb-12\"><h1 class=\"text-5xl font-bold mb-6\">About NextBlog</h1><p class=\"text-xl text-gray-600 max-w-3xl mx-auto\">We're passionate about sharing knowledge and helping developers grow. Our mission is to create high-quality content that empowers the developer community.</p></div><div class=\"grid md:grid-cols-2 gap-12 items-center mb-16\"><div><h2 class=\"text-3xl font-bold mb-6\">Our Story</h2><p class=\"mb-4\">NextBlog was founded in 2024 with a simple vision: to create a platform where developers can access the latest insights, tutorials, and best practices in web development.</p><p>We believe that knowledge should be accessible, practical, and immediately applicable. That's why our content focuses on real-world examples and hands-on tutorials that you can implement right away.</p></div></div></div>",
            excerpt: "Learn about NextBlog's mission to empower developers with high-quality content, tutorials, and insights. Discover our story, values, and how to get involved with our community.",
            featuredImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=600&fit=crop",
            status: "published",
            publishedAt: new Date('2024-01-01T00:00:00Z').toISOString(),
            pageType: "standard",
            websiteId: WEBSITE_ID,
            createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
            updatedAt: new Date('2024-01-01T00:00:00Z').toISOString()
        }
    ]
}

// Simulated D1 Database operations
class MockD1 {
    constructor(websiteId) {
        this.websiteId = websiteId
        this.data = new Map()
    }

    async execute(query, params = []) {
        console.log(`📊 D1 Query: ${query.substring(0, 100)}...`)

        if (query.includes('INSERT INTO')) {
            const tableName = query.match(/INSERT INTO (\w+)/)[1]
            if (!this.data.has(tableName)) {
                this.data.set(tableName, [])
            }

            // For INSERT operations, we'll just store the data
            this.data.get(tableName).push({
                websiteId: this.websiteId,
                ...params[0], // Assume first param is the data object
                createdAt: new Date().toISOString()
            })

            return {
                success: true,
                meta: { changes: 1, last_row_id: Math.floor(Math.random() * 1000) }
            }
        }

        return { success: true, results: [] }
    }

    async batch(statements) {
        console.log(`📊 D1 Batch: ${statements.length} statements`)
        const results = []

        for (const stmt of statements) {
            const result = await this.execute(stmt.query, stmt.params)
            results.push(result)
        }

        return results
    }

    getStoredData() {
        return Object.fromEntries(this.data)
    }
}

// Simulated KV operations
class MockKV {
    constructor(websiteId) {
        this.websiteId = websiteId
        this.data = new Map()
    }

    async put(key, value, options = {}) {
        const fullKey = `${this.websiteId}:${key}`
        console.log(`🗄️  KV PUT: ${fullKey}`)

        this.data.set(fullKey, {
            value: typeof value === 'string' ? value : JSON.stringify(value),
            metadata: options.metadata || null,
            expirationTtl: options.expirationTtl || null,
            storedAt: new Date().toISOString()
        })

        return Promise.resolve()
    }

    async get(key, type = 'text') {
        const fullKey = `${this.websiteId}:${key}`
        const stored = this.data.get(fullKey)

        if (!stored) return null

        if (type === 'json') {
            return JSON.parse(stored.value)
        }

        return stored.value
    }

    getStoredData() {
        return Object.fromEntries(this.data)
    }
}

// Initialize mock services
const d1 = new MockD1(WEBSITE_ID)
const kv = new MockKV(WEBSITE_ID)

// Seed functions
async function seedConfig() {
    console.log('🔧 Seeding website configuration...')

    try {
        // Store config in KV for fast access
        await kv.put('config', mockData.config, {
            metadata: { type: 'website_config', version: '1.0' }
        })

        // Also store in D1 for persistence
        await d1.execute(`
            INSERT INTO website_configs (
                id, website_id, general, seo, theme, navigation, social, 
                created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [{
            id: `config_${WEBSITE_ID}`,
            website_id: WEBSITE_ID,
            general: JSON.stringify(mockData.config.general),
            seo: JSON.stringify(mockData.config.seo),
            theme: JSON.stringify(mockData.config.theme),
            navigation: JSON.stringify(mockData.config.navigation),
            social: JSON.stringify(mockData.config.social),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        }])

        console.log('✅ Website configuration seeded successfully')
    } catch (error) {
        console.error('❌ Error seeding config:', error.message)
    }
}

async function seedCategories() {
    console.log('📂 Seeding categories...')

    try {
        // Seed categories
        const categoryStatements = mockData.categories.map(category => ({
            query: `
                INSERT INTO categories (
                    id, website_id, name, slug, description, color, image, 
                    category_type, created_at, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `,
            params: [category]
        }))

        await d1.batch(categoryStatements)

        // Cache categories in KV
        await kv.put('categories', mockData.categories)

        console.log(`✅ ${mockData.categories.length} categories seeded successfully`)
    } catch (error) {
        console.error('❌ Error seeding categories:', error.message)
    }
}

async function seedAuthors() {
    console.log('👥 Seeding authors...')

    try {
        // Seed authors
        const authorStatements = mockData.authors.map(author => ({
            query: `
                INSERT INTO authors (
                    id, website_id, name, email, username, bio, avatar, social, 
                    created_at, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `,
            params: [author]
        }))

        await d1.batch(authorStatements)

        // Cache authors in KV
        await kv.put('authors', mockData.authors)

        console.log(`✅ ${mockData.authors.length} authors seeded successfully`)
    } catch (error) {
        console.error('❌ Error seeding authors:', error.message)
    }
}

async function seedArticles() {
    console.log('📝 Seeding articles...')

    try {
        // Seed articles
        const articleStatements = mockData.articles.map(article => ({
            query: `
                INSERT INTO articles (
                    id, website_id, title, slug, content, excerpt, cover_image, 
                    status, published_at, category_id, author_id, 
                    tags, article_type, created_at, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `,
            params: [article]
        }))

        await d1.batch(articleStatements)

        // Cache latest articles in KV
        const latestArticles = mockData.articles
            .filter(article => article.status === 'published')
            .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
            .slice(0, 10)

        await kv.put('latest_articles', latestArticles)

        console.log(`✅ ${mockData.articles.length} articles seeded successfully`)
    } catch (error) {
        console.error('❌ Error seeding articles:', error.message)
    }
}

async function seedPages() {
    console.log('📄 Seeding pages...')

    try {
        // Seed pages
        const pageStatements = mockData.pages.map(page => ({
            query: `
                INSERT INTO pages (
                    id, website_id, title, slug, content, excerpt, featured_image, 
                    status, published_at, page_type, created_at, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `,
            params: [page]
        }))

        await d1.batch(pageStatements)

        // Cache pages in KV
        await kv.put('pages', mockData.pages)

        console.log(`✅ ${mockData.pages.length} pages seeded successfully`)
    } catch (error) {
        console.error('❌ Error seeding pages:', error.message)
    }
}

async function createSearchIndex() {
    console.log('🔍 Creating search index...')

    try {
        // Create search index for articles
        const searchIndex = mockData.articles
            .filter(article => article.status === 'published')
            .map(article => ({
                id: article.id,
                type: 'article',
                title: article.title,
                slug: article.slug,
                excerpt: article.excerpt,
                content: article.content.replace(/<[^>]*>/g, ''), // Strip HTML
                tags: JSON.parse(article.tags),
                categoryId: article.categoryId,
                authorId: article.authorId,
                publishedAt: article.publishedAt
            }))

        // Add pages to search index
        const pageIndex = mockData.pages
            .filter(page => page.status === 'published')
            .map(page => ({
                id: page.id,
                type: 'page',
                title: page.title,
                slug: page.slug,
                excerpt: page.excerpt,
                content: page.content.replace(/<[^>]*>/g, ''), // Strip HTML
                pageType: page.pageType,
                publishedAt: page.publishedAt
            }))

        const fullIndex = [...searchIndex, ...pageIndex]

        await kv.put('search_index', fullIndex, {
            metadata: {
                type: 'search_index',
                items: fullIndex.length,
                lastUpdated: new Date().toISOString()
            }
        })

        console.log(`✅ Search index created with ${fullIndex.length} items`)
    } catch (error) {
        console.error('❌ Error creating search index:', error.message)
    }
}

async function createSitemap() {
    console.log('🗺️  Creating sitemap data...')

    try {
        const sitemapData = {
            pages: mockData.pages
                .filter(page => page.status === 'published')
                .map(page => ({
                    url: `/${page.slug}`,
                    lastModified: page.updatedAt,
                    changeFrequency: 'monthly',
                    priority: page.pageType === 'standard' ? 0.8 : 0.6
                })),
            articles: mockData.articles
                .filter(article => article.status === 'published')
                .map(article => ({
                    url: `/articles/${article.slug}`,
                    lastModified: article.updatedAt,
                    changeFrequency: 'weekly',
                    priority: 0.9
                })),
            categories: mockData.categories.map(category => ({
                url: `/categories/${category.slug}`,
                lastModified: new Date().toISOString(),
                changeFrequency: 'weekly',
                priority: 0.7
            })),
            authors: mockData.authors.map(author => ({
                url: `/authors/${author.username}`,
                lastModified: new Date().toISOString(),
                changeFrequency: 'monthly',
                priority: 0.6
            }))
        }

        await kv.put('sitemap_data', sitemapData, {
            metadata: {
                type: 'sitemap',
                generated: new Date().toISOString()
            }
        })

        console.log('✅ Sitemap data created successfully')
    } catch (error) {
        console.error('❌ Error creating sitemap:', error.message)
    }
}

// Analytics and cache warming
async function warmCache() {
    console.log('🔥 Warming cache with frequently accessed data...')

    try {
        // Popular articles (mock analytics data)
        const popularArticles = mockData.articles
            .filter(article => article.status === 'published')
            .slice(0, 5)
            .map((article, index) => ({
                ...article,
                views: Math.floor(Math.random() * 10000) + 1000,
                rank: index + 1
            }))

        await kv.put('popular_articles', popularArticles)

        // Featured content
        const featuredContent = {
            articles: mockData.articles.filter(article =>
                article.status === 'published' &&
                ['tutorial', 'guide'].includes(article.articleType)
            ).slice(0, 3),
            categories: mockData.categories.slice(0, 4)
        }

        await kv.put('featured_content', featuredContent)

        // Stats
        const stats = {
            totalArticles: mockData.articles.filter(a => a.status === 'published').length,
            totalPages: mockData.pages.filter(p => p.status === 'published').length,
            totalCategories: mockData.categories.length,
            totalAuthors: mockData.authors.length,
            lastUpdated: new Date().toISOString()
        }

        await kv.put('site_stats', stats)

        console.log('✅ Cache warmed successfully')
    } catch (error) {
        console.error('❌ Error warming cache:', error.message)
    }
}

// Main seed function
async function seed() {
    console.log('🚀 Starting seed process...')
    console.log(`📍 Target Website ID: ${WEBSITE_ID}`)
    console.log('='.repeat(50))

    try {
        await seedConfig()
        await seedCategories()
        await seedAuthors()
        await seedArticles()
        await seedPages()
        await createSearchIndex()
        await createSitemap()
        await warmCache()

        console.log('='.repeat(50))
        console.log('🎉 Seed process completed successfully!')
        console.log('\n📊 Summary:')
        console.log(`   • ${mockData.categories.length} categories`)
        console.log(`   • ${mockData.authors.length} authors`)
        console.log(`   • ${mockData.articles.length} articles`)
        console.log(`   • ${mockData.pages.length} pages`)
        console.log(`   • Search index created`)
        console.log(`   • Sitemap data generated`)
        console.log(`   • Cache warmed`)

        // Show stored data summary (for development)
        if (process.env.NODE_ENV === 'development') {
            console.log('\n🔍 Development Info:')
            console.log('D1 Tables:', Object.keys(d1.getStoredData()))
            console.log('KV Keys:', Object.keys(kv.getStoredData()).length)
        }

    } catch (error) {
        console.error('💥 Seed process failed:', error.message)
        console.error(error.stack)
        process.exit(1)
    }
}

// Handle process termination
process.on('SIGINT', () => {
    console.log('\n⚠️  Seed process interrupted')
    process.exit(0)
})

process.on('SIGTERM', () => {
    console.log('\n⚠️  Seed process terminated')
    process.exit(0)
})

// Run the seed process
seed().catch(error => {
    console.error('💥 Unhandled error:', error)
    process.exit(1)
})