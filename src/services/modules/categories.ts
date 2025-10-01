import type {
    CategoryWithStats,
    PaginationOptions,
    SortOptions,
    ServiceResponse
} from '../types'
import type { UsePromptlyService } from '../index'

export class CategoriesService {
    constructor(private service: UsePromptlyService) { }

    /**
     * Get categories with article counts and filtering
     */
    async getCategories(options: {
        pagination?: PaginationOptions
        sort?: SortOptions
        includeStats?: boolean
        search?: string
    } = {}): Promise<ServiceResponse<CategoryWithStats[]>> {
        const {
            pagination = { page: 1, limit: 20 },
            sort = { field: 'name', direction: 'asc' },
            includeStats = true,
            search
        } = options

        try {
            let sql = `
        SELECT 
          c.id, c.name, c.slug, c.description, c.color,
          c.createdAt, c.updatedAt
      `

            if (includeStats) {
                sql += `,
          COUNT(a.id) as articlesCount
        `
            }

            sql += ' FROM categories c'

            if (includeStats) {
                sql += `
          LEFT JOIN articles a ON c.id = a.categoryId 
            AND a.status = 'published' 
            AND a.websiteId = ?
        `
            }

            // Build WHERE clause
            const whereConditions: string[] = []
            const params: any[] = []

            // Website filtering
            whereConditions.push('c.websiteId = ?')
            params.push(this.service.getConfig().websiteId)

            // Search filter
            if (search) {
                whereConditions.push('(c.name LIKE ? OR c.description LIKE ?)')
                const searchTerm = `%${search}%`
                params.push(searchTerm, searchTerm)
            }

            if (includeStats) {
                // Add the websiteId param for the LEFT JOIN condition
                params.unshift(this.service.getConfig().websiteId)
            }

            if (whereConditions.length > 0) {
                sql += ' WHERE ' + whereConditions.join(' AND ')
            }

            if (includeStats) {
                sql += ' GROUP BY c.id, c.name, c.slug, c.description, c.color, c.createdAt, c.updatedAt'
            }

            // Add ORDER BY
            const sortField = `c.${sort.field}`
            sql += ` ORDER BY ${sortField} ${sort.direction.toUpperCase()}`

            // Add pagination
            const limit = Math.min(pagination.limit || 20, 100)
            const offset = ((pagination.page || 1) - 1) * limit
            sql += ` LIMIT ${limit} OFFSET ${offset}`

            const result = await this.service.query<any>(sql, params)

            if (!result.success) {
                return result as ServiceResponse<CategoryWithStats[]>
            }

            const categories: CategoryWithStats[] = result.data.map(row => ({
                id: row.id,
                name: row.name,
                slug: row.slug,
                description: row.description,
                color: row.color,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
                ...(includeStats ? { articlesCount: row.articlesCount || 0 } : {})
            }))

            // Get total count
            const countSql = `
        SELECT COUNT(*) as total 
        FROM categories c 
        WHERE c.websiteId = ?
        ${search ? 'AND (c.name LIKE ? OR c.description LIKE ?)' : ''}
      `

            const countParams = [this.service.getConfig().websiteId]
            if (search) {
                const searchTerm = `%${search}%`
                countParams.push(searchTerm, searchTerm)
            }

            const countResult = await this.service.queryFirst<{ total: number }>(countSql, countParams)
            const total = countResult.success ? (countResult.data?.total || 0) : 0
            const hasMore = offset + categories.length < total

            return {
                success: true,
                data: categories,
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
                error: error instanceof Error ? error.message : 'Failed to fetch categories'
            }
        }
    }

    /**
     * Get a single category by slug with stats
     */
    async getCategoryBySlug(slug: string): Promise<ServiceResponse<CategoryWithStats | null>> {
        const cacheKey = `category:slug:${slug}`

        return this.service.getOrSetCache(cacheKey, async () => {
            const sql = `
        SELECT 
          c.id, c.name, c.slug, c.description, c.color,
          c.createdAt, c.updatedAt,
          COUNT(a.id) as articlesCount
        FROM categories c
        LEFT JOIN articles a ON c.id = a.categoryId 
          AND a.status = 'published' 
          AND a.websiteId = ?
        WHERE c.slug = ? AND c.websiteId = ?
        GROUP BY c.id, c.name, c.slug, c.description, c.color, c.createdAt, c.updatedAt
      `

            const result = await this.service.queryFirst<any>(sql, [
                this.service.getConfig().websiteId,
                slug,
                this.service.getConfig().websiteId
            ])

            if (!result.success || !result.data) {
                return null
            }

            const row = result.data
            return {
                id: row.id,
                name: row.name,
                slug: row.slug,
                description: row.description,
                color: row.color,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
                articlesCount: row.articlesCount || 0
            }
        })
    }

    /**
     * Get a single category by ID with stats
     */
    async getCategoryById(id: string): Promise<ServiceResponse<CategoryWithStats | null>> {
        const cacheKey = `category:id:${id}`

        return this.service.getOrSetCache(cacheKey, async () => {
            const sql = `
        SELECT 
          c.id, c.name, c.slug, c.description, c.color,
          c.createdAt, c.updatedAt,
          COUNT(a.id) as articlesCount
        FROM categories c
        LEFT JOIN articles a ON c.id = a.categoryId 
          AND a.status = 'published' 
          AND a.websiteId = ?
        WHERE c.id = ? AND c.websiteId = ?
        GROUP BY c.id, c.name, c.slug, c.description, c.color, c.createdAt, c.updatedAt
      `

            const result = await this.service.queryFirst<any>(sql, [
                this.service.getConfig().websiteId,
                id,
                this.service.getConfig().websiteId
            ])

            if (!result.success || !result.data) {
                return null
            }

            const row = result.data
            return {
                id: row.id,
                name: row.name,
                slug: row.slug,
                description: row.description,
                color: row.color,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
                articlesCount: row.articlesCount || 0
            }
        })
    }

    /**
     * Get popular categories (by article count)
     */
    async getPopularCategories(limit: number = 10): Promise<ServiceResponse<CategoryWithStats[]>> {
        const cacheKey = `popular-categories:${limit}`

        return this.service.getOrSetCache(cacheKey, async () => {
            const result = await this.getCategories({
                pagination: { limit },
                sort: { field: 'articlesCount', direction: 'desc' },
                includeStats: true
            })

            if (!result.success) {
                throw new Error(result.error || 'Failed to fetch popular categories')
            }

            return result.data
        })
    }

    /**
     * Search categories
     */
    async searchCategories(
        query: string,
        options: {
            pagination?: PaginationOptions
        } = {}
    ): Promise<ServiceResponse<CategoryWithStats[]>> {
        return this.getCategories({
            search: query,
            pagination: options.pagination,
            includeStats: true
        })
    }


}