'use server'

import { getRequestContext } from '@cloudflare/next-on-pages'
import { ArticleListItem } from '../schemas'

export async function getRelatedArticles(
    articleId: string,
    categoryId: string | null,
    limit: number = 3
): Promise<ArticleListItem[]> {
    try {
        const { env } = getRequestContext()
        const db = env.DB
        const websiteId = env.WEBSITE_ID

        if (!websiteId) {
            throw new Error('WEBSITE_ID environment variable is required')
        }

        let query = `
      SELECT 
        a.id, a.title, a.slug, a.excerpt, a.coverImage, a.status, 
        a.publishedAt, a.categoryId, a.authorId, a.tags,
        c.id as categoryId, c.name as categoryName, c.slug as categorySlug, c.color as categoryColor,
        au.id as authorId, au.name as authorName, au.slug as authorSlug, au.avatar as authorAvatar
      FROM articles a
      LEFT JOIN categories c ON a.categoryId = c.id
      LEFT JOIN authors au ON a.authorId = au.id
      WHERE a.websiteId = ? AND a.id != ? AND a.status = 'published'
    `

        const params = [websiteId, articleId]

        if (categoryId) {
            query += ' AND a.categoryId = ?'
            params.push(categoryId)
        }

        query += ' ORDER BY a.publishedAt DESC LIMIT ?'
        params.push(limit.toString())

        const result = await db.prepare(query).bind(...params).all()

        return result.results.map((row: any) => ({
            id: row.id,
            title: row.title,
            slug: row.slug,
            excerpt: row.excerpt,
            coverImage: row.coverImage,
            status: row.status,
            publishedAt: row.publishedAt,
            categoryId: row.categoryId,
            authorId: row.authorId,
            tags: row.tags,
            category: row.categoryId ? {
                id: row.categoryId,
                name: row.categoryName,
                slug: row.categorySlug,
                color: row.categoryColor,
            } : null,
            author: row.authorId ? {
                id: row.authorId,
                name: row.authorName,
                slug: row.authorSlug,
                avatar: row.authorAvatar,
            } : null,
            parsedTags: row.tags ? JSON.parse(row.tags) : [],
        }))
    } catch (error) {
        throw error
    }
}