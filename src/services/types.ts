// Common types for UsePromptly Service

export interface UsePromptlyConfig {
    websiteId: string
    d1?: {
        binding?: any // Cloudflare D1 binding
        connectionString?: string // Alternative connection
    }
    kv?: {
        binding?: any // Cloudflare KV binding
        namespace?: string // KV namespace
    }
    environment?: 'development' | 'production' | 'staging'
    cache?: {
        enabled: boolean
        ttl: number // seconds
    }
}

export interface PaginationOptions {
    page?: number
    limit?: number
    offset?: number
}

export interface SortOptions {
    field: string
    direction: 'asc' | 'desc'
}

export interface FilterOptions {
    [key: string]: any
}

export interface ServiceResponse<T> {
    data: T
    success: boolean
    error?: string
    meta?: {
        total?: number
        page?: number
        limit?: number
        hasMore?: boolean
    }
}

// Article types
export interface ArticleFilters extends FilterOptions {
    status?: 'draft' | 'published' | 'archived'
    categoryId?: string
    categorySlug?: string
    authorId?: string
    authorSlug?: string
    tag?: string
    publishedAfter?: string
    publishedBefore?: string
    search?: string
    featured?: boolean
}

export interface ArticleWithRelations {
    id: string
    title: string
    slug: string
    excerpt: string | null
    content: string | null
    coverImage: string | null
    status: 'draft' | 'published' | 'archived' | 'scheduled'
    publishedAt: string | null
    scheduledAt: string | null
    websiteId: string
    categoryId: string | null
    authorId: string | null
    tags: string | null
    seoId: string | null
    articleType: string
    customData: string | null
    createdAt: string
    updatedAt: string

    // Relations - matching feature schema exactly
    seo: {
        id: string
        metaTitle: string | null
        metaDescription: string | null
        ogImage: string | null
        ogTitle: string | null
        ogDescription: string | null
        twitterCard: string | null
        twitterSite: string | null
        twitterCreator: string | null
        twitterImage: string | null
        canonicalUrl: string | null
        noIndex: boolean
        noFollow: boolean
        schema: string | null
        customMeta: string | null
        createdAt: string
        updatedAt: string
    } | null

    category: {
        id: string
        name: string
        slug: string
        description: string | null
        color: string | null
        image: string | null
        categoryType: string
        customData: string | null
        websiteId: string
        createdAt: string
        updatedAt: string
    } | null

    author: {
        id: string
        name: string
        email: string | null
        bio: string | null
        avatar: string | null
        social: string | null
        slug: string
        createdBy: string
        websiteId: string
        createdAt: string
        updatedAt: string
    } | null

    // Computed fields
    parsedTags: string[]
    readingTime?: number
}

// Category types
export interface CategoryWithStats {
    id: string
    name: string
    slug: string
    description: string | null
    color: string | null
    createdAt: string
    updatedAt: string
    articlesCount?: number
}

// Author types
export interface AuthorWithStats {
    id: string
    name: string
    slug: string
    email: string | null
    bio: string | null
    avatar: string | null
    socialLinks: string | null
    createdAt: string
    updatedAt: string
    articlesCount?: number
}

// Page types
export interface PageWithSeo {
    id: string
    title: string
    slug: string
    excerpt: string | null
    content: string | null
    status: 'draft' | 'published'
    createdAt: string
    updatedAt: string
    seoId: string | null

    seo?: {
        id: string
        metaTitle: string | null
        metaDescription: string | null
        ogImage: string | null
        ogTitle: string | null
        ogDescription: string | null
        twitterCard: string | null
        twitterSite: string | null
        twitterCreator: string | null
        twitterImage: string | null
        canonicalUrl: string | null
        noIndex: boolean
        noFollow: boolean
        schema: string | null
        customMeta: string | null
    } | null
}

// Website config types - matching feature schema structure
export interface WebsiteConfig {
    seo: {
        title: string
        description: string
        keywords: string[]
        ogType: string
        ogImage?: string
        twitterCard: string
    }
    general: {
        name: string
        title: string
        description: string
        url?: string
        favicon: string
        logo: {
            title: string
            subtitle?: string
            imageUrl?: string
        }
    }
    theme: {
        primary: string
        secondary: string
        accent: string
        background: string
        surface: string
        text: {
            primary: string
            secondary: string
            muted: string
        }
        border: string
        success: string
        warning: string
        error: string
    }
    navigation: {
        headerNavigation: Array<{
            label: string
            url: string
            type: 'internal' | 'external'
            target: string
            order: number
        }>
        footerNavigation: Array<{
            label: string
            url: string
            type: 'internal' | 'external'
            target: string
            order: number
        }>
    }
    social: {
        platforms: Array<{
            platform: string
            url: string
            icon: string
        }>
    }
    analytics?: {
        googleAnalytics?: string
        facebookPixel?: string
        hotjarId?: string
        enabled?: boolean
    }
    features?: {
        comments?: boolean
        newsletter?: boolean
        search?: boolean
        darkMode?: boolean
        multiLanguage?: boolean
        [key: string]: boolean | undefined
    }
}