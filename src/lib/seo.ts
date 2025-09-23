import type { Metadata } from 'next'
import { getWebsiteConfig } from '@/features/website/actions'
import type { WebsiteConfig } from '@/features/website/schemas'

export interface SEOConfig {
    title: string
    description: string
    keywords?: string[]
    type?: 'website' | 'article' | 'profile'
    url?: string
    images?: Array<{
        url: string
        width?: number
        height?: number
        alt?: string
    }>
    author?: string
    publishedTime?: string
    modifiedTime?: string
    siteName?: string
    locale?: string
}

/**
 * Get base URL from request headers (supports multiple domains)
 */
function getBaseUrlFromHeaders(): string {
    // In server components, we can get the URL from headers
    if (typeof window === 'undefined') {
        try {
            const { headers } = require('next/headers')
            const headersList = headers()
            const host = headersList.get('host')
            const protocol = headersList.get('x-forwarded-proto') || 'http'
            return `${protocol}://${host}`
        } catch {
            return 'http://localhost:3000'
        }
    }
    // Client-side fallback
    return window.location.origin
}

const DEFAULT_CONFIG = {
    siteName: 'Next Template',
    locale: 'en_US',
    type: 'website' as const,
    twitterCard: 'summary_large_image' as const,
}

export async function generateSEO(config: SEOConfig): Promise<Metadata> {
    const baseUrl = getBaseUrlFromHeaders()
    const fullUrl = config.url ? `${baseUrl}${config.url}` : baseUrl

    // Try to get website config, fallback to defaults if not available
    let websiteConfig: WebsiteConfig | null = null
    try {
        websiteConfig = await getWebsiteConfig()
    } catch {
        // Fallback to defaults if website config is not available
    }

    const siteName = config.siteName || websiteConfig?.general?.name || DEFAULT_CONFIG.siteName

    return {
        title: config.title,
        description: config.description,
        keywords: config.keywords,
        openGraph: {
            title: config.title,
            description: config.description,
            type: config.type || DEFAULT_CONFIG.type,
            url: fullUrl,
            siteName,
            locale: config.locale || DEFAULT_CONFIG.locale,
            images: config.images || [],
            ...(config.type === 'article' && {
                publishedTime: config.publishedTime,
                modifiedTime: config.modifiedTime,
                authors: config.author ? [config.author] : undefined,
            }),
        },
        twitter: {
            card: config.images && config.images.length > 0 ? 'summary_large_image' : 'summary',
            title: config.title,
            description: config.description,
            images: config.images?.map(img => img.url) || [],
        },
        alternates: {
            canonical: fullUrl,
        },
    }
}

export async function generateAuthorSEO(author: {
    name: string
    bio?: string | null
    avatar?: string | null
    articlesCount?: number
    slug: string
}): Promise<Metadata> {
    const title = `${author.name} - Author Profile`
    const description = author.bio
        ? `${author.bio.slice(0, 155)}${author.bio.length > 155 ? '...' : ''}`
        : `Read articles and learn more about ${author.name}, one of our expert contributors.`

    const articlesCount = author.articlesCount || 0
    const fullDescription = `${description} ${author.name} has written ${articlesCount} article${articlesCount !== 1 ? 's' : ''} on our platform.`

    return await generateSEO({
        title,
        description: fullDescription,
        type: 'profile',
        url: `/authors/${author.slug}`,
        keywords: [
            author.name,
            'author',
            'writer',
            'contributor',
            'expert',
            'articles',
            'blog posts',
            ...(author.name.split(' '))
        ],
        images: author.avatar ? [
            {
                url: author.avatar,
                width: 400,
                height: 400,
                alt: `${author.name} - Author Photo`,
            }
        ] : [],
    })
}

export async function generateCategorySEO(category: {
    name: string
    description?: string | null
    slug: string
    articlesCount?: number
}): Promise<Metadata> {
    const title = `${category.name} - Category`
    const description = category.description
        ? `${category.description.slice(0, 155)}${category.description.length > 155 ? '...' : ''}`
        : `Explore articles in the ${category.name} category. Discover insights, tutorials, and expert content.`

    const articlesCount = category.articlesCount || 0
    const fullDescription = `${description} Browse ${articlesCount} article${articlesCount !== 1 ? 's' : ''} in this category.`

    return await generateSEO({
        title,
        description: fullDescription,
        type: 'website',
        url: `/categories/${category.slug}`,
        keywords: [
            category.name,
            'category',
            'articles',
            'blog posts',
            'content',
            'topics',
            ...(category.name.toLowerCase().split(' '))
        ],
    })
}

export async function generateCategoriesListSEO(): Promise<Metadata> {
    return await generateSEO({
        title: 'Categories - Browse Content by Topic',
        description: 'Explore our content categories. Find articles, tutorials, and resources organized by topic to help you discover exactly what you\'re looking for.',
        type: 'website',
        url: '/categories',
        keywords: [
            'categories',
            'topics',
            'content organization',
            'browse articles',
            'blog categories',
            'content library',
            'article topics'
        ],
    })
}

export async function generateAuthorsListSEO(): Promise<Metadata> {
    return await generateSEO({
        title: 'Authors - Expert Writers & Content Creators',
        description: 'Meet our talented team of authors and content creators. Discover their expertise, read their articles, and connect with industry experts.',
        type: 'website',
        url: '/authors',
        keywords: [
            'authors',
            'writers',
            'content creators',
            'experts',
            'blog authors',
            'editorial team',
            'contributors',
            'subject matter experts'
        ],
    })
}

export async function generateStructuredData(type: 'Person' | 'CollectionPage', data: any) {
    const baseUrl = getBaseUrlFromHeaders()

    // Try to get website config, fallback to defaults if not available
    let websiteConfig: WebsiteConfig | null = null
    try {
        websiteConfig = await getWebsiteConfig()
    } catch {
        // Fallback to defaults if website config is not available
    }

    const siteName = websiteConfig?.general?.name || DEFAULT_CONFIG.siteName

    if (type === 'Person') {
        const { author, slug, socialLinks = {} } = data
        return {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": author.name,
            "description": author.bio || `Author and content creator with ${author.articlesCount || 0} published articles.`,
            "url": `${baseUrl}/authors/${slug}`,
            "image": author.avatar || undefined,
            "jobTitle": "Author",
            "worksFor": {
                "@type": "Organization",
                "name": siteName,
            },
            "sameAs": [
                socialLinks.website,
                socialLinks.twitter ? `https://twitter.com/${socialLinks.twitter}` : undefined,
                socialLinks.linkedin,
                socialLinks.github ? `https://github.com/${socialLinks.github}` : undefined,
            ].filter(Boolean),
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": `${baseUrl}/authors/${slug}`
            }
        }
    }

    if (type === 'CollectionPage') {
        const { authors, pagination } = data
        return {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Authors",
            "description": "Meet our talented team of authors and content creators",
            "url": `${baseUrl}/authors`,
            "mainEntity": {
                "@type": "ItemList",
                "numberOfItems": pagination.total,
                "itemListElement": authors.map((author: any, index: number) => ({
                    "@type": "ListItem",
                    "position": index + 1,
                    "item": {
                        "@type": "Person",
                        "name": author.name,
                        "description": author.bio || `Author with ${author.articlesCount || 0} published articles`,
                        "url": `${baseUrl}/authors/${author.slug}`,
                        "image": author.avatar || undefined,
                        "jobTitle": "Author"
                    }
                }))
            }
        }
    }

    return {}
}