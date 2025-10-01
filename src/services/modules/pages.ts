import type {
    PageWithSeo,
    PaginationOptions,
    SortOptions,
    ServiceResponse
} from '../types'
import type { UsePromptlyService } from '../index'

export class PagesService {
    constructor(private service: UsePromptlyService) { }

    /**
     * Get pages with SEO data and filtering
     */
    async getPages(options: {
        pagination?: PaginationOptions
        sort?: SortOptions
        includeContent?: boolean
        status?: 'draft' | 'published'
        search?: string
    } = {}): Promise<ServiceResponse<PageWithSeo[]>> {
        const {
            pagination = { page: 1, limit: 20 },
            sort = { field: 'updatedAt', direction: 'desc' },
            includeContent = false,
            status = 'published',
            search
        } = options

        try {
            let sql = `
        SELECT 
          p.id, p.title, p.slug, p.excerpt, 
          ${includeContent ? 'p.content,' : 'NULL as content,'}
          p.status, p.createdAt, p.updatedAt, p.seoId,
          
          seo.id as seo_id, seo.metaTitle, seo.metaDescription, seo.ogImage,
          seo.ogTitle, seo.ogDescription, seo.twitterCard, seo.twitterSite,
          seo.twitterCreator, seo.twitterImage, seo.canonicalUrl, seo.noIndex,
          seo.noFollow, seo.schema, seo.customMeta
        FROM pages p
        LEFT JOIN seo seo ON p.seoId = seo.id
      `

            // Build WHERE clause
            const whereConditions: string[] = []
            const params: any[] = []

            // Website filtering
            whereConditions.push('p.websiteId = ?')
            params.push(this.service.getConfig().websiteId)

            // Status filter
            if (status) {
                whereConditions.push('p.status = ?')
                params.push(status)
            }

            // Search filter
            if (search) {
                whereConditions.push('(p.title LIKE ? OR p.excerpt LIKE ? OR p.content LIKE ?)')
                const searchTerm = `%${search}%`
                params.push(searchTerm, searchTerm, searchTerm)
            }

            if (whereConditions.length > 0) {
                sql += ' WHERE ' + whereConditions.join(' AND ')
            }

            // Add ORDER BY
            const sortField = `p.${sort.field}`
            sql += ` ORDER BY ${sortField} ${sort.direction.toUpperCase()}`

            // Add pagination
            const limit = Math.min(pagination.limit || 20, 100)
            const offset = ((pagination.page || 1) - 1) * limit
            sql += ` LIMIT ${limit} OFFSET ${offset}`

            const result = await this.service.query<any>(sql, params)

            if (!result.success) {
                return result as ServiceResponse<PageWithSeo[]>
            }

            const pages: PageWithSeo[] = result.data.map(row => {
                const page: PageWithSeo = {
                    id: row.id,
                    title: row.title,
                    slug: row.slug,
                    excerpt: row.excerpt,
                    content: row.content,
                    status: row.status,
                    createdAt: row.createdAt,
                    updatedAt: row.updatedAt,
                    seoId: row.seoId,
                }

                // Add SEO relation if available
                if (row.seo_id) {
                    page.seo = {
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
                    }
                }

                return page
            })

            // Get total count
            const countSql = `
        SELECT COUNT(*) as total 
        FROM pages p 
        WHERE p.websiteId = ?
        ${status ? 'AND p.status = ?' : ''}
        ${search ? 'AND (p.title LIKE ? OR p.excerpt LIKE ? OR p.content LIKE ?)' : ''}
      `

            const countParams = [this.service.getConfig().websiteId]
            if (status) countParams.push(status)
            if (search) {
                const searchTerm = `%${search}%`
                countParams.push(searchTerm, searchTerm, searchTerm)
            }

            const countResult = await this.service.queryFirst<{ total: number }>(countSql, countParams)
            const total = countResult.success ? (countResult.data?.total || 0) : 0
            const hasMore = offset + pages.length < total

            return {
                success: true,
                data: pages,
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
                error: error instanceof Error ? error.message : 'Failed to fetch pages'
            }
        }
    }

    /**
     * Get a single page by slug with full content and SEO data
     */
    async getPageBySlug(slug: string): Promise<ServiceResponse<PageWithSeo | null>> {
        const cacheKey = `page:slug:${slug}`

        return this.service.getOrSetCache(cacheKey, async () => {
            const sql = `
        SELECT 
          p.id, p.title, p.slug, p.excerpt, p.content,
          p.status, p.createdAt, p.updatedAt, p.seoId,
          
          seo.id as seo_id, seo.metaTitle, seo.metaDescription, seo.ogImage,
          seo.ogTitle, seo.ogDescription, seo.twitterCard, seo.twitterSite,
          seo.twitterCreator, seo.twitterImage, seo.canonicalUrl, seo.noIndex,
          seo.noFollow, seo.schema, seo.customMeta
        FROM pages p
        LEFT JOIN seo seo ON p.seoId = seo.id
        WHERE p.slug = ? AND p.websiteId = ?
      `

            const result = await this.service.queryFirst<any>(sql, [slug, this.service.getConfig().websiteId])

            if (!result.success || !result.data) {
                return null
            }

            const row = result.data
            const page: PageWithSeo = {
                id: row.id,
                title: row.title,
                slug: row.slug,
                excerpt: row.excerpt,
                content: row.content,
                status: row.status,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
                seoId: row.seoId,
            }

            // Add SEO relation if available
            if (row.seo_id) {
                page.seo = {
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
                }
            }

            return page
        })
    }

    /**
     * Get a single page by ID with full content and SEO data
     */
    async getPageById(id: string): Promise<ServiceResponse<PageWithSeo | null>> {
        const cacheKey = `page:id:${id}`

        return this.service.getOrSetCache(cacheKey, async () => {
            const sql = `
        SELECT 
          p.id, p.title, p.slug, p.excerpt, p.content,
          p.status, p.createdAt, p.updatedAt, p.seoId,
          
          seo.id as seo_id, seo.metaTitle, seo.metaDescription, seo.ogImage,
          seo.ogTitle, seo.ogDescription, seo.twitterCard, seo.twitterSite,
          seo.twitterCreator, seo.twitterImage, seo.canonicalUrl, seo.noIndex,
          seo.noFollow, seo.schema, seo.customMeta
        FROM pages p
        LEFT JOIN seo seo ON p.seoId = seo.id
        WHERE p.id = ? AND p.websiteId = ?
      `

            const result = await this.service.queryFirst<any>(sql, [id, this.service.getConfig().websiteId])

            if (!result.success || !result.data) {
                return null
            }

            const row = result.data
            const page: PageWithSeo = {
                id: row.id,
                title: row.title,
                slug: row.slug,
                excerpt: row.excerpt,
                content: row.content,
                status: row.status,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
                seoId: row.seoId,
            }

            // Add SEO relation if available
            if (row.seo_id) {
                page.seo = {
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
                }
            }

            return page
        })
    }

    /**
     * Search pages with full-text search capabilities
     */
    async searchPages(
        query: string,
        options: {
            pagination?: PaginationOptions
            status?: 'draft' | 'published'
        } = {}
    ): Promise<ServiceResponse<PageWithSeo[]>> {
        return this.getPages({
            search: query,
            pagination: options.pagination,
            status: options.status || 'published',
            includeContent: false
        })
    }

    /**
     * Get all published pages for sitemap generation
     */
    async getSitemapPages(): Promise<ServiceResponse<Array<{ slug: string; updatedAt: string }>>> {
        const cacheKey = 'sitemap-pages'

        return this.service.getOrSetCache(cacheKey, async () => {
            const sql = `
        SELECT p.slug, p.updatedAt
        FROM pages p
        LEFT JOIN seo seo ON p.seoId = seo.id
        WHERE p.websiteId = ? 
          AND p.status = 'published'
          AND (seo.noIndex IS NULL OR seo.noIndex = 0)
        ORDER BY p.updatedAt DESC
      `

            const result = await this.service.query<{ slug: string; updatedAt: string }>(
                sql,
                [this.service.getConfig().websiteId]
            )

            if (!result.success) {
                throw new Error(result.error || 'Failed to fetch sitemap pages')
            }

            return result.data
        })
    }


}