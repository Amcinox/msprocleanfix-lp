import type { ServiceResponse } from '../types'
import type { UsePromptlyService } from '../index'

export interface SEOMetadata {
    title: string
    description: string
    keywords?: string[]
    canonicalUrl?: string
    noIndex?: boolean
    noFollow?: boolean
    ogImage?: string
    ogTitle?: string
    ogDescription?: string
    twitterCard?: string
    twitterSite?: string
    twitterCreator?: string
    twitterImage?: string
    structuredData?: Record<string, any>
}

export class SeoService {
    constructor(private service: UsePromptlyService) { }

    /**
     * Generate comprehensive SEO metadata for articles
     */
    async generateArticleSEO(articleId: string): Promise<ServiceResponse<SEOMetadata>> {
        try {
            const article = await this.service.articles.getArticleById(articleId)

            if (!article.success || !article.data) {
                return {
                    success: false,
                    data: {} as SEOMetadata,
                    error: 'Article not found'
                }
            }

            const articleData = article.data
            const websiteConfig = await this.service.websiteConfig.getWebsiteConfig()


            // Use SEO data if available, otherwise fallback to article data
            const metadata: SEOMetadata = {
                title: articleData.seo?.metaTitle || articleData.title,
                description: articleData.seo?.metaDescription ||
                    articleData.excerpt ||
                    `Read this insightful article: ${articleData.title}`,
                canonicalUrl: articleData.seo?.canonicalUrl || undefined,
                noIndex: articleData.seo?.noIndex,
                noFollow: articleData.seo?.noFollow,
                ogImage: articleData.seo?.ogImage || articleData.coverImage || undefined,
                ogTitle: articleData.seo?.ogTitle || articleData.title,
                ogDescription: articleData.seo?.ogDescription || articleData.excerpt || undefined,
                twitterCard: articleData.seo?.twitterCard || 'summary_large_image',
                twitterSite: articleData.seo?.twitterSite || websiteConfig.data?.social?.platforms?.find(p => p.platform === 'twitter')?.url,
                twitterCreator: articleData.seo?.twitterCreator || undefined,
                twitterImage: articleData.seo?.twitterImage || articleData.seo?.ogImage || articleData.coverImage || undefined,
            }

            // Add keywords from title, category, author, and tags
            const keywords = [
                articleData.title.toLowerCase().split(' '),
                articleData.author?.name,
                articleData.category?.name,
                'article',
                'blog post'
            ].flat().filter(Boolean) as string[]

            // Parse tags if available
            if (articleData.tags) {
                try {
                    const parsedTags = JSON.parse(articleData.tags)
                    if (Array.isArray(parsedTags)) {
                        keywords.push(...parsedTags)
                    }
                } catch {
                    // Invalid JSON tags
                }
            }

            metadata.keywords = Array.from(new Set(keywords)) // Remove duplicates

            // Generate structured data
            metadata.structuredData = await this.generateArticleStructuredData(articleData)

            return {
                success: true,
                data: metadata
            }

        } catch (error) {
            return {
                success: false,
                data: {} as SEOMetadata,
                error: error instanceof Error ? error.message : 'Failed to generate article SEO'
            }
        }
    }

    /**
     * Generate comprehensive SEO metadata for pages
     */
    async generatePageSEO(pageId: string): Promise<ServiceResponse<SEOMetadata>> {
        try {
            const page = await this.service.pages.getPageById(pageId)

            if (!page.success || !page.data) {
                return {
                    success: false,
                    data: {} as SEOMetadata,
                    error: 'Page not found'
                }
            }

            const pageData = page.data
            const websiteConfig = await this.service.websiteConfig.getWebsiteConfig()

            // Use SEO data if available, otherwise fallback to page data
            const metadata: SEOMetadata = {
                title: pageData.seo?.metaTitle || pageData.title,
                description: pageData.seo?.metaDescription ||
                    pageData.excerpt ||
                    `Learn more about ${pageData.title}`,
                canonicalUrl: pageData.seo?.canonicalUrl || undefined,
                noIndex: pageData.seo?.noIndex,
                noFollow: pageData.seo?.noFollow,
                ogImage: pageData.seo?.ogImage || undefined,
                ogTitle: pageData.seo?.ogTitle || pageData.title,
                ogDescription: pageData.seo?.ogDescription || pageData.excerpt || undefined,
                twitterCard: pageData.seo?.twitterCard || 'summary_large_image',
                twitterSite: pageData.seo?.twitterSite || websiteConfig.data?.social?.platforms?.find(p => p.platform === 'twitter')?.url,
                twitterCreator: pageData.seo?.twitterCreator || undefined,
                twitterImage: pageData.seo?.twitterImage || pageData.seo?.ogImage || undefined,
            }

            // Add keywords from title
            const keywords = [
                pageData.title.toLowerCase().split(' '),
                'page',
                'content'
            ].flat().filter(Boolean)

            metadata.keywords = Array.from(new Set(keywords))

            // Generate structured data
            metadata.structuredData = await this.generatePageStructuredData(pageData)

            return {
                success: true,
                data: metadata
            }

        } catch (error) {
            return {
                success: false,
                data: {} as SEOMetadata,
                error: error instanceof Error ? error.message : 'Failed to generate page SEO'
            }
        }
    }

    /**
     * Generate structured data for articles
     */
    private async generateArticleStructuredData(article: any): Promise<Record<string, any>> {
        const websiteConfig = await this.service.websiteConfig.getWebsiteConfig()
        const siteName = websiteConfig.data?.general?.name || 'Website'
        const baseUrl = websiteConfig.data?.general?.url || ''

        // Use custom schema from SEO table if available
        if (article.seo?.schema) {
            try {
                const customSchema = JSON.parse(article.seo.schema)
                return customSchema
            } catch {
                // Invalid JSON schema, fall back to generated
            }
        }

        const structuredData: any = {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": article.seo?.metaTitle || article.title,
            "description": article.seo?.metaDescription || article.excerpt || `Read this insightful article: ${article.title}`,
            "url": `${baseUrl}/articles/${article.slug}`,
            "datePublished": article.publishedAt,
            "dateModified": article.updatedAt,
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": `${baseUrl}/articles/${article.slug}`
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

        // Add author information
        if (article.author) {
            structuredData.author = {
                "@type": "Person",
                "name": article.author.name,
                "url": `${baseUrl}/authors/${article.author.slug}`,
                ...(article.author.avatar ? { "image": article.author.avatar } : {}),
                ...(article.author.bio ? { "description": article.author.bio } : {})
            }
        }

        // Add category information
        if (article.category) {
            structuredData.articleSection = article.category.name
            structuredData.about = {
                "@type": "Thing",
                "name": article.category.name,
                ...(article.category.description ? { "description": article.category.description } : {})
            }
        }

        // Add image
        const imageUrl = article.seo?.ogImage || article.coverImage
        if (imageUrl) {
            structuredData.image = {
                "@type": "ImageObject",
                "url": imageUrl,
                "width": 1200,
                "height": 630
            }
        }

        // Add keywords from tags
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

        return structuredData
    }

    /**
     * Generate structured data for pages
     */
    private async generatePageStructuredData(page: any): Promise<Record<string, any>> {
        const websiteConfig = await this.service.websiteConfig.getWebsiteConfig()
        const siteName = websiteConfig.data?.general?.name || 'Website'
        const baseUrl = websiteConfig.data?.general?.url || ''

        // Use custom schema from SEO table if available
        if (page.seo?.schema) {
            try {
                const customSchema = JSON.parse(page.seo.schema)
                return customSchema
            } catch {
                // Invalid JSON schema, fall back to generated
            }
        }

        const structuredData = {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": page.seo?.metaTitle || page.title,
            "description": page.seo?.metaDescription || page.excerpt || `Learn more about ${page.title}`,
            "url": `${baseUrl}/${page.slug}`,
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
            (structuredData as any).image = {
                "@type": "ImageObject",
                "url": page.seo.ogImage,
                "width": 1200,
                "height": 630
            }
        }

        return structuredData
    }

    /**
     * Generate sitemap data for SEO
     */
    async generateSitemapData(): Promise<ServiceResponse<Array<{
        url: string
        lastModified: string
        changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
        priority: number
    }>>> {
        try {
            const websiteConfig = await this.service.websiteConfig.getWebsiteConfig()
            const baseUrl = websiteConfig.data?.general?.url || ''

            const sitemapEntries = []

            // Add articles
            const articles = await this.service.articles.getArticles({
                filters: { status: 'published' },
                pagination: { limit: 1000 }, // Get all published articles
                includeRelations: false
            })

            if (articles.success) {
                for (const article of articles.data) {
                    // Skip if marked as noIndex
                    if (article.seo?.noIndex) continue

                    sitemapEntries.push({
                        url: `${baseUrl}/articles/${article.slug}`,
                        lastModified: article.updatedAt,
                        changeFrequency: 'weekly' as const,
                        priority: 0.7
                    })
                }
            }

            // Add pages
            const pages = await this.service.pages.getSitemapPages()

            if (pages.success) {
                for (const page of pages.data) {
                    sitemapEntries.push({
                        url: `${baseUrl}/${page.slug}`,
                        lastModified: page.updatedAt,
                        changeFrequency: 'monthly' as const,
                        priority: 0.6
                    })
                }
            }

            // Add category pages
            const categories = await this.service.categories.getCategories({
                includeStats: false,
                pagination: { limit: 100 }
            })

            if (categories.success) {
                for (const category of categories.data) {
                    sitemapEntries.push({
                        url: `${baseUrl}/categories/${category.slug}`,
                        lastModified: category.updatedAt,
                        changeFrequency: 'weekly' as const,
                        priority: 0.5
                    })
                }
            }

            // Add author pages
            const authors = await this.service.authors.getAuthors({
                includeStats: false,
                pagination: { limit: 100 }
            })

            if (authors.success) {
                for (const author of authors.data) {
                    sitemapEntries.push({
                        url: `${baseUrl}/authors/${author.slug}`,
                        lastModified: author.updatedAt,
                        changeFrequency: 'monthly' as const,
                        priority: 0.4
                    })
                }
            }

            // Sort by priority and last modified
            sitemapEntries.sort((a, b) => {
                if (a.priority !== b.priority) {
                    return b.priority - a.priority
                }
                return new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime()
            })

            return {
                success: true,
                data: sitemapEntries
            }

        } catch (error) {
            return {
                success: false,
                data: [],
                error: error instanceof Error ? error.message : 'Failed to generate sitemap data'
            }
        }
    }

    /**
     * Validate SEO metadata for completeness and best practices
     */
    validateSEO(metadata: SEOMetadata): {
        isValid: boolean
        warnings: string[]
        errors: string[]
    } {
        const warnings: string[] = []
        const errors: string[] = []

        // Title validation
        if (!metadata.title) {
            errors.push('Title is required')
        } else if (metadata.title.length < 30) {
            warnings.push('Title is shorter than recommended (30+ characters)')
        } else if (metadata.title.length > 60) {
            warnings.push('Title is longer than recommended (60 characters max)')
        }

        // Description validation
        if (!metadata.description) {
            errors.push('Description is required')
        } else if (metadata.description.length < 120) {
            warnings.push('Description is shorter than recommended (120+ characters)')
        } else if (metadata.description.length > 160) {
            warnings.push('Description is longer than recommended (160 characters max)')
        }

        // Keywords validation
        if (!metadata.keywords || metadata.keywords.length === 0) {
            warnings.push('No keywords specified')
        } else if (metadata.keywords.length > 10) {
            warnings.push('Too many keywords (10 max recommended)')
        }

        // Open Graph validation
        if (!metadata.ogImage) {
            warnings.push('No Open Graph image specified')
        }

        // Twitter validation
        if (!metadata.twitterCard) {
            warnings.push('No Twitter Card type specified')
        }

        return {
            isValid: errors.length === 0,
            warnings,
            errors
        }
    }
}