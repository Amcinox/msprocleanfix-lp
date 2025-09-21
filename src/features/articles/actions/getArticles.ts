'use server'

import { getRequestContext } from '@cloudflare/next-on-pages'
import { GetArticles, ArticleListItem } from '../schemas'

export async function getArticles(params: GetArticles): Promise<{
    articles: ArticleListItem[]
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

        const { filters = {}, pagination = { page: 1, limit: 12 }, sortBy = 'publishedAt', sortOrder = 'desc' } = params
        const { page, limit } = pagination
        const offset = (page - 1) * limit

        // Build WHERE clause
        let whereClause = 'WHERE a.websiteId = ?'
        const whereParams: any[] = [websiteId]

        if (filters.search) {
            whereClause += ' AND (a.title LIKE ? OR a.content LIKE ?)'
            whereParams.push(`%${filters.search}%`, `%${filters.search}%`)
        }

        if (filters.status) {
            whereClause += ' AND a.status = ?'
            whereParams.push(filters.status)
        } else {
            whereClause += " AND a.status = 'published'"
        }

        if (filters.categoryId) {
            whereClause += ' AND a.categoryId = ?'
            whereParams.push(filters.categoryId)
        }

        if (filters.authorId) {
            whereClause += ' AND a.authorId = ?'
            whereParams.push(filters.authorId)
        }

        if (filters.tags && filters.tags.length > 0) {
            const tagConditions = filters.tags.map(() => 'a.tags LIKE ?').join(' OR ')
            whereClause += ` AND (${tagConditions})`
            filters.tags.forEach(tag => whereParams.push(`%"${tag}"%`))
        }

        if (filters.articleType) {
            whereClause += ' AND a.articleType = ?'
            whereParams.push(filters.articleType)
        }

        if (filters.publishedAfter) {
            whereClause += ' AND a.publishedAt >= ?'
            whereParams.push(filters.publishedAfter)
        }

        if (filters.publishedBefore) {
            whereClause += ' AND a.publishedAt <= ?'
            whereParams.push(filters.publishedBefore)
        }

        // Get total count
        const countQuery = `
      SELECT COUNT(*) as total 
      FROM articles a 
      ${whereClause}
    `
        const countResult = await db.prepare(countQuery).bind(...whereParams).first()
        const total = Number(countResult?.total) || 0

        // Build ORDER BY clause
        const validSortColumns = ['publishedAt', 'createdAt', 'updatedAt', 'title']
        const validSortOrder = ['asc', 'desc']
        const orderBy = validSortColumns.includes(sortBy) ? sortBy : 'publishedAt'
        const order = validSortOrder.includes(sortOrder) ? sortOrder : 'desc'

        // Get articles with related data
        const query = `
      SELECT 
        a.id, a.title, a.slug, a.excerpt, a.coverImage, a.status, 
        a.publishedAt, a.scheduledAt, a.categoryId, a.authorId, a.tags, a.articleType,
        c.id as categoryId, c.name as categoryName, c.slug as categorySlug, 
        c.color as categoryColor, c.image as categoryImage,
        au.id as authorId, au.name as authorName, au.slug as authorSlug, 
        au.avatar as authorAvatar
      FROM articles a
      LEFT JOIN categories c ON a.categoryId = c.id
      LEFT JOIN authors au ON a.authorId = au.id
      ${whereClause}
      ORDER BY a.${orderBy} ${order.toUpperCase()}
      LIMIT ? OFFSET ?
    `

        const result = await db.prepare(query)
            .bind(...whereParams, limit, offset)
            .all()

        const articles: ArticleListItem[] = result.results.map((row: any) => ({
            id: row.id,
            title: row.title,
            slug: row.slug,
            excerpt: row.excerpt,
            coverImage: row.coverImage,
            status: row.status,
            publishedAt: row.publishedAt,
            scheduledAt: row.scheduledAt,
            categoryId: row.categoryId,
            authorId: row.authorId,
            tags: row.tags,
            articleType: row.articleType,
            category: row.categoryId ? {
                id: row.categoryId,
                name: row.categoryName,
                slug: row.categorySlug,
                color: row.categoryColor,
                image: row.categoryImage,
            } : null,
            author: row.authorId ? {
                id: row.authorId,
                name: row.authorName,
                slug: row.authorSlug,
                avatar: row.authorAvatar,
            } : null,
            parsedTags: row.tags ? JSON.parse(row.tags) : [],
        }))

        return {
            articles,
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