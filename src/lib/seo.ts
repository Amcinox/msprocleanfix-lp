import type { Metadata } from 'next'
import { getWebsiteConfig } from '@/features/website/actions'
import { Paths } from '@/routes/paths'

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
async function getBaseUrlFromHeaders(): Promise<string> {
    // In server components, we can get the URL from headers
    if (typeof window === 'undefined') {
        try {
            const { headers } = require('next/headers')
            const headersList = await headers()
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

export async function generateSEO(config: SEOConfig): Promise<Metadata> {
    const baseUrl = await getBaseUrlFromHeaders()
    const fullUrl = config.url ? `${baseUrl}${config.url}` : baseUrl

    // Get website config - NO FALLBACKS, service must provide real data
    const websiteConfig = await getWebsiteConfig()
    
    if (!websiteConfig?.general?.name) {
        throw new Error('Website configuration is incomplete - missing general.name')
    }

    const siteName = config.siteName || websiteConfig.general.name

    return {
        title: config.title,
        description: config.description,
        keywords: config.keywords,
        openGraph: {
            title: config.title,
            description: config.description,
            type: config.type || 'website',
            url: fullUrl,
            siteName,
            locale: config.locale || 'en_US',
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
        url: Paths.authors.detail(author.slug),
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

export async function generateArticleSEO(article: {
    title: string
    excerpt?: string | null
    content?: string | null
    coverImage?: string | null
    slug: string
    author?: {
        name: string
        slug: string
    } | null
    category?: {
        name: string
        slug: string
    } | null
    publishedAt?: string | null
    updatedAt?: string | null
    readingTime?: number | null
    tags?: string | null
    seo?: {
        id: string
        metaTitle?: string | null
        metaDescription?: string | null
        ogImage?: string | null
        ogTitle?: string | null
        ogDescription?: string | null
        twitterCard?: string | null
        twitterSite?: string | null
        twitterCreator?: string | null
        twitterImage?: string | null
        canonicalUrl?: string | null
        noIndex?: boolean
        noFollow?: boolean
        schema?: string | null
        customMeta?: string | null
    } | null
}): Promise<Metadata> {
    // Use SEO data if available, otherwise fallback to article data
    const title = article.seo?.metaTitle || article.title
    const description = article.seo?.metaDescription ||
        (article.excerpt
            ? `${article.excerpt.slice(0, 155)}${article.excerpt.length > 155 ? '...' : ''}`
            : article.content
                ? `${article.content.replace(/<[^>]*>/g, '').slice(0, 155)}${article.content.length > 155 ? '...' : ''}`
                : `Read this insightful article: ${article.title}`)

    const keywords = [
        article.title.toLowerCase().split(' '),
        article.author?.name,
        article.category?.name,
        'article',
        'blog post',
        'content'
    ].flat().filter(Boolean) as string[]

    // Parse tags if available
    let parsedTags: string[] = []
    try {
        if (article.tags) {
            parsedTags = JSON.parse(article.tags)
            keywords.push(...parsedTags)
        }
    } catch {
        // Invalid JSON tags
    }

    // Determine the best image to use for social sharing
    const socialImage = article.seo?.ogImage || article.coverImage
    const twitterImage = article.seo?.twitterImage || socialImage

    const seoConfig: SEOConfig = {
        title,
        description,
        type: 'article',
        url: Paths.articles.detail(article.slug),
        keywords,
        images: socialImage ? [
            {
                url: socialImage,
                width: 1200,
                height: 630,
                alt: article.seo?.ogTitle || title,
            }
        ] : [],
        author: article.author?.name,
        publishedTime: article.publishedAt || undefined,
        modifiedTime: article.updatedAt || undefined,
    }

    const metadata = await generateSEO(seoConfig)

    // Apply SEO-specific overrides if SEO data exists
    if (article.seo) {
        return {
            ...metadata,
            openGraph: {
                ...metadata.openGraph,
                title: article.seo.ogTitle || metadata.openGraph?.title,
                description: article.seo.ogDescription || metadata.openGraph?.description,
                images: article.seo.ogImage ? [
                    {
                        url: article.seo.ogImage,
                        width: 1200,
                        height: 630,
                        alt: article.seo.ogTitle || title,
                    }
                ] : metadata.openGraph?.images,
            },
            twitter: {
                ...metadata.twitter,
                ...(article.seo.twitterSite ? { site: article.seo.twitterSite } : {}),
                ...(article.seo.twitterCreator ? { creator: article.seo.twitterCreator } : {}),
                ...(twitterImage ? { images: [twitterImage] } : {}),
            },
            robots: {
                index: !article.seo.noIndex,
                follow: !article.seo.noFollow,
            },
            alternates: {
                canonical: article.seo.canonicalUrl || metadata.alternates?.canonical,
            },
            other: {
                ...metadata.other,
                // Add structured data if available
                ...(article.seo.schema ? { 'structured-data': article.seo.schema } : {}),
                // Add custom meta if available
                ...(article.seo.customMeta ? JSON.parse(article.seo.customMeta) : {}),
            }
        }
    }

    return metadata
}

export async function generateArticlesListSEO(): Promise<Metadata> {
    return await generateSEO({
        title: 'Articles - Latest Content & Insights',
        description: 'Discover our latest articles, tutorials, and insights. Stay up-to-date with expert content covering various topics and industry trends.',
        type: 'website',
        url: Paths.articles.list,
        keywords: [
            'articles',
            'blog posts',
            'content',
            'tutorials',
            'insights',
            'latest articles',
            'blog',
            'news',
            'updates'
        ],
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
        url: Paths.categories.detail(category.slug),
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
        url: Paths.categories.list,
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
        url: Paths.authors.list,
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

export async function generateHomeSEO(): Promise<Metadata> {
    // Get website config - NO FALLBACKS, service must provide real data
    const websiteConfig = await getWebsiteConfig()
    
    if (!websiteConfig?.general?.name || !websiteConfig?.general?.description) {
        throw new Error('Website configuration is incomplete - missing general.name or general.description')
    }

    const title = websiteConfig.general.name
    const description = websiteConfig.general.description
    const logoImageUrl = websiteConfig.general.logo?.imageUrl

    return await generateSEO({
        title,
        description,
        type: 'website',
        url: Paths.home.root,
        keywords: [
            'platform',
            'tools',
            'development',
            'applications',
            'software',
            'technology',
            'solutions'
        ],
        images: logoImageUrl ? [
            {
                url: logoImageUrl,
                width: 1200,
                height: 630,
                alt: title,
            }
        ] : [],
    })
}

export async function generatePageSEO(page: {
    title: string
    excerpt?: string | null
    content?: string | null
    slug: string
    updatedAt?: string | null
    seo?: {
        id: string
        metaTitle?: string | null
        metaDescription?: string | null
        ogImage?: string | null
        ogTitle?: string | null
        ogDescription?: string | null
        twitterCard?: string | null
        twitterSite?: string | null
        twitterCreator?: string | null
        twitterImage?: string | null
        canonicalUrl?: string | null
        noIndex?: boolean
        noFollow?: boolean
        schema?: string | null
        customMeta?: string | null
    } | null
}): Promise<Metadata> {
    // Use SEO data if available, otherwise fallback to page data
    const title = page.seo?.metaTitle || page.title
    const description = page.seo?.metaDescription ||
        page.excerpt ||
        (page.content ? `${page.content.replace(/<[^>]*>/g, '').slice(0, 155)}${page.content.length > 155 ? '...' : ''}` : `Read more about ${page.title}`)

    // Parse keywords from page title and content
    let keywords: string[] = [
        page.title.toLowerCase().split(' '),
        'page',
        'content'
    ].flat().filter(Boolean)

    // Determine the best image to use for social sharing
    const socialImage = page.seo?.ogImage
    const twitterImage = page.seo?.twitterImage || socialImage

    const seoConfig: SEOConfig = {
        title,
        description,
        type: 'website',
        url: Paths.page(page.slug),
        keywords,
        modifiedTime: page.updatedAt || undefined,
    }

    // Add OG image if available
    if (socialImage) {
        seoConfig.images = [
            {
                url: socialImage,
                width: 1200,
                height: 630,
                alt: page.seo?.ogTitle || title,
            }
        ]
    }

    const metadata = await generateSEO(seoConfig)

    // Apply SEO-specific overrides if SEO data exists
    if (page.seo) {
        return {
            ...metadata,
            openGraph: {
                ...metadata.openGraph,
                title: page.seo.ogTitle || metadata.openGraph?.title,
                description: page.seo.ogDescription || metadata.openGraph?.description,
                images: page.seo.ogImage ? [
                    {
                        url: page.seo.ogImage,
                        width: 1200,
                        height: 630,
                        alt: page.seo.ogTitle || title,
                    }
                ] : metadata.openGraph?.images,
            },
            twitter: {
                ...metadata.twitter,
                ...(page.seo.twitterSite ? { site: page.seo.twitterSite } : {}),
                ...(page.seo.twitterCreator ? { creator: page.seo.twitterCreator } : {}),
                ...(twitterImage ? { images: [twitterImage] } : {}),
            },
            robots: {
                index: !page.seo.noIndex,
                follow: !page.seo.noFollow,
            },
            alternates: {
                canonical: page.seo.canonicalUrl || metadata.alternates?.canonical,
            },
            other: {
                ...metadata.other,
                // Add structured data if available
                ...(page.seo.schema ? { 'structured-data': page.seo.schema } : {}),
                // Add custom meta if available
                ...(page.seo.customMeta ? JSON.parse(page.seo.customMeta) : {}),
            }
        }
    }

    return metadata
}

export async function generateStructuredData(
    type: 'Person' | 'CollectionPage' | 'WebPage' | 'Article',
    data: any
) {
    const baseUrl = await getBaseUrlFromHeaders()

    // Get website config - NO FALLBACKS, service must provide real data
    const websiteConfig = await getWebsiteConfig()
    
    if (!websiteConfig?.general?.name) {
        throw new Error('Website configuration is incomplete - missing general.name')
    }

    const siteName = websiteConfig.general.name

    if (type === 'Person') {
        const { author, slug, socialLinks = {} } = data
        return {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": author.name,
            "description": author.bio || `Author and content creator with ${author.articlesCount || 0} published articles.`,
            "url": `${baseUrl}${Paths.authors.detail(slug)}`,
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
                "@id": `${baseUrl}${Paths.authors.detail(slug)}`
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
            "url": `${baseUrl}${Paths.authors.list}`,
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
                        "url": `${baseUrl}${Paths.authors.detail(author.slug)}`,
                        "image": author.avatar || undefined,
                        "jobTitle": "Author"
                    }
                }))
            }
        }
    }

    if (type === 'Article') {
        const { article } = data

        // Use SEO data if available for structured data
        const structuredData: any = {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": article.seo?.metaTitle || article.title,
            "description": article.seo?.metaDescription || article.excerpt || `Read this insightful article: ${article.title}`,
            "url": `${baseUrl}${Paths.articles.detail(article.slug)}`,
            "datePublished": article.publishedAt,
            "dateModified": article.updatedAt,
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": `${baseUrl}${Paths.articles.detail(article.slug)}`
            },
            "publisher": {
                "@type": "Organization",
                "name": siteName,
                "url": baseUrl
            },
            "isPartOf": {
                "@type": "WebSite",
                "name": siteName,
                "url": baseUrl
            }
        }

        // Add author information if available
        if (article.author) {
            structuredData.author = {
                "@type": "Person",
                "name": article.author.name,
                "url": `${baseUrl}${Paths.authors.detail(article.author.slug)}`,
                ...(article.author.avatar ? { "image": article.author.avatar } : {}),
                ...(article.author.bio ? { "description": article.author.bio } : {})
            }
        }

        // Add category information if available
        if (article.category) {
            structuredData.articleSection = article.category.name
            structuredData.about = {
                "@type": "Thing",
                "name": article.category.name,
                ...(article.category.description ? { "description": article.category.description } : {})
            }
        }

        // Add image from SEO data or cover image
        const imageUrl = article.seo?.ogImage || article.coverImage
        if (imageUrl) {
            structuredData.image = {
                "@type": "ImageObject",
                "url": imageUrl,
                "width": 1200,
                "height": 630
            }
        }

        // Add keywords if available from tags
        if (article.tags) {
            try {
                const parsedTags = JSON.parse(article.tags)
                if (Array.isArray(parsedTags) && parsedTags.length > 0) {
                    structuredData.keywords = parsedTags
                }
            } catch {
                // Invalid JSON tags
            }
        }

        // Use custom schema from SEO table if available
        if (article.seo?.schema) {
            try {
                const customSchema = JSON.parse(article.seo.schema)
                // Merge custom schema with generated schema, giving priority to custom
                return { ...structuredData, ...customSchema }
            } catch {
                // Invalid JSON schema, fall back to generated
            }
        }

        return structuredData
    }

    if (type === 'WebPage') {
        const { page } = data

        const structuredData: any = {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": page.seo?.metaTitle || page.title,
            "description": page.seo?.metaDescription || page.excerpt || `Learn more about ${page.title}`,
            "url": `${baseUrl}${Paths.page(page.slug)}`,
            "dateModified": page.updatedAt,
            "isPartOf": {
                "@type": "WebSite",
                "name": siteName,
                "url": baseUrl
            },
            "mainEntity": {
                "@type": "Article",
                "headline": page.seo?.metaTitle || page.title,
                "description": page.seo?.metaDescription || page.excerpt || `Learn more about ${page.title}`,
                "dateModified": page.updatedAt,
                "author": {
                    "@type": "Organization",
                    "name": siteName
                }
            }
        }

        // Add image from SEO data
        if (page.seo?.ogImage) {
            structuredData.image = {
                "@type": "ImageObject",
                "url": page.seo.ogImage,
                "width": 1200,
                "height": 630
            }
        }

        // Use custom schema from SEO table if available
        if (page.seo?.schema) {
            try {
                const customSchema = JSON.parse(page.seo.schema)
                // Merge custom schema with generated schema, giving priority to custom
                return { ...structuredData, ...customSchema }
            } catch {
                // Invalid JSON schema, fall back to generated
            }
        }

        return structuredData
    }

    return {}
}