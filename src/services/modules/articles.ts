import { z } from 'zod'
import type { UsePromptlyService } from '../index'
import type {
    ServiceResponse,
    ArticleFilters,
    ArticleWithRelations,
    PaginationOptions,
    SortOptions
} from '../types'

// Validation schemas
const slugSchema = z.string().min(1, 'Slug is required')

export class ArticlesService {
    constructor(private service: UsePromptlyService) { }

    /**
 * Get articles with raw params validation (used by actions)
 */
    async getArticlesFromRaw(rawParams: unknown): Promise<ServiceResponse<ArticleWithRelations[]>> {
        // Create a basic validation schema for client params
        const clientParamsSchema = z.object({
            page: z.number().min(1).default(1),
            limit: z.number().min(1).max(100).default(12),
            sortBy: z.enum(['publishedAt', 'createdAt', 'title']).default('publishedAt'),
            sortOrder: z.enum(['asc', 'desc']).default('desc'),
            categorySlug: z.string().optional(),
            authorSlug: z.string().optional(),
            search: z.string().optional(),
            tags: z.array(z.string()).optional(),
            publishedAfter: z.string().optional(),
            publishedBefore: z.string().optional(),
        }).default({})

        const params = clientParamsSchema.parse(rawParams || {})

        // Build service request
        const filters: ArticleFilters = {}
        if (params.search) filters.search = params.search
        if (params.categorySlug) filters.categorySlug = params.categorySlug
        if (params.authorSlug) filters.authorSlug = params.authorSlug
        if (params.tags?.length) filters.tag = params.tags.join(',') // Assuming comma-separated tags
        if (params.publishedAfter) filters.publishedAfter = params.publishedAfter
        if (params.publishedBefore) filters.publishedBefore = params.publishedBefore

        // Call the main getArticles method with processed options
        const options = {
            pagination: { page: params.page, limit: params.limit },
            sort: { field: params.sortBy, direction: params.sortOrder },
            filters,
            includeRelations: true
        }

        // Inline the logic to avoid method visibility issues
        try {
            // Build the SQL query dynamically based on filters  
            let sql = `
        SELECT 
          a.id, a.title, a.slug, a.excerpt, a.content, a.coverImage,
          a.status, a.publishedAt, a.createdAt, a.updatedAt, a.categoryId, a.authorId, a.seoId
      `

            // Add relations if requested
            sql += `,
          auth.id as author_id, auth.name as author_name, auth.slug as author_slug,
          auth.email as author_email, auth.bio as author_bio, auth.avatar as author_avatar,
          auth.createdAt as author_created_at, auth.updatedAt as author_updated_at,
          
          cat.id as category_id, cat.name as category_name, cat.slug as category_slug,
          cat.description as category_description, cat.color as category_color,
          cat.createdAt as category_created_at, cat.updatedAt as category_updated_at,
          
          seo.id as seo_id, seo.metaTitle, seo.metaDescription, seo.ogImage,
          seo.ogTitle, seo.ogDescription, seo.twitterCard, seo.twitterSite,
          seo.twitterCreator, seo.twitterImage, seo.canonicalUrl, seo.noIndex,
          seo.noFollow, seo.schema, seo.customMeta,
          seo.createdAt as seo_created_at, seo.updatedAt as seo_updated_at
        `

            sql += ' FROM articles a'
            sql += `
          LEFT JOIN authors auth ON a.authorId = auth.id
          LEFT JOIN categories cat ON a.categoryId = cat.id
          LEFT JOIN seo seo ON a.seoId = seo.id
        `

            // Build WHERE clause
            const whereConditions: string[] = []
            const queryParams: any[] = []

            // Website scoping
            whereConditions.push('a.websiteId = ?')
            queryParams.push(this.service.getConfig().websiteId)

            // Status filter
            whereConditions.push('a.status = ?')
            queryParams.push('published')

            if (options.filters.search) {
                whereConditions.push('(a.title LIKE ? OR a.excerpt LIKE ? OR a.content LIKE ?)')
                const searchTerm = `%${options.filters.search}%`
                queryParams.push(searchTerm, searchTerm, searchTerm)
            }

            if (options.filters.categorySlug) {
                whereConditions.push('cat.slug = ?')
                queryParams.push(options.filters.categorySlug)
            }

            if (options.filters.authorSlug) {
                whereConditions.push('auth.slug = ?')
                queryParams.push(options.filters.authorSlug)
            }

            if (whereConditions.length > 0) {
                sql += ' WHERE ' + whereConditions.join(' AND ')
            }

            // Add ORDER BY
            sql += ` ORDER BY a.${options.sort?.field} ${options.sort?.direction}`

            // Add LIMIT and OFFSET
            if (options.pagination) {
                const offset = ((options.pagination.page || 1) - 1) * (options.pagination.limit || 10)
                sql += ` LIMIT ? OFFSET ?`
                queryParams.push(options.pagination.limit, offset)
            }

            // Execute query
            const result = await this.service.query<any>(sql, queryParams)

            if (!result.success) {
                return result as ServiceResponse<ArticleWithRelations[]>
            }

            // Transform the flat result into structured objects
            const articles: ArticleWithRelations[] = result.data.map(row => {
                const article: ArticleWithRelations = {
                    id: row.id,
                    title: row.title,
                    slug: row.slug,
                    excerpt: row.excerpt,
                    content: row.content,
                    coverImage: row.coverImage,
                    status: row.status,
                    publishedAt: row.publishedAt,
                    scheduledAt: null,
                    websiteId: this.service.getConfig().websiteId,
                    categoryId: row.categoryId,
                    authorId: row.authorId,
                    tags: row.tags,
                    seoId: row.seoId,
                    articleType: 'article',
                    customData: null,
                    createdAt: row.createdAt,
                    updatedAt: row.updatedAt,
                    // Always include relations (either populated or null)
                    author: row.author_id ? {
                        id: row.author_id,
                        name: row.author_name,
                        email: row.author_email,
                        bio: row.author_bio,
                        avatar: row.author_avatar,
                        social: null,
                        slug: row.author_slug,
                        createdBy: row.author_id,
                        websiteId: this.service.getConfig().websiteId,
                        createdAt: row.author_created_at || new Date().toISOString(),
                        updatedAt: row.author_updated_at || new Date().toISOString(),
                    } : null,
                    category: row.category_id ? {
                        id: row.category_id,
                        name: row.category_name,
                        slug: row.category_slug,
                        description: row.category_description,
                        color: row.category_color,
                        image: null,
                        categoryType: 'default',
                        customData: null,
                        websiteId: this.service.getConfig().websiteId,
                        createdAt: row.category_created_at || new Date().toISOString(),
                        updatedAt: row.category_updated_at || new Date().toISOString(),
                    } : null,
                    seo: row.seo_id ? {
                        id: row.seo_id,
                        metaTitle: row.metaTitle,
                        metaDescription: row.metaDescription,
                        ogImage: row.ogImage,
                        ogTitle: row.ogTitle,
                        ogDescription: row.ogDescription,
                        twitterCard: row.twitterCard,
                        twitterSite: row.twitterSite,
                        twitterCreator: row.twitterCreator,
                        twitterImage: row.twitterImage,
                        canonicalUrl: row.canonicalUrl,
                        noIndex: Boolean(row.noIndex),
                        noFollow: Boolean(row.noFollow),
                        schema: row.schema,
                        customMeta: row.customMeta,
                        createdAt: row.seo_created_at || new Date().toISOString(),
                        updatedAt: row.seo_updated_at || new Date().toISOString(),
                    } : null,
                    // Computed fields
                    parsedTags: row.tags ? JSON.parse(row.tags) : [],
                    readingTime: row.content ? this.calculateReadingTime(row.content) : undefined,
                }

                return article
            })

            return {
                success: true,
                data: articles,
                meta: {
                    page: options.pagination?.page || 1,
                    limit: options.pagination?.limit || 10,
                    total: articles.length // TODO: Get actual count
                }
            }
        } catch (error) {
            return {
                success: false,
                data: [],
                error: error instanceof Error ? error.message : 'Unknown error occurred'
            }
        }
    }

    /**
     * Get articles with filtering, pagination and sorting
     */
    async getArticles(options: {
        filters?: ArticleFilters
        pagination?: PaginationOptions
        sort?: SortOptions
        includeRelations?: boolean
    } = {}): Promise<ServiceResponse<ArticleWithRelations[]>> {
        const {
            filters = {},
            pagination = { page: 1, limit: 10 },
            sort = { field: 'publishedAt', direction: 'desc' },
            includeRelations = true
        } = options

        try {
            // Build the SQL query dynamically based on filters
            let sql = `
        SELECT 
          a.id, a.title, a.slug, a.excerpt, a.content, a.coverImage,
          a.status, a.featured, a.readingTime, a.tags, a.publishedAt,
          a.createdAt, a.updatedAt, a.categoryId, a.authorId, a.seoId
      `

            // Add relations if requested
            if (includeRelations) {
                sql += `,
          auth.id as author_id, auth.name as author_name, auth.slug as author_slug,
          auth.email as author_email, auth.bio as author_bio, auth.avatar as author_avatar,
          
          cat.id as category_id, cat.name as category_name, cat.slug as category_slug,
          cat.description as category_description, cat.color as category_color,
          
          seo.id as seo_id, seo.metaTitle, seo.metaDescription, seo.ogImage,
          seo.ogTitle, seo.ogDescription, seo.twitterCard, seo.twitterSite,
          seo.twitterCreator, seo.twitterImage, seo.canonicalUrl, seo.noIndex,
          seo.noFollow, seo.schema, seo.customMeta
        `
            }

            sql += ' FROM articles a'

            if (includeRelations) {
                sql += `
          LEFT JOIN authors auth ON a.authorId = auth.id
          LEFT JOIN categories cat ON a.categoryId = cat.id
          LEFT JOIN seo seo ON a.seoId = seo.id
        `
            }

            // Build WHERE clause
            const whereConditions: string[] = []
            const params: any[] = []

            // Website filtering (important for multi-tenant)
            whereConditions.push('a.websiteId = ?')
            params.push(this.service.getConfig().websiteId)

            // Status filter
            if (filters.status) {
                whereConditions.push('a.status = ?')
                params.push(filters.status)
            }

            // Slug filter
            if ((filters as any).slug) {
                whereConditions.push('a.slug = ?')
                params.push((filters as any).slug)
            }

            // Category filters
            if (filters.categoryId) {
                whereConditions.push('a.categoryId = ?')
                params.push(filters.categoryId)
            }

            if (filters.categorySlug && includeRelations) {
                whereConditions.push('cat.slug = ?')
                params.push(filters.categorySlug)
            }

            // Author filters
            if (filters.authorId) {
                whereConditions.push('a.authorId = ?')
                params.push(filters.authorId)
            }

            if (filters.authorSlug && includeRelations) {
                whereConditions.push('auth.slug = ?')
                params.push(filters.authorSlug)
            }

            // Featured filter
            if (filters.featured !== undefined) {
                whereConditions.push('a.featured = ?')
                params.push(filters.featured ? 1 : 0)
            }

            // Date filters
            if (filters.publishedAfter) {
                whereConditions.push('a.publishedAt >= ?')
                params.push(filters.publishedAfter)
            }

            if (filters.publishedBefore) {
                whereConditions.push('a.publishedAt <= ?')
                params.push(filters.publishedBefore)
            }

            // Search filter
            if (filters.search) {
                whereConditions.push('(a.title LIKE ? OR a.excerpt LIKE ? OR a.content LIKE ?)')
                const searchTerm = `%${filters.search}%`
                params.push(searchTerm, searchTerm, searchTerm)
            }

            // Tag filter
            if (filters.tag) {
                whereConditions.push('a.tags LIKE ?')
                params.push(`%"${filters.tag}"%`)
            }

            if (whereConditions.length > 0) {
                sql += ' WHERE ' + whereConditions.join(' AND ')
            }

            // Add ORDER BY
            const sortField = sort.field === 'publishedAt' ? 'a.publishedAt' : `a.${sort.field}`
            sql += ` ORDER BY ${sortField} ${sort.direction.toUpperCase()}`

            // Add pagination
            const limit = Math.min(pagination.limit || 10, 100) // Max 100 items per page
            const offset = ((pagination.page || 1) - 1) * limit
            sql += ` LIMIT ${limit} OFFSET ${offset}`

            const result = await this.service.query<any>(sql, params)

            if (!result.success) {
                return result as ServiceResponse<ArticleWithRelations[]>
            }

            // Transform the flat result into structured objects
            const articles: ArticleWithRelations[] = result.data.map(row => {
                const article: ArticleWithRelations = {
                    id: row.id,
                    title: row.title,
                    slug: row.slug,
                    excerpt: row.excerpt,
                    content: row.content,
                    coverImage: row.coverImage,
                    status: row.status,
                    publishedAt: row.publishedAt,
                    scheduledAt: null, // TODO: Add to DB schema when needed
                    websiteId: this.service.getConfig().websiteId,
                    categoryId: row.categoryId,
                    authorId: row.authorId,
                    tags: row.tags,
                    seoId: row.seoId,
                    articleType: 'article', // Default value, TODO: make dynamic if needed
                    customData: null, // TODO: Add to DB schema when needed
                    createdAt: row.createdAt,
                    updatedAt: row.updatedAt,
                    // Always include relations (either populated or null)
                    author: (includeRelations && row.author_id) ? {
                        id: row.author_id,
                        name: row.author_name,
                        email: row.author_email,
                        bio: row.author_bio,
                        avatar: row.author_avatar,
                        social: null,
                        slug: row.author_slug,
                        createdBy: row.author_id,
                        websiteId: this.service.getConfig().websiteId,
                        createdAt: row.author_created_at || new Date().toISOString(),
                        updatedAt: row.author_updated_at || new Date().toISOString(),
                    } : null,
                    category: (includeRelations && row.category_id) ? {
                        id: row.category_id,
                        name: row.category_name,
                        slug: row.category_slug,
                        description: row.category_description,
                        color: row.category_color,
                        image: null,
                        categoryType: 'default',
                        customData: null,
                        websiteId: this.service.getConfig().websiteId,
                        createdAt: row.category_created_at || new Date().toISOString(),
                        updatedAt: row.category_updated_at || new Date().toISOString(),
                    } : null,
                    seo: (includeRelations && row.seo_id) ? {
                        id: row.seo_id,
                        metaTitle: row.metaTitle,
                        metaDescription: row.metaDescription,
                        ogImage: row.ogImage,
                        ogTitle: row.ogTitle,
                        ogDescription: row.ogDescription,
                        twitterCard: row.twitterCard,
                        twitterSite: row.twitterSite,
                        twitterCreator: row.twitterCreator,
                        twitterImage: row.twitterImage,
                        canonicalUrl: row.canonicalUrl,
                        noIndex: Boolean(row.noIndex),
                        noFollow: Boolean(row.noFollow),
                        schema: row.schema,
                        customMeta: row.customMeta,
                        createdAt: row.seo_created_at || new Date().toISOString(),
                        updatedAt: row.seo_updated_at || new Date().toISOString(),
                    } : null,
                    // Computed fields
                    parsedTags: row.tags ? JSON.parse(row.tags) : [],
                    readingTime: row.content ? this.calculateReadingTime(row.content) : undefined,
                }

                return article
            })

            // Get total count for pagination
            const countSql = `
        SELECT COUNT(*) as total 
        FROM articles a 
        ${includeRelations ? `
          LEFT JOIN authors auth ON a.authorId = auth.id
          LEFT JOIN categories cat ON a.categoryId = cat.id
        ` : ''}
        ${whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : ''}
      `

            const countResult = await this.service.queryFirst<{ total: number }>(
                countSql,
                params.slice(0, whereConditions.length) // Only use params for WHERE conditions
            )

            const total = countResult.success ? (countResult.data?.total || 0) : 0
            const hasMore = offset + articles.length < total

            return {
                success: true,
                data: articles,
                meta: {
                    total,
                    page: pagination.page || 1,
                    limit,
                    hasMore
                }
            }

        } catch (error) {
            return {
                success: false,
                data: [],
                error: error instanceof Error ? error.message : 'Failed to fetch articles'
            }
        }
    }

    /**
     * Get a single article by slug with all relations
     * @throws Error if slug is invalid or database error occurs
     * @returns ArticleWithRelations or null if not found
     */
    async getArticleBySlug(rawSlug: unknown): Promise<ArticleWithRelations | null> {
        // Validate input - throw error if invalid
        const slug = slugSchema.parse(rawSlug)

        const cacheKey = `article:slug:${slug}`

        const result = await this.service.getOrSetCache(cacheKey, async () => {
            // Direct SQL query for better performance
            const sql = `
                SELECT 
                    a.id, a.title, a.slug, a.excerpt, a.content, a.coverImage,
                    a.status, a.publishedAt, a.createdAt, a.updatedAt, a.categoryId, a.authorId, a.seoId, a.tags,
                    
                    auth.id as author_id, auth.name as author_name, auth.slug as author_slug,
                    auth.email as author_email, auth.bio as author_bio, auth.avatar as author_avatar,
                    auth.createdAt as author_created_at, auth.updatedAt as author_updated_at,
                    
                    cat.id as category_id, cat.name as category_name, cat.slug as category_slug,
                    cat.description as category_description, cat.color as category_color,
                    cat.createdAt as category_created_at, cat.updatedAt as category_updated_at,
                    
                    seo.id as seo_id, seo.metaTitle, seo.metaDescription, seo.ogImage,
                    seo.ogTitle, seo.ogDescription, seo.twitterCard, seo.twitterSite,
                    seo.twitterCreator, seo.twitterImage, seo.canonicalUrl, seo.noIndex,
                    seo.noFollow, seo.schema, seo.customMeta,
                    seo.createdAt as seo_created_at, seo.updatedAt as seo_updated_at
                FROM articles a
                LEFT JOIN authors auth ON a.authorId = auth.id
                LEFT JOIN categories cat ON a.categoryId = cat.id
                LEFT JOIN seo seo ON a.seoId = seo.id
                WHERE a.slug = ? AND a.websiteId = ? AND a.status = ?
            `

            const params = [slug, this.service.getConfig().websiteId, 'published']
            const queryResult = await this.service.queryFirst<any>(sql, params)

            if (!queryResult.success || !queryResult.data || !queryResult.data.id) {
                return null
            }

            const result = queryResult.data

            const article: ArticleWithRelations = {
                id: result.id,
                title: result.title,
                slug: result.slug,
                excerpt: result.excerpt,
                content: result.content,
                coverImage: result.coverImage,
                status: result.status,
                publishedAt: result.publishedAt,
                scheduledAt: null,
                websiteId: this.service.getConfig().websiteId,
                categoryId: result.categoryId,
                authorId: result.authorId,
                tags: result.tags,
                seoId: result.seoId,
                articleType: 'article',
                customData: null,
                createdAt: result.createdAt,
                updatedAt: result.updatedAt,
                // Relations
                author: result.author_id ? {
                    id: result.author_id,
                    name: result.author_name,
                    email: result.author_email,
                    bio: result.author_bio,
                    avatar: result.author_avatar,
                    social: null,
                    slug: result.author_slug,
                    createdBy: result.author_id,
                    websiteId: this.service.getConfig().websiteId,
                    createdAt: result.author_created_at || new Date().toISOString(),
                    updatedAt: result.author_updated_at || new Date().toISOString(),
                } : null,
                category: result.category_id ? {
                    id: result.category_id,
                    name: result.category_name,
                    slug: result.category_slug,
                    description: result.category_description,
                    color: result.category_color,
                    image: null,
                    categoryType: 'default',
                    customData: null,
                    websiteId: this.service.getConfig().websiteId,
                    createdAt: result.category_created_at || new Date().toISOString(),
                    updatedAt: result.category_updated_at || new Date().toISOString(),
                } : null,
                seo: result.seo_id ? {
                    id: result.seo_id,
                    metaTitle: result.metaTitle,
                    metaDescription: result.metaDescription,
                    ogImage: result.ogImage,
                    ogTitle: result.ogTitle,
                    ogDescription: result.ogDescription,
                    twitterCard: result.twitterCard,
                    twitterSite: result.twitterSite,
                    twitterCreator: result.twitterCreator,
                    twitterImage: result.twitterImage,
                    canonicalUrl: result.canonicalUrl,
                    noIndex: Boolean(result.noIndex),
                    noFollow: Boolean(result.noFollow),
                    schema: result.schema,
                    customMeta: result.customMeta,
                    createdAt: result.seo_created_at || new Date().toISOString(),
                    updatedAt: result.seo_updated_at || new Date().toISOString(),
                } : null,
                // Computed fields
                parsedTags: result.tags ? JSON.parse(result.tags) : [],
                readingTime: result.content ? this.calculateReadingTime(result.content) : undefined,
            }

            return article
        })

        if (!result.success) {
            throw new Error(result.error || 'Failed to fetch article')
        }

        return result.data
    }

    /**
     * Get a single article by ID with all relations
     */
    async getArticleById(id: string): Promise<ServiceResponse<ArticleWithRelations | null>> {
        const cacheKey = `article:id:${id}`

        return this.service.getOrSetCache(cacheKey, async () => {
            const sql = `
        SELECT 
          a.id, a.title, a.slug, a.excerpt, a.content, a.coverImage,
          a.status, a.featured, a.readingTime, a.tags, a.publishedAt,
          a.createdAt, a.updatedAt, a.categoryId, a.authorId, a.seoId,
          
          auth.id as author_id, auth.name as author_name, auth.slug as author_slug,
          auth.email as author_email, auth.bio as author_bio, auth.avatar as author_avatar,
          
          cat.id as category_id, cat.name as category_name, cat.slug as category_slug,
          cat.description as category_description, cat.color as category_color,
          
          seo.id as seo_id, seo.metaTitle, seo.metaDescription, seo.ogImage,
          seo.ogTitle, seo.ogDescription, seo.twitterCard, seo.twitterSite,
          seo.twitterCreator, seo.twitterImage, seo.canonicalUrl, seo.noIndex,
          seo.noFollow, seo.schema, seo.customMeta
        FROM articles a
        LEFT JOIN authors auth ON a.authorId = auth.id
        LEFT JOIN categories cat ON a.categoryId = cat.id
        LEFT JOIN seo seo ON a.seoId = seo.id
        WHERE a.id = ? AND a.websiteId = ?
      `

            const result = await this.service.queryFirst<any>(sql, [id, this.service.getConfig().websiteId])

            if (!result.success || !result.data) {
                return null
            }

            const row = result.data
            const article: ArticleWithRelations = {
                id: row.id,
                title: row.title,
                slug: row.slug,
                excerpt: row.excerpt,
                content: row.content,
                coverImage: row.coverImage,
                status: row.status,
                publishedAt: row.publishedAt,
                scheduledAt: null, // TODO: Add to DB schema when needed
                websiteId: this.service.getConfig().websiteId,
                categoryId: row.categoryId,
                authorId: row.authorId,
                tags: row.tags,
                seoId: row.seoId,
                articleType: 'article', // Default value
                customData: null, // TODO: Add to DB schema when needed
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
                // Relations - always provided, either with data or null
                author: row.author_id ? {
                    id: row.author_id,
                    name: row.author_name,
                    email: row.author_email,
                    bio: row.author_bio,
                    avatar: row.author_avatar,
                    social: null, // TODO: Add to DB schema when needed
                    slug: row.author_slug,
                    createdBy: row.author_id, // Assuming self-created for now
                    websiteId: this.service.getConfig().websiteId,
                    createdAt: row.author_created_at || new Date().toISOString(),
                    updatedAt: row.author_updated_at || new Date().toISOString(),
                } : null,
                category: row.category_id ? {
                    id: row.category_id,
                    name: row.category_name,
                    slug: row.category_slug,
                    description: row.category_description,
                    color: row.category_color,
                    image: null, // TODO: Add to DB schema when needed
                    categoryType: 'default',
                    customData: null, // TODO: Add to DB schema when needed
                    websiteId: this.service.getConfig().websiteId,
                    createdAt: row.category_created_at || new Date().toISOString(),
                    updatedAt: row.category_updated_at || new Date().toISOString(),
                } : null,
                seo: row.seo_id ? {
                    id: row.seo_id,
                    metaTitle: row.metaTitle,
                    metaDescription: row.metaDescription,
                    ogImage: row.ogImage,
                    ogTitle: row.ogTitle,
                    ogDescription: row.ogDescription,
                    twitterCard: row.twitterCard,
                    twitterSite: row.twitterSite,
                    twitterCreator: row.twitterCreator,
                    twitterImage: row.twitterImage,
                    canonicalUrl: row.canonicalUrl,
                    noIndex: Boolean(row.noIndex),
                    noFollow: Boolean(row.noFollow),
                    schema: row.schema,
                    customMeta: row.customMeta,
                    createdAt: row.seo_created_at || new Date().toISOString(),
                    updatedAt: row.seo_updated_at || new Date().toISOString(),
                } : null,
                // Computed fields
                parsedTags: row.tags ? JSON.parse(row.tags) : [],
                readingTime: row.content ? this.calculateReadingTime(row.content) : undefined,
            }

            return article
        })
    }

    /**
     * Calculate reading time for article content
     */
    private calculateReadingTime(content: string): number {
        const wordsPerMinute = 200;
        const words = content.split(/\s+/).length;
        return Math.ceil(words / wordsPerMinute);
    }

    /**
     * Get featured articles
     */
    async getFeaturedArticles(limit: number = 5): Promise<ServiceResponse<ArticleWithRelations[]>> {
        return this.getArticles({
            filters: {
                featured: true,
                status: 'published'
            },
            pagination: { limit },
            sort: { field: 'publishedAt', direction: 'desc' },
            includeRelations: true
        })
    }

    /**
     * Get related articles based on category and tags
     */
    async getRelatedArticles(
        articleId: string,
        limit: number = 3
    ): Promise<ServiceResponse<ArticleWithRelations[]>> {
        const cacheKey = `related-articles:${articleId}:${limit}`

        return this.service.getOrSetCache(cacheKey, async () => {
            // First get the source article
            const sourceResult = await this.getArticleById(articleId)
            if (!sourceResult.success || !sourceResult.data) {
                throw new Error('Source article not found')
            }

            const sourceArticle = sourceResult.data

            // Build filters for related articles
            const filters: ArticleFilters = {
                status: 'published'
            }

            // Prefer same category
            if (sourceArticle.categoryId) {
                filters.categoryId = sourceArticle.categoryId
            }

            const result = await this.getArticles({
                filters,
                pagination: { limit: limit + 5 }, // Get extra to filter out source
                sort: { field: 'publishedAt', direction: 'desc' },
                includeRelations: true
            })

            if (!result.success) {
                throw new Error(result.error || 'Failed to fetch related articles')
            }

            // Filter out the source article and limit results
            const relatedArticles = result.data
                .filter(article => article.id !== articleId)
                .slice(0, limit)

            return relatedArticles
        })
    }

    /**
     * Search articles with full-text search capabilities
     */
    async searchArticles(
        query: string,
        options: {
            pagination?: PaginationOptions
            filters?: Partial<ArticleFilters>
        } = {}
    ): Promise<ServiceResponse<ArticleWithRelations[]>> {
        return this.getArticles({
            filters: {
                ...options.filters,
                search: query,
                status: 'published'
            },
            pagination: options.pagination,
            sort: { field: 'publishedAt', direction: 'desc' },
            includeRelations: true
        })
    }


}