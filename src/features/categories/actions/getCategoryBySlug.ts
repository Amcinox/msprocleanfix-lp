'use server'

import { getRequestContext } from '@cloudflare/next-on-pages'
import { CategoryWithCount } from '../schemas'

export async function getCategoryBySlug(slug: string): Promise<CategoryWithCount | null> {
    try {
        const { env } = getRequestContext()
        const db = env.DB
        const websiteId = env.WEBSITE_ID

        if (!websiteId) {
            throw new Error('WEBSITE_ID environment variable is required')
        }

        const query = `
      SELECT 
        c.*,
        COUNT(a.id) as articlesCount
      FROM categories c
      LEFT JOIN articles a ON c.id = a.categoryId AND a.websiteId = ? AND a.status = 'published'
      WHERE c.slug = ? AND c.websiteId = ?
      GROUP BY c.id
    `

        const result = await db.prepare(query)
            .bind(websiteId, slug, websiteId)
            .first()

        if (!result) return null

        return {
            ...result,
            articlesCount: parseInt(String(result.articlesCount)) || 0,
        } as CategoryWithCount
    } catch (error) {
        throw error
    }
}