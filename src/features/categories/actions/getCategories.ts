'use server'

import { getRequestContext } from '@cloudflare/next-on-pages'
import { getCategoriesClientSchema, CategoryWithCount } from '../schemas'

export async function getCategories(rawParams: unknown): Promise<{
    categories: CategoryWithCount[]
    pagination: {
        page: number
        limit: number
        total: number
        totalPages: number
    }
}> {
    try {
        const { env } = getRequestContext()
        const db = env.DB
        const websiteId = env.WEBSITE_ID

        if (!websiteId) {
            throw new Error('WEBSITE_ID environment variable is required')
        }

        // Validate and provide defaults using Zod schema
        const params = getCategoriesClientSchema.parse(rawParams)
        const { filters = {}, pagination = { page: 1, limit: 12 }, sortBy = 'name', sortOrder = 'asc' } = params
        const { page, limit } = pagination
        const offset = (page - 1) * limit

        // Build WHERE clause
        let whereClause = 'WHERE c.websiteId = ?'
        const whereParams: any[] = [websiteId]

        if (filters.search) {
            whereClause += ' AND (c.name LIKE ? OR c.description LIKE ?)'
            whereParams.push(`%${filters.search}%`, `%${filters.search}%`)
        }

        if (filters.categoryType) {
            whereClause += ' AND c.categoryType = ?'
            whereParams.push(filters.categoryType)
        }

        // Get total count
        const countQuery = `
      SELECT COUNT(*) as total 
      FROM categories c 
      ${whereClause}
    `
        const countResult = await db.prepare(countQuery).bind(...whereParams).first()
        const total = Number(countResult?.total) || 0

        // Get categories with article counts
        const query = `
      SELECT 
        c.*,
        COUNT(a.id) as articlesCount
      FROM categories c
      LEFT JOIN articles a ON c.id = a.categoryId AND a.websiteId = ? AND a.status = 'published'
      ${whereClause}
      GROUP BY c.id
      ORDER BY c.${sortBy} ${sortOrder.toUpperCase()}
      LIMIT ? OFFSET ?
    `

        const result = await db.prepare(query)
            .bind(websiteId, ...whereParams, limit, offset)
            .all()

        const categories: CategoryWithCount[] = result.results.map((row: any) => ({
            ...row,
            articlesCount: parseInt(row.articlesCount) || 0,
        }))

        return {
            categories,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        }
    } catch (error) {
        throw error
    }
}