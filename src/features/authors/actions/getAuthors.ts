'use server'

import { getRequestContext } from '@cloudflare/next-on-pages'
import { getAuthorsClientSchema, AuthorWithCount } from '../schemas'

export async function getAuthors(rawParams: unknown): Promise<{
    authors: AuthorWithCount[]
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
        const params = getAuthorsClientSchema.parse(rawParams)
        const { page = 1, limit = 12, search } = params
        const offset = (page - 1) * limit

        // Build WHERE clause
        let whereClause = 'WHERE a.websiteId = ?'
        const whereParams: any[] = [websiteId]

        if (search) {
            whereClause += ' AND (a.name LIKE ? OR a.bio LIKE ?)'
            whereParams.push(`%${search}%`, `%${search}%`)
        }

        // Get total count
        const countQuery = `
      SELECT COUNT(*) as total 
      FROM authors a 
      ${whereClause}
    `
        const countResult = await db.prepare(countQuery).bind(...whereParams).first()
        const total = Number(countResult?.total) || 0

        // Get authors with article counts
        const query = `
      SELECT 
        a.*,
        COUNT(ar.id) as articlesCount
      FROM authors a
      LEFT JOIN articles ar ON a.id = ar.authorId AND ar.websiteId = ? AND ar.status = 'published'
      ${whereClause}
      GROUP BY a.id
      ORDER BY a.name ASC
      LIMIT ? OFFSET ?
    `

        const result = await db.prepare(query)
            .bind(websiteId, ...whereParams, limit, offset)
            .all()

        const authors: AuthorWithCount[] = result.results.map((row: any) => ({
            ...row,
            articlesCount: parseInt(row.articlesCount) || 0,
        }))

        return {
            authors,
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