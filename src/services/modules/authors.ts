import type {
    AuthorWithStats,
    PaginationOptions,
    SortOptions,
    ServiceResponse
} from '../types'
import type { UsePromptlyService } from '../index'
import { z } from 'zod'

export class AuthorsService {
    constructor(private service: UsePromptlyService) { }

    /**
     * Get authors with article counts and filtering
     */
    async getAuthors(options: {
        pagination?: PaginationOptions
        sort?: SortOptions
        includeStats?: boolean
        search?: string
    } = {}): Promise<ServiceResponse<AuthorWithStats[]>> {
        const {
            pagination = { page: 1, limit: 20 },
            sort = { field: 'name', direction: 'asc' },
            includeStats = true,
            search
        } = options

        try {
            let sql = `
        SELECT 
          auth.id, auth.name, auth.slug, auth.email, auth.bio, 
          auth.avatar, auth.socialLinks, auth.createdAt, auth.updatedAt
      `

            if (includeStats) {
                sql += `,
          COUNT(a.id) as articlesCount
        `
            }

            sql += ' FROM authors auth'

            if (includeStats) {
                sql += `
          LEFT JOIN articles a ON auth.id = a.authorId 
            AND a.status = 'published' 
            AND a.websiteId = ?
        `
            }

            // Build WHERE clause
            const whereConditions: string[] = []
            const params: any[] = []

            // Website filtering
            whereConditions.push('auth.websiteId = ?')
            params.push(this.service.getConfig().websiteId)

            // Search filter
            if (search) {
                whereConditions.push('(auth.name LIKE ? OR auth.bio LIKE ? OR auth.email LIKE ?)')
                const searchTerm = `%${search}%`
                params.push(searchTerm, searchTerm, searchTerm)
            }

            if (includeStats) {
                // Add the websiteId param for the LEFT JOIN condition
                params.unshift(this.service.getConfig().websiteId)
            }

            if (whereConditions.length > 0) {
                sql += ' WHERE ' + whereConditions.join(' AND ')
            }

            if (includeStats) {
                sql += ' GROUP BY auth.id, auth.name, auth.slug, auth.email, auth.bio, auth.avatar, auth.socialLinks, auth.createdAt, auth.updatedAt'
            }

            // Add ORDER BY
            const sortField = sort.field === 'articlesCount' ? 'COUNT(a.id)' : `auth.${sort.field}`
            sql += ` ORDER BY ${sortField} ${sort.direction.toUpperCase()}`

            // Add pagination
            const limit = Math.min(pagination.limit || 20, 100)
            const offset = ((pagination.page || 1) - 1) * limit
            sql += ` LIMIT ${limit} OFFSET ${offset}`

            const result = await this.service.query<any>(sql, params)

            if (!result.success) {
                return result as ServiceResponse<AuthorWithStats[]>
            }

            const authors: AuthorWithStats[] = result.data.map(row => ({
                id: row.id,
                name: row.name,
                slug: row.slug,
                email: row.email,
                bio: row.bio,
                avatar: row.avatar,
                socialLinks: row.socialLinks,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
                ...(includeStats ? { articlesCount: row.articlesCount || 0 } : {})
            }))

            // Get total count
            const countSql = `
        SELECT COUNT(*) as total 
        FROM authors auth 
        WHERE auth.websiteId = ?
        ${search ? 'AND (auth.name LIKE ? OR auth.bio LIKE ? OR auth.email LIKE ?)' : ''}
      `

            const countParams = [this.service.getConfig().websiteId]
            if (search) {
                const searchTerm = `%${search}%`
                countParams.push(searchTerm, searchTerm, searchTerm)
            }

            const countResult = await this.service.queryFirst<{ total: number }>(countSql, countParams)
            const total = countResult.success ? (countResult.data?.total || 0) : 0
            const hasMore = offset + authors.length < total

            return {
                success: true,
                data: authors,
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
                error: error instanceof Error ? error.message : 'Failed to fetch authors'
            }
        }
    }

    /**
     * Get a single author by slug with stats
     * @throws Error if slug is invalid or database error occurs
     * @returns AuthorWithStats or null if not found
     */
    async getAuthorBySlug(rawSlug: unknown): Promise<AuthorWithStats | null> {
        // Validate slug using zod
        const slug = z.string().min(1, 'Slug is required').parse(rawSlug)

        const cacheKey = `author:slug:${slug}`

        const result = await this.service.getOrSetCache(cacheKey, async () => {
            const sql = `
        SELECT 
          auth.id, auth.name, auth.slug, auth.email, auth.bio, 
          auth.avatar, auth.socialLinks, auth.createdAt, auth.updatedAt,
          COUNT(a.id) as articlesCount
        FROM authors auth
        LEFT JOIN articles a ON auth.id = a.authorId 
          AND a.status = 'published' 
          AND a.websiteId = ?
        WHERE auth.slug = ? AND auth.websiteId = ?
        GROUP BY auth.id, auth.name, auth.slug, auth.email, auth.bio, auth.avatar, auth.socialLinks, auth.createdAt, auth.updatedAt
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
                email: row.email,
                bio: row.bio,
                avatar: row.avatar,
                socialLinks: row.socialLinks,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
                articlesCount: row.articlesCount || 0
            }
        })

        if (!result.success) {
            throw new Error(result.error || 'Failed to fetch author')
        }

        return result.data
    }

    /**
     * Get a single author by ID with stats
     */
    async getAuthorById(id: string): Promise<ServiceResponse<AuthorWithStats | null>> {
        const cacheKey = `author:id:${id}`

        return this.service.getOrSetCache(cacheKey, async () => {
            const sql = `
        SELECT 
          auth.id, auth.name, auth.slug, auth.email, auth.bio, 
          auth.avatar, auth.socialLinks, auth.createdAt, auth.updatedAt,
          COUNT(a.id) as articlesCount
        FROM authors auth
        LEFT JOIN articles a ON auth.id = a.authorId 
          AND a.status = 'published' 
          AND a.websiteId = ?
        WHERE auth.id = ? AND auth.websiteId = ?
        GROUP BY auth.id, auth.name, auth.slug, auth.email, auth.bio, auth.avatar, auth.socialLinks, auth.createdAt, auth.updatedAt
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
                email: row.email,
                bio: row.bio,
                avatar: row.avatar,
                socialLinks: row.socialLinks,
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
                articlesCount: row.articlesCount || 0
            }
        })
    }

    /**
     * Get top authors (by article count)
     */
    async getTopAuthors(limit: number = 10): Promise<ServiceResponse<AuthorWithStats[]>> {
        const cacheKey = `top-authors:${limit}`

        return this.service.getOrSetCache(cacheKey, async () => {
            const result = await this.getAuthors({
                pagination: { limit },
                sort: { field: 'articlesCount', direction: 'desc' },
                includeStats: true
            })

            if (!result.success) {
                throw new Error(result.error || 'Failed to fetch top authors')
            }

            return result.data
        })
    }

    /**
     * Search authors
     */
    async searchAuthors(
        query: string,
        options: {
            pagination?: PaginationOptions
        } = {}
    ): Promise<ServiceResponse<AuthorWithStats[]>> {
        return this.getAuthors({
            search: query,
            pagination: options.pagination,
            includeStats: true
        })
    }

    /**
     * Get author's social links as parsed object
     */
    parseSocialLinks(socialLinks: string | null): Record<string, string> {
        if (!socialLinks) return {}

        try {
            return JSON.parse(socialLinks)
        } catch {
            return {}
        }
    }


}